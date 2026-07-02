import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function LandingPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', interest_details: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:8000/api/leads/', formData);
      setSubmitted(true);
    } catch (err) {
      console.error("Error submitting lead", err);
    }
  };

  return (
    <div style={{ paddingBottom: '4rem' }}>
      {/* Hero Section */}
      <header style={{ 
        minHeight: '80vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        background: 'linear-gradient(135deg, rgba(15,23,42,0.9), rgba(0,74,173,0.8))',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute',
          width: '600px', height: '600px',
          background: 'var(--primary)',
          filter: 'blur(150px)',
          opacity: '0.15',
          borderRadius: '50%',
          top: '-20%', left: '-10%'
        }} />
        
        <div className="container animate-fade-in" style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <h1 style={{ fontSize: '4rem', marginBottom: '1rem', background: 'linear-gradient(to right, #fff, #94a3b8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Powering the Future with Solar
          </h1>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto 2rem' }}>
            Premium solar distribution and installation services. We bring sustainable energy solutions directly to your doorstep.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <a href="#interest-form" className="btn btn-primary">Get a Quote</a>
            <button onClick={() => navigate('/login')} className="btn btn-secondary">Login</button>
          </div>
        </div>
      </header>

      {/* Interest Form Section */}
      <section id="interest-form" className="container" style={{ marginTop: '-80px', position: 'relative', zIndex: 2 }}>
        <div className="glass-panel" style={{ padding: '3rem', maxWidth: '600px', margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Show Your Interest</h2>
          
          {submitted ? (
            <div style={{ textAlign: 'center', padding: '2rem', background: 'rgba(16, 185, 129, 0.1)', borderRadius: 'var(--radius-md)', color: 'var(--success)' }}>
              <h3>Thank you!</h3>
              <p>Your interest has been recorded. Our sales executive will contact you shortly.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="input-group">
                <label className="input-label">Full Name</label>
                <input required type="text" className="input-field" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} placeholder="John Doe" />
              </div>
              <div className="input-group">
                <label className="input-label">Email Address</label>
                <input required type="email" className="input-field" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} placeholder="john@example.com" />
              </div>
              <div className="input-group">
                <label className="input-label">Phone Number</label>
                <input required type="text" className="input-field" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} placeholder="+1 234 567 890" />
              </div>
              <div className="input-group">
                <label className="input-label">How can we help you?</label>
                <textarea required className="input-field" rows="4" value={formData.interest_details} onChange={e => setFormData({...formData, interest_details: e.target.value})} placeholder="I am interested in installing solar panels for my 3-bedroom house..."></textarea>
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Submit Request</button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
