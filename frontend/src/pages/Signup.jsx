import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { signup } from '../services/api';

const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    termsAccepted: false
  });

  const [touched, setTouched] = useState({
    name: false,
    username: false,
    email: false,
    password: false,
    confirmPassword: false
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  // Field validation checks
  const validateName = (name) => name.trim().length >= 2;
  const validateUsername = (uname) => /^[a-zA-Z0-9_]{3,}$/.test(uname);
  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validatePassword = (pwd) => pwd.length >= 6;
  const validateConfirmPassword = (confPwd, pwd) => confPwd === pwd && pwd.length >= 6;

  // Touch handlers
  const handleBlur = (field) => {
    setTouched(prev => ({ ...prev, [field]: true }));
  };

  // Change handler
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  // Password strength calculator
  const getPasswordStrength = (pwd) => {
    if (!pwd) return { score: 0, label: 'Very Weak', color: 'bg-slate-700', text: 'text-slate-400' };
    let score = 0;
    if (pwd.length >= 8) score++;
    if (/[0-9]/.test(pwd)) score++;
    if (/[a-z]/.test(pwd) && /[A-Z]/.test(pwd)) score++;
    if (/[^a-zA-Z0-9]/.test(pwd)) score++;

    switch (score) {
      case 0:
      case 1:
        return { score, label: 'Weak', color: 'bg-red-500', text: 'text-red-500' };
      case 2:
        return { score, label: 'Fair', color: 'bg-orange-500', text: 'text-orange-500' };
      case 3:
        return { score, label: 'Good', color: 'bg-yellow-500', text: 'text-yellow-500' };
      case 4:
        return { score, label: 'Strong', color: 'bg-emerald-500', text: 'text-emerald-400' };
      default:
        return { score: 0, label: 'Very Weak', color: 'bg-slate-700', text: 'text-slate-400' };
    }
  };

  const strength = getPasswordStrength(formData.password);

  // Validation results
  const errors = {
    name: touched.name && !validateName(formData.name) ? 'Name must be at least 2 characters' : '',
    username: touched.username && !validateUsername(formData.username) ? 'Username must be at least 3 characters & alphanumeric' : '',
    email: touched.email && !validateEmail(formData.email) ? 'Please enter a valid email address' : '',
    password: touched.password && !validatePassword(formData.password) ? 'Password must be at least 6 characters' : '',
    confirmPassword: touched.confirmPassword && !validateConfirmPassword(formData.confirmPassword, formData.password) ? 'Passwords do not match' : ''
  };

  const isFormValid = 
    validateName(formData.name) &&
    validateUsername(formData.username) &&
    validateEmail(formData.email) &&
    validatePassword(formData.password) &&
    validateConfirmPassword(formData.confirmPassword, formData.password) &&
    formData.termsAccepted;

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Mark all fields touched
    setTouched({
      name: true,
      username: true,
      email: true,
      password: true,
      confirmPassword: true
    });

    if (!isFormValid) {
      setError('Please correct the validation errors before creating your account.');
      return;
    }

    setIsLoading(true);
    setError('');
    setSuccess('');

    try {
      await signup({
        username: formData.username.trim(),
        password: formData.password,
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: '',
        age: 0,
        gender: 1
      });
      setSuccess('Account created successfully! Redirecting...');
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      setError(err.response?.data?.detail || 'Signup failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-slate-950 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] text-slate-100 overflow-hidden px-4 py-12">
      <style>{`
        @keyframes pulse-slow {
          0%, 100% { transform: scale(1) translate(0px, 0px); }
          50% { transform: scale(1.05) translate(10px, -10px); }
        }
        @keyframes pulse-slower {
          0%, 100% { transform: scale(1) translate(0px, 0px); }
          50% { transform: scale(1.1) translate(-10px, 10px); }
        }
        @keyframes beat {
          0%, 100% { transform: scale(1); }
          25% { transform: scale(1.08); }
          35% { transform: scale(1.03); }
          45% { transform: scale(1.12); }
        }
        .animate-pulse-slow {
          animation: pulse-slow 8s infinite ease-in-out;
        }
        .animate-pulse-slower {
          animation: pulse-slower 12s infinite ease-in-out;
        }
        .animate-beat {
          animation: beat 1.4s infinite ease-in-out;
        }
      `}</style>

      {/* Premium Background Blobs */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[24rem] h-[24rem] rounded-full bg-blue-500/10 blur-[100px] pointer-events-none animate-pulse-slow"></div>
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[28rem] h-[28rem] rounded-full bg-emerald-500/10 blur-[120px] pointer-events-none animate-pulse-slower"></div>

      <div className="relative w-full max-w-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800/80 rounded-2xl shadow-2xl p-6 md:p-10 transition-all duration-300">
        
        {/* Branding & Header */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-slate-950/60 border border-slate-800/80 mb-4 shadow-inner">
            <svg className="w-10 h-10 text-emerald-400 animate-beat" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M7.5 12h2l1-2.5 1.5 5 1.5-4 1 1.5H16.5" />
            </svg>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
            CardioCare AI
          </h1>
          <p className="mt-2 text-sm text-slate-400 max-w-md">
            Create your account to access the Early Heart Attack Detection System.
          </p>
        </div>

        {/* Global Notifications */}
        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-950/40 border border-red-800/40 text-red-300 text-sm flex items-start gap-3 shadow-sm animate-fade-in">
            <svg className="w-5 h-5 text-red-400 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="mb-6 p-4 rounded-xl bg-emerald-950/40 border border-emerald-800/40 text-emerald-300 text-sm flex items-start gap-3 shadow-sm animate-fade-in">
            <svg className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>{success}</span>
          </div>
        )}

        {/* Form Container */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Full Name */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label htmlFor="name" className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Full Name
                </label>
                {touched.name && (
                  <span className={`text-[10px] font-semibold uppercase ${validateName(formData.name) ? 'text-emerald-400' : 'text-red-400'}`}>
                    {validateName(formData.name) ? 'Valid' : 'Required'}
                  </span>
                )}
              </div>
              <input
                id="name"
                name="name"
                type="text"
                disabled={isLoading}
                placeholder="John Doe"
                className={`w-full px-4 py-3 rounded-xl bg-slate-950/50 border ${errors.name ? 'border-red-500/80 focus:ring-red-500/20' : 'border-slate-800 focus:border-blue-500 focus:ring-blue-500/20'} text-slate-100 placeholder-slate-600 focus:outline-none focus:ring-4 transition-all duration-200 disabled:opacity-50`}
                value={formData.name}
                onChange={handleChange}
                onBlur={() => handleBlur('name')}
                required
              />
              {errors.name && <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>}
            </div>

            {/* Username */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label htmlFor="username" className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Username
                </label>
                {touched.username && (
                  <span className={`text-[10px] font-semibold uppercase ${validateUsername(formData.username) ? 'text-emerald-400' : 'text-red-400'}`}>
                    {validateUsername(formData.username) ? 'Valid' : 'Required'}
                  </span>
                )}
              </div>
              <input
                id="username"
                name="username"
                type="text"
                disabled={isLoading}
                placeholder="johndoe12"
                className={`w-full px-4 py-3 rounded-xl bg-slate-950/50 border ${errors.username ? 'border-red-500/80 focus:ring-red-500/20' : 'border-slate-800 focus:border-blue-500 focus:ring-blue-500/20'} text-slate-100 placeholder-slate-600 focus:outline-none focus:ring-4 transition-all duration-200 disabled:opacity-50`}
                value={formData.username}
                onChange={handleChange}
                onBlur={() => handleBlur('username')}
                required
              />
              {errors.username && <p className="mt-1.5 text-xs text-red-400">{errors.username}</p>}
            </div>

            {/* Email Address */}
            <div className="md:col-span-2">
              <div className="flex justify-between items-center mb-1.5">
                <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Email Address
                </label>
                {touched.email && (
                  <span className={`text-[10px] font-semibold uppercase ${validateEmail(formData.email) ? 'text-emerald-400' : 'text-red-400'}`}>
                    {validateEmail(formData.email) ? 'Valid' : 'Required'}
                  </span>
                )}
              </div>
              <input
                id="email"
                name="email"
                type="email"
                disabled={isLoading}
                placeholder="john@example.com"
                className={`w-full px-4 py-3 rounded-xl bg-slate-950/50 border ${errors.email ? 'border-red-500/80 focus:ring-red-500/20' : 'border-slate-800 focus:border-blue-500 focus:ring-blue-500/20'} text-slate-100 placeholder-slate-600 focus:outline-none focus:ring-4 transition-all duration-200 disabled:opacity-50`}
                value={formData.email}
                onChange={handleChange}
                onBlur={() => handleBlur('email')}
                required
              />
              {errors.email && <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>}
            </div>

            {/* Password */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label htmlFor="password" className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Password
                </label>
                {touched.password && (
                  <span className={`text-[10px] font-semibold uppercase ${validatePassword(formData.password) ? 'text-emerald-400' : 'text-red-400'}`}>
                    {validatePassword(formData.password) ? 'Valid' : 'Required'}
                  </span>
                )}
              </div>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  disabled={isLoading}
                  placeholder="••••••••"
                  className={`w-full pl-4 pr-11 py-3 rounded-xl bg-slate-950/50 border ${errors.password ? 'border-red-500/80 focus:ring-red-500/20' : 'border-slate-800 focus:border-blue-500 focus:ring-blue-500/20'} text-slate-100 placeholder-slate-600 focus:outline-none focus:ring-4 transition-all duration-200 disabled:opacity-50`}
                  value={formData.password}
                  onChange={handleChange}
                  onBlur={() => handleBlur('password')}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 p-0.5 rounded focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? (
                    <svg className="w-5 h-5 text-slate-400 hover:text-slate-200 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.542-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5 text-slate-400 hover:text-slate-200 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  )}
                </button>
              </div>
              
              {/* Strength Meter */}
              {formData.password && (
                <div className="mt-2.5">
                  <div className="flex items-center gap-1.5 h-1.5 w-full bg-slate-950/60 rounded-full overflow-hidden p-0.5 border border-slate-800/40">
                    <div className={`h-full rounded-full transition-all duration-300 ${strength.color}`} style={{ width: `${(strength.score + 1) * 20}%` }}></div>
                  </div>
                  <div className="flex justify-between items-center mt-1">
                    <span className="text-[10px] text-slate-400 font-medium">Password strength</span>
                    <span className={`text-[10px] font-bold uppercase tracking-wider ${strength.text}`}>{strength.label}</span>
                  </div>
                </div>
              )}
              {errors.password && <p className="mt-1.5 text-xs text-red-400">{errors.password}</p>}
            </div>

            {/* Confirm Password */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label htmlFor="confirmPassword" className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Confirm Password
                </label>
                {touched.confirmPassword && (
                  <span className={`text-[10px] font-semibold uppercase ${validateConfirmPassword(formData.confirmPassword, formData.password) ? 'text-emerald-400' : 'text-red-400'}`}>
                    {validateConfirmPassword(formData.confirmPassword, formData.password) ? 'Valid' : 'Required'}
                  </span>
                )}
              </div>
              <div className="relative">
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  disabled={isLoading}
                  placeholder="••••••••"
                  className={`w-full pl-4 pr-11 py-3 rounded-xl bg-slate-950/50 border ${errors.confirmPassword ? 'border-red-500/80 focus:ring-red-500/20' : 'border-slate-800 focus:border-blue-500 focus:ring-blue-500/20'} text-slate-100 placeholder-slate-600 focus:outline-none focus:ring-4 transition-all duration-200 disabled:opacity-50`}
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  onBlur={() => handleBlur('confirmPassword')}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 p-0.5 rounded focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                  aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                >
                  {showConfirmPassword ? (
                    <svg className="w-5 h-5 text-slate-400 hover:text-slate-200 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.542-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5 text-slate-400 hover:text-slate-200 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  )}
                </button>
              </div>
              {errors.confirmPassword && <p className="mt-1.5 text-xs text-red-400">{errors.confirmPassword}</p>}
            </div>

          </div>

          {/* Terms & Conditions */}
          <div className="flex items-start">
            <div className="flex items-center h-5">
              <input
                id="termsAccepted"
                name="termsAccepted"
                type="checkbox"
                disabled={isLoading}
                className="w-4.5 h-4.5 text-emerald-600 bg-slate-950 border-slate-800 rounded focus:ring-emerald-500/20 focus:ring-3 focus:outline-none transition-all duration-150 cursor-pointer disabled:opacity-50"
                checked={formData.termsAccepted}
                onChange={handleChange}
                required
              />
            </div>
            <div className="ml-3 text-sm">
              <label htmlFor="termsAccepted" className="font-medium text-slate-400 cursor-pointer select-none">
                I agree to the{' '}
                <a href="#terms" className="text-blue-400 hover:underline hover:text-blue-300">
                  Terms & Conditions
                </a>{' '}
                and{' '}
                <a href="#privacy" className="text-blue-400 hover:underline hover:text-blue-300">
                  Privacy Policy
                </a>
              </label>
            </div>
          </div>

          {/* Create Account Button */}
          <button
            type="submit"
            disabled={!isFormValid || isLoading}
            className="w-full flex items-center justify-center px-4 py-3.5 bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-500 hover:to-emerald-500 text-white font-bold rounded-xl shadow-lg hover:shadow-cyan-500/20 hover:scale-[1.01] focus:outline-none focus:ring-4 focus:ring-cyan-500/25 transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Creating Account...
              </span>
            ) : (
              'Create Account'
            )}
          </button>
        </form>

        {/* Redirect to Login */}
        <p className="mt-8 text-center text-sm text-slate-400">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-blue-400 hover:text-blue-300 hover:underline transition-colors">
            Log in
          </Link>
        </p>

      </div>
    </div>
  );
};

export default Signup;
