import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { API_URLS, axiosConfig } from '../api';

function Dashboard() {
  const [symptoms, setSymptoms] = useState([]);
  const [filteredSymptoms, setFilteredSymptoms] = useState([]);
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchSymptoms();
    fetchUserProfile();
  }, []);

  useEffect(() => {
    console.log('Filtering symptoms. Search term:', searchTerm, 'Total symptoms:', symptoms.length);
    const filtered = symptoms.filter(symptom =>
      symptom.toLowerCase().includes(searchTerm.toLowerCase())
    );
    console.log('Filtered symptoms count:', filtered.length);
    setFilteredSymptoms(filtered);
  }, [searchTerm, symptoms]);

  const fetchSymptoms = async () => {
    try {
      console.log('Fetching symptoms from:', API_URLS.symptoms);
      const response = await axios.get(API_URLS.symptoms, axiosConfig);
      console.log('Symptoms received:', response.data);
      setSymptoms(response.data);
      setFilteredSymptoms(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching symptoms:', error);
      setLoading(false);
    }
  };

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

  const handleCheckboxChange = (symptom) => {
    if (selectedSymptoms.includes(symptom)) {
      setSelectedSymptoms(selectedSymptoms.filter(s => s !== symptom));
    } else {
      setSelectedSymptoms([...selectedSymptoms, symptom]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (selectedSymptoms.length === 0) {
      alert('Please select at least one symptom');
      return;
    }
    try {
      const response = await axios.post(API_URLS.predict, {
        symptoms: selectedSymptoms
      }, axiosConfig);
      navigate('/result', { state: response.data });
    } catch (error) {
      console.error('Prediction error:', error);
      alert('Prediction failed. Please try again.');
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--surface-0)' }}>
      <nav className="navbar" style={{ background: 'var(--surface-1)', borderBottom: '0.5px solid var(--border)' }}>
        <div className="container-fluid">
          <button 
            className="btn btn-light btn-sm" 
            onClick={handleLogout}
            style={{ marginRight: '12px', background: '#378add', color: '#ffffff', border: 'none' }}
          >
            ← Logout
          </button>
          <span className="navbar-brand" style={{ color: 'var(--text-primary)', fontWeight: '500' }}>
            🏥 MedGuardian - Dashboard
          </span>
          <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>
              Welcome, {user?.username}
            </span>
            <button 
              className="btn btn-light btn-sm" 
              onClick={() => navigate('/profile')}
              style={{ padding: '6px 12px', fontSize: '13px', background: '#378add', color: '#ffffff', border: 'none' }}
            >
              Profile
            </button>
          </div>
        </div>
      </nav>
      <div style={{ flex: 1, padding: '24px' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div style={{ marginBottom: '24px' }}>
            <h2 style={{ fontSize: '20px', fontWeight: '500', color: 'var(--text-primary)', marginBottom: '4px' }}>
              Disease Prediction
            </h2>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: 0 }}>
              Select your symptoms to predict potential diseases
            </p>
          </div>
          <div style={{ marginBottom: '20px' }}>
            <input
              type="text"
              className="form-control"
              placeholder="Search symptoms..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ width: '100%' }}
            />
          </div>
          {loading ? (
            <div style={{ textAlign: 'center', padding: '40px' }}>
              <div className="spinner-border text-primary" role="status" style={{ width: '32px', height: '32px' }}>
                <span className="visually-hidden">Loading...</span>
              </div>
              <p style={{ marginTop: '12px', color: 'var(--text-muted)', fontSize: '13px' }}>Loading symptoms...</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: '20px' }}>
                <div style={{ fontSize: '12px', fontWeight: '500', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '12px' }}>
                  Selected Symptoms ({selectedSymptoms.length})
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' }}>
                  {selectedSymptoms.map((symptom, index) => (
                    <span
                      key={index}
                      style={{ 
                        cursor: 'pointer', 
                        fontSize: '12px', 
                        padding: '4px 10px', 
                        borderRadius: 'var(--radius)',
                        background: 'var(--fill-accent)',
                        color: 'var(--on-accent)',
                        border: '0.5px solid transparent',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px'
                      }}
                      onClick={() => handleCheckboxChange(symptom)}
                    >
                      {symptom} ×
                    </span>
                  ))}
                  {selectedSymptoms.length === 0 && (
                    <span style={{ color: 'var(--text-muted)', fontSize: '13px' }}>No symptoms selected</span>
                  )}
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(155px, 1fr))', gap: '10px', marginBottom: '20px' }}>
                {filteredSymptoms.map((symptom, index) => (
                  <div key={index}>
                    <div
                      style={{
                        padding: '18px 12px 14px',
                        borderRadius: '12px',
                        textAlign: 'center',
                        cursor: 'pointer',
                        border: selectedSymptoms.includes(symptom) ? '0.5px solid #378add' : '0.5px solid var(--border)',
                        background: selectedSymptoms.includes(symptom) ? '#0d2a5c' : 'var(--surface-2)',
                        color: selectedSymptoms.includes(symptom) ? '#4da3ff' : 'var(--text-primary)',
                        fontSize: '13px',
                        transition: 'all 0.12s',
                        fontWeight: selectedSymptoms.includes(symptom) ? '500' : '400',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '4px'
                      }}
                      onClick={() => handleCheckboxChange(symptom)}
                      onMouseEnter={(e) => {
                        if (!selectedSymptoms.includes(symptom)) {
                          e.target.style.background = 'var(--surface-1)';
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (!selectedSymptoms.includes(symptom)) {
                          e.target.style.background = 'var(--surface-2)';
                        }
                      }}
                    >
                      {symptom}
                    </div>
                  </div>
                ))}
                {filteredSymptoms.length === 0 && (
                  <div style={{ gridColumn: '1 / -1', textAlign: 'center', color: 'var(--text-muted)', fontSize: '13px', padding: '40px' }}>
                    No symptoms found matching your search
                  </div>
                )}
              </div>
              <div style={{ marginTop: '20px' }}>
                <button 
                  type="submit" 
                  className="btn btn-primary" 
                  disabled={selectedSymptoms.length === 0}
                  style={{ padding: '10px 24px', fontSize: '14px' }}
                >
                  Predict Disease
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
