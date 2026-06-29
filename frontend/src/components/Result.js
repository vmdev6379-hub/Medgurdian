import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { API_URLS, axiosConfig } from '../api';

function Result() {
  const location = useLocation();
  const navigate = useNavigate();
  const { disease, specialist, city } = location.state || {};
  const [user, setUser] = React.useState(null);

  React.useEffect(() => {
    fetchUserProfile();
  }, []);

  const fetchUserProfile = async () => {
    try {
      const response = await axios.get(API_URLS.profile, axiosConfig);
      if (response.data.success) {
        setUser(response.data.user);
      }
    } catch (error) {
      console.error('Error fetching profile:', error);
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

  const handleBack = () => {
    navigate('/dashboard');
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--surface-0)' }}>
      <nav className="navbar" style={{ background: 'var(--surface-1)', borderBottom: '0.5px solid var(--border)' }}>
        <div className="container-fluid">
          <button 
            className="btn btn-light btn-sm" 
            onClick={handleBack}
            style={{ marginRight: '12px', background: '#378add', color: '#ffffff', border: 'none' }}
          >
            ← Back to Dashboard
          </button>
          <span className="navbar-brand" style={{ color: 'var(--text-primary)', fontWeight: '500' }}>
            🏥 MedGuardian - Results
          </span>
          <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>
              {user?.username}
            </span>
            <button 
              className="btn btn-light btn-sm" 
              onClick={handleLogout}
              style={{ padding: '6px 12px', fontSize: '13px', background: '#378add', color: '#ffffff', border: 'none' }}
            >
              Logout
            </button>
          </div>
        </div>
      </nav>
      <div style={{ flex: 1, padding: '24px' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <div className="card" style={{ padding: '40px', border: '0.5px solid var(--border)', background: 'var(--surface-2)' }}>
            <div style={{ marginBottom: '32px' }}>
              <h2 style={{ fontSize: '20px', fontWeight: '500', color: 'var(--text-primary)', marginBottom: '4px' }}>
                Prediction Results
              </h2>
              <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: 0 }}>
                Based on your selected symptoms
              </p>
            </div>
            
            <div style={{ marginBottom: '24px', padding: '24px', borderRadius: '12px', background: '#0d2a5c', border: '0.5px solid #378add' }}>
              <div style={{ fontSize: '12px', fontWeight: '500', color: '#a8b4d6', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '8px' }}>
                Predicted Disease
              </div>
              <div style={{ fontSize: '28px', fontWeight: '600', color: '#4da3ff' }}>
                {disease || 'No disease predicted'}
              </div>
            </div>

            <div style={{ marginBottom: '24px', padding: '20px', borderRadius: '12px', background: 'var(--surface-1)', border: '0.5px solid var(--border)' }}>
              <div style={{ fontSize: '12px', fontWeight: '500', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '12px' }}>
                Recommended Specialist
              </div>
              <div style={{ fontSize: '18px', fontWeight: '500', color: 'var(--text-primary)' }}>
                {specialist || 'General Physician'}
              </div>
            </div>

            <div style={{ marginBottom: '24px' }}>
              <div style={{ fontSize: '12px', fontWeight: '500', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '12px' }}>
                Doctor Details
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
                <div style={{ padding: '20px', borderRadius: '12px', background: 'var(--surface-1)', border: '0.5px solid var(--border)' }}>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '4px' }}>Specialist Type</div>
                  <div style={{ fontSize: '14px', color: 'var(--text-primary)', fontWeight: '500' }}>{specialist || 'General Physician'}</div>
                </div>
                <div style={{ padding: '20px', borderRadius: '12px', background: 'var(--surface-1)', border: '0.5px solid var(--border)' }}>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '4px' }}>Location</div>
                  <div style={{ fontSize: '14px', color: 'var(--text-primary)', fontWeight: '500' }}>{city || 'Thanjavur'}</div>
                </div>
              </div>
            </div>

            <div style={{ marginBottom: '32px' }}>
              <div style={{ fontSize: '12px', fontWeight: '500', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '12px' }}>
                Nearby Doctors
              </div>
              <iframe
                width="100%"
                height="400"
                src={`https://maps.google.com/maps?q=${specialist || 'doctor'} ${city || 'Thanjavur'}&output=embed`}
                title="Google Maps"
                style={{ borderRadius: '12px', border: '0.5px solid var(--border)' }}
              />
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <button 
                className="btn btn-primary" 
                onClick={handleBack}
                style={{ padding: '12px 24px', fontSize: '14px', borderRadius: '8px' }}
              >
                Back to Dashboard
              </button>
              <button 
                className="btn btn-light" 
                onClick={() => navigate('/profile')}
                style={{ padding: '12px 24px', fontSize: '14px', borderRadius: '8px', background: '#378add', color: '#ffffff', border: 'none' }}
              >
                View Profile
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Result;
