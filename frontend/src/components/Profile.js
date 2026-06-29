import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { API_URLS, axiosConfig } from '../api';

function Profile() {
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    age: '',
    weight: '',
    height: '',
    phone: '',
    location: ''
  });
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await axios.get(API_URLS.profile, axiosConfig);
      if (response.data.success) {
        setUser(response.data.user);
        setFormData(response.data.user);
      }
    } catch (error) {
      console.error('Error fetching profile:', error);
      navigate('/login');
    }
  };

  const handleLogout = async () => {
    try {
      await axios.post(API_URLS.logout, {}, axiosConfig);
      navigate('/login');
    } catch (error) {
      console.error('Logout error:', error);
      navigate('/login');
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
    setMessage('');
  };

  const handleCancel = () => {
    setIsEditing(false);
    setFormData(user);
    setMessage('');
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put(API_URLS.profile, formData, axiosConfig);
      if (response.data.success) {
        setUser(response.data.user);
        setIsEditing(false);
        setMessage('Profile updated successfully!');
      } else {
        setMessage('Failed to update profile');
      }
    } catch (error) {
      console.error('Error updating profile:', error);
      setMessage('Failed to update profile');
    }
  };

  if (!user) {
    return (
      <div className="text-center mt-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--surface-0)' }}>
      <nav className="navbar" style={{ background: 'var(--surface-1)', borderBottom: '0.5px solid var(--border)' }}>
        <div className="container-fluid">
          <button 
            className="btn btn-light btn-sm" 
            onClick={() => navigate('/dashboard')}
            style={{ marginRight: '12px', background: '#378add', color: '#ffffff', border: 'none' }}
          >
            ← Back to Dashboard
          </button>
          <span className="navbar-brand" style={{ color: 'var(--text-primary)', fontWeight: '500' }}>
            🏥 MedGuardian - Profile
          </span>
          <button 
            className="btn btn-light btn-sm" 
            onClick={handleLogout}
            style={{ marginLeft: 'auto', padding: '6px 12px', fontSize: '13px', background: '#378add', color: '#ffffff', border: 'none' }}
          >
            Logout
          </button>
        </div>
      </nav>
      <div style={{ flex: 1, padding: '24px' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div className="card" style={{ padding: '40px', border: '0.5px solid var(--border)', background: 'var(--surface-2)' }}>
            <div style={{ textAlign: 'center', marginBottom: '32px' }}>
              <div 
                style={{ 
                  width: '80px', 
                  height: '80px', 
                  borderRadius: '50%', 
                  background: 'var(--bg-accent)', 
                  color: 'var(--text-accent)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  fontSize: '28px', 
                  fontWeight: '600',
                  margin: '0 auto 16px'
                }}
              >
                {user.username.charAt(0).toUpperCase()}
              </div>
              <h2 style={{ fontSize: '20px', fontWeight: '500', color: 'var(--text-primary)', marginBottom: '4px' }}>
                {user.username}
              </h2>
              <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: 0 }}>
                {user.location}
              </p>
            </div>

            {message && (
              <div style={{ 
                padding: '12px 16px', 
                borderRadius: 'var(--radius)', 
                fontSize: '13px',
                marginBottom: '24px',
                background: message.includes('success') ? 'rgba(34, 197, 94, 0.15)' : 'rgba(239, 68, 68, 0.15)',
                border: message.includes('success') ? '0.5px solid rgba(34, 197, 94, 0.3)' : '0.5px solid rgba(239, 68, 68, 0.3)',
                color: message.includes('success') ? '#86efac' : '#fca5a5'
              }}>
                {message}
              </div>
            )}

            {isEditing ? (
              <form onSubmit={handleSave}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px', marginBottom: '20px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: '500', color: 'var(--text-secondary)', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.07em' }}>
                      Username
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      name="username"
                      value={formData.username}
                      onChange={handleChange}
                      disabled
                      style={{ width: '100%', padding: '12px', fontSize: '14px', background: 'var(--surface-0)', cursor: 'not-allowed' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: '500', color: 'var(--text-secondary)', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.07em' }}>
                      Email
                    </label>
                    <input
                      type="email"
                      className="form-control"
                      name="email"
                      value={formData.email || ''}
                      onChange={handleChange}
                      style={{ width: '100%', padding: '12px', fontSize: '14px' }}
                    />
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '20px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: '500', color: 'var(--text-secondary)', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.07em' }}>
                      Age
                    </label>
                    <input
                      type="number"
                      className="form-control"
                      name="age"
                      value={formData.age || ''}
                      onChange={handleChange}
                      style={{ width: '100%', padding: '12px', fontSize: '14px' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: '500', color: 'var(--text-secondary)', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.07em' }}>
                      Weight (kg)
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      className="form-control"
                      name="weight"
                      value={formData.weight || ''}
                      onChange={handleChange}
                      style={{ width: '100%', padding: '12px', fontSize: '14px' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: '500', color: 'var(--text-secondary)', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.07em' }}>
                      Height (cm)
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      className="form-control"
                      name="height"
                      value={formData.height || ''}
                      onChange={handleChange}
                      style={{ width: '100%', padding: '12px', fontSize: '14px' }}
                    />
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px', marginBottom: '28px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: '500', color: 'var(--text-secondary)', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.07em' }}>
                      Phone
                    </label>
                    <input
                      type="tel"
                      className="form-control"
                      name="phone"
                      value={formData.phone || ''}
                      onChange={handleChange}
                      style={{ width: '100%', padding: '12px', fontSize: '14px' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: '500', color: 'var(--text-secondary)', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.07em' }}>
                      Location
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      disabled
                      style={{ width: '100%', padding: '12px', fontSize: '14px', background: 'var(--surface-0)', cursor: 'not-allowed' }}
                    />
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '12px' }}>
                  <button type="submit" className="btn btn-primary" style={{ padding: '12px 24px', fontSize: '14px', borderRadius: '8px' }}>
                    Save Changes
                  </button>
                  <button type="button" className="btn btn-light" onClick={handleCancel} style={{ padding: '12px 24px', fontSize: '14px', borderRadius: '8px', background: '#378add', color: '#ffffff', border: 'none' }}>
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <div>
                <div style={{ marginBottom: '24px' }}>
                  <div style={{ fontSize: '12px', fontWeight: '500', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '12px' }}>
                    Account Information
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
                    <div style={{ padding: '20px', borderRadius: '12px', background: 'var(--surface-1)', border: '0.5px solid var(--border)' }}>
                      <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '4px' }}>Username</div>
                      <div style={{ fontSize: '14px', color: 'var(--text-primary)', fontWeight: '500' }}>{user.username}</div>
                    </div>
                    <div style={{ padding: '20px', borderRadius: '12px', background: 'var(--surface-1)', border: '0.5px solid var(--border)' }}>
                      <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '4px' }}>Email</div>
                      <div style={{ fontSize: '14px', color: 'var(--text-primary)', fontWeight: '500' }}>{user.email || 'Not provided'}</div>
                    </div>
                  </div>
                </div>
                <div style={{ marginBottom: '24px' }}>
                  <div style={{ fontSize: '12px', fontWeight: '500', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '12px' }}>
                    Personal Details
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
                    <div style={{ padding: '20px', borderRadius: '12px', background: 'var(--surface-1)', border: '0.5px solid var(--border)' }}>
                      <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '4px' }}>Age</div>
                      <div style={{ fontSize: '14px', color: 'var(--text-primary)', fontWeight: '500' }}>{user.age || 'Not provided'}</div>
                    </div>
                    <div style={{ padding: '20px', borderRadius: '12px', background: 'var(--surface-1)', border: '0.5px solid var(--border)' }}>
                      <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '4px' }}>Weight</div>
                      <div style={{ fontSize: '14px', color: 'var(--text-primary)', fontWeight: '500' }}>{user.weight ? `${user.weight} kg` : 'Not provided'}</div>
                    </div>
                    <div style={{ padding: '20px', borderRadius: '12px', background: 'var(--surface-1)', border: '0.5px solid var(--border)' }}>
                      <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '4px' }}>Height</div>
                      <div style={{ fontSize: '14px', color: 'var(--text-primary)', fontWeight: '500' }}>{user.height ? `${user.height} cm` : 'Not provided'}</div>
                    </div>
                  </div>
                </div>
                <div style={{ marginBottom: '32px' }}>
                  <div style={{ fontSize: '12px', fontWeight: '500', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '12px' }}>
                    Contact Information
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
                    <div style={{ padding: '20px', borderRadius: '12px', background: 'var(--surface-1)', border: '0.5px solid var(--border)' }}>
                      <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '4px' }}>Phone</div>
                      <div style={{ fontSize: '14px', color: 'var(--text-primary)', fontWeight: '500' }}>{user.phone || 'Not provided'}</div>
                    </div>
                    <div style={{ padding: '20px', borderRadius: '12px', background: 'var(--surface-1)', border: '0.5px solid var(--border)' }}>
                      <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '4px' }}>Location</div>
                      <div style={{ fontSize: '14px', color: 'var(--text-primary)', fontWeight: '500' }}>{user.location}</div>
                    </div>
                  </div>
                </div>
                <button 
                  className="btn btn-primary" 
                  onClick={handleEdit}
                  style={{ padding: '12px 24px', fontSize: '14px', borderRadius: '8px' }}
                >
                  Edit Profile
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
