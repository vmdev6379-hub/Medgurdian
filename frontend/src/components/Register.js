import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { API_URLS, axiosConfig } from '../api';

function Register() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [location, setLocation] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    try {
      const response = await axios.post(API_URLS.register, {
        username,
        email,
        password,
        confirm_password: confirmPassword,
        location
      }, axiosConfig);
      if (response.data.success) {
        setSuccess('Registration successful! Redirecting to login...');
        setTimeout(() => {
          navigate('/login');
        }, 2000);
      } else {
        setError(response.data.message || 'Registration failed');
      }
    } catch (error) {
      console.error('Registration error:', error);
      const errorMessage = error.response?.data?.message || error.message || 'Registration failed. Please try again.';
      console.log('Error message to display:', errorMessage);
      setError(errorMessage);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--surface-0)' }}>
      <nav className="navbar" style={{ background: 'var(--surface-1)', borderBottom: '0.5px solid var(--border)' }}>
        <div className="container-fluid">
          <button 
            className="btn btn-light btn-sm" 
            onClick={() => navigate('/login')}
            style={{ marginRight: '12px', background: '#378add', color: '#ffffff', border: 'none' }}
          >
            ← Back
          </button>
          <span className="navbar-brand" style={{ color: 'var(--text-primary)', fontWeight: '500' }}>
            🏥 MedGuardian
          </span>
        </div>
      </nav>
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 20px' }}>
        <div style={{ width: '100%', maxWidth: '500px' }}>
          <div className="card" style={{ padding: '40px', border: '0.5px solid var(--border)', background: 'var(--surface-2)' }}>
            <div style={{ textAlign: 'center', marginBottom: '32px' }}>
              <div style={{ 
                width: '72px', 
                height: '72px', 
                borderRadius: '50%', 
                background: 'var(--bg-accent)', 
                color: 'var(--text-accent)', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                fontSize: '28px', 
                fontWeight: '600',
                margin: '0 auto 16px'
              }}>
                🏥
              </div>
              <h2 style={{ fontSize: '20px', fontWeight: '500', color: 'var(--text-primary)', marginBottom: '4px' }}>
                Create Account
              </h2>
              <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: 0 }}>
                Sign up to get started with MedGuardian
              </p>
            </div>
            {error && (
              <div className="alert alert-danger" role="alert" style={{ 
                padding: '12px 16px', 
                borderRadius: 'var(--radius)', 
                fontSize: '13px',
                marginBottom: '20px',
                background: 'rgba(239, 68, 68, 0.15)',
                border: '0.5px solid rgba(239, 68, 68, 0.3)',
                color: '#fca5a5'
              }}>
                {error}
              </div>
            )}
            {success && (
              <div className="alert alert-success" role="alert" style={{ 
                padding: '12px 16px', 
                borderRadius: 'var(--radius)', 
                fontSize: '13px',
                marginBottom: '20px',
                background: 'rgba(34, 197, 94, 0.15)',
                border: '0.5px solid rgba(34, 197, 94, 0.3)',
                color: '#86efac'
              }}>
                {success}
              </div>
            )}
            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: '500', color: 'var(--text-secondary)', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.07em' }}>
                  Username
                </label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Choose a username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  style={{ width: '100%', padding: '12px', fontSize: '14px' }}
                />
              </div>
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: '500', color: 'var(--text-secondary)', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.07em' }}>
                  Email
                </label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{ width: '100%', padding: '12px', fontSize: '14px' }}
                />
              </div>
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: '500', color: 'var(--text-secondary)', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.07em' }}>
                  Password
                </label>
                <input
                  type="password"
                  className="form-control"
                  placeholder="Create a password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  style={{ width: '100%', padding: '12px', fontSize: '14px' }}
                />
              </div>
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: '500', color: 'var(--text-secondary)', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.07em' }}>
                  Confirm Password
                </label>
                <input
                  type="password"
                  className="form-control"
                  placeholder="Confirm your password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  style={{ width: '100%', padding: '12px', fontSize: '14px' }}
                />
              </div>
              <div style={{ marginBottom: '28px' }}>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: '500', color: 'var(--text-secondary)', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.07em' }}>
                  Location
                </label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Example: Thanjavur"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  required
                  style={{ width: '100%', padding: '12px', fontSize: '14px' }}
                />
              </div>
              <button type="submit" className="btn btn-primary w-100" style={{ padding: '12px 16px', fontSize: '14px', borderRadius: '8px' }}>
                Create Account
              </button>
            </form>
            <p style={{ textAlign: 'center', marginTop: '24px', fontSize: '13px', color: 'var(--text-muted)' }}>
              Already have an account?{' '}
              <Link to="/login" style={{ color: 'var(--text-accent)', textDecoration: 'none', fontWeight: '500' }}>
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;
