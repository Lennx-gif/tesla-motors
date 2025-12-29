import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { Link } from 'react-router-dom';
import { TeslaTLogo } from '../components/TeslaLogo';

export const Register: React.FC = () => {
  const { register, state } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showPassword, setShowPassword] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    try {
      await register({
        name: formData.name,
        email: formData.email,
        password: formData.password,
      });
    } catch (error) {
      setErrors({
        general: error instanceof Error ? error.message : 'Registration failed. Please try again.',
      });
    }
  };

  return (
    <div className="min-h-screen bg-tesla-dark flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Tesla Logo */}
        <div className="text-center mb-8">
           <div className="inline-flex items-center justify-center w-20 h-20 mb-4 mx-auto">
            <TeslaTLogo className="w-full h-full object-contain" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2 font-tesla">Create Account</h1>
          <p className="text-tesla-gray-300">Join the Tesla community</p>
        </div>

        {/* Register Form */}
        <div className="tesla-card p-8">
          <form onSubmit={handleSubmit} className="space-y-6" noValidate>
            {/* General Error */}
            {errors.general && (
              <div className="tesla-badge tesla-badge-error p-3 w-full">
                <p className="text-sm">{errors.general}</p>
              </div>
            )}

            {/* Name Field */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-tesla-gray-200 mb-2 font-tesla">
                Full Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className={`tesla-input ${
                  errors.name ? 'border-tesla-red-primary' : ''
                }`}
                placeholder="Enter your full name"
                disabled={state.loading}
              />
              {errors.name && (
                <p className="mt-1 text-sm text-tesla-red-400">{errors.name}</p>
              )}
            </div>

            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-tesla-gray-200 mb-2 font-tesla">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className={`tesla-input ${
                  errors.email ? 'border-tesla-red-primary' : ''
                }`}
                placeholder="Enter your email"
                disabled={state.loading}
              />
              {errors.email && (
                <p className="mt-1 text-sm text-tesla-red-400">{errors.email}</p>
              )}
            </div>

            {/* Password Field */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-tesla-gray-200 mb-2 font-tesla">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className={`tesla-input pr-12 ${
                    errors.password ? 'border-tesla-red-primary' : ''
                  }`}
                  placeholder="Create a password"
                  disabled={state.loading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-tesla-gray-400 hover:text-white transition-colors min-w-touch min-h-touch p-1"
                  disabled={state.loading}
                >
                  {showPassword ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-sm text-tesla-red-400">{errors.password}</p>
              )}
            </div>

            {/* Confirm Password Field */}
            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-tesla-gray-200 mb-2 font-tesla">
                Confirm Password
              </label>
              <input
                type={showPassword ? 'text' : 'password'}
                id="confirmPassword"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleInputChange}
                className={`tesla-input ${
                  errors.confirmPassword ? 'border-tesla-red-primary' : ''
                }`}
                placeholder="Confirm your password"
                disabled={state.loading}
              />
              {errors.confirmPassword && (
                <p className="mt-1 text-sm text-tesla-red-400">{errors.confirmPassword}</p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={state.loading}
              className="tesla-btn tesla-btn-primary w-full disabled:opacity-50"
            >
              {state.loading ? (
                <>
                  <div className="tesla-spinner w-5 h-5 mr-3" />
                  Creating Account...
                </>
              ) : (
                'Create Account'
              )}
            </button>
          </form>

          {/* Footer */}
          <div className="mt-6 text-center">
            <p className="text-tesla-gray-400 text-sm font-tesla">
              Already have an account?{' '}
              <Link to="/login" className="text-tesla-red-400 hover:text-tesla-red-300 font-medium transition-colors">
                Sign In
              </Link>
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center mt-8">
          <p className="text-tesla-gray-500 text-sm font-tesla">
            © 2024 Tesla Motors. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
};
