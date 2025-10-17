import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Briefcase, Mail, Lock, Phone, MapPin, FileText, Award, DollarSign, Clock } from 'lucide-react';

const darkOlive = '#556B2F';
const mediumOlive = '#7C934E';
const paleGreen = '#C8D9B0';
const veryLightGreen = '#F8FBF0';
const textLight = '#FFFFFF';
const textDark = '#333333';

export default function RegisterPage() {
  const navigate = useNavigate();
  const [userType, setUserType] = useState('customer');
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    fullName: '',
    phone: '',
    address: '',
    bio: '',
    specialization: '',
    experience: '',
    hourlyRate: '',
    availability: '',
    certifications: '',
    portfolio: ''
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = () => {
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }
    console.log('Form submitted:', { userType, ...formData });
    alert(`${userType === 'customer' ? 'Customer' : 'Provider'} registration submitted successfully!`);
  };

  const inputStyle = {
    width: '100%',
    padding: '12px 16px',
    border: `2px solid ${paleGreen}`,
    borderRadius: '8px',
    fontSize: '15px',
    outline: 'none',
    transition: 'border-color 0.3s ease',
    boxSizing: 'border-box'
  };

  const labelStyle = {
    display: 'block', 
    marginBottom: '8px',
    color: darkOlive,
    fontWeight: '500',
    fontSize: '14px'
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: veryLightGreen,
      padding: '40px 20px'
    }}>
      <div style={{ 
        maxWidth: '600px', 
        margin: '0 auto',
        background: textLight,
        borderRadius: '16px',
        boxShadow: '0 8px 24px rgba(85, 107, 47, 0.15)',
        overflow: 'hidden'
      }}>
        <div style={{
          background: `linear-gradient(135deg, ${darkOlive} 0%, ${mediumOlive} 100%)`,
          padding: '40px 30px',
          textAlign: 'center'
        }}>
          <h1 style={{ 
            color: textLight, 
            margin: '0 0 10px 0',
            fontSize: '32px',
            fontWeight: '600'
          }}>Create Account</h1>
          <p style={{ 
            color: paleGreen, 
            margin: 0,
            fontSize: '16px'
          }}>Join our platform today</p>
        </div>

        <div style={{ 
          display: 'flex', 
          gap: '0',
          padding: '30px 30px 20px 30px'
        }}>
          <button
            onClick={() => setUserType('customer')}
            style={{
              flex: 1,
              padding: '16px',
              background: userType === 'customer' ? paleGreen : 'transparent',
              color: userType === 'customer' ? darkOlive : textDark,
              border: `2px solid ${paleGreen}`,
              borderRadius: '8px 0 0 8px',
              fontSize: '16px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px'
            }}
          >
            <User size={20} />
            Customer
          </button>
          <button
            onClick={() => setUserType('provider')}
            style={{
              flex: 1,
              padding: '16px',
              background: userType === 'provider' ? paleGreen : 'transparent',
              color: userType === 'provider' ? darkOlive : textDark,
              border: `2px solid ${paleGreen}`,
              borderLeft: 'none',
              borderRadius: '0 8px 8px 0',
              fontSize: '16px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px'
            }}
          >
            <Briefcase size={20} />
            Provider
          </button>
        </div>

        <div style={{ padding: '0 30px 40px 30px' }}>
          <div style={{ marginBottom: '20px' }}>
            <label style={labelStyle}>
              <User size={16} style={{ display: 'inline', marginRight: '6px', verticalAlign: 'middle' }} />
              Full Name
            </label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleInputChange}
              style={inputStyle}
            />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={labelStyle}>
              <User size={16} style={{ display: 'inline', marginRight: '6px', verticalAlign: 'middle' }} />
              Username
            </label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleInputChange}
              style={inputStyle}
            />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={labelStyle}>
              <Mail size={16} style={{ display: 'inline', marginRight: '6px', verticalAlign: 'middle' }} />
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              style={inputStyle}
            />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={labelStyle}>
              <Phone size={16} style={{ display: 'inline', marginRight: '6px', verticalAlign: 'middle' }} />
              Phone Number
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              style={inputStyle}
            />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={labelStyle}>
              <Lock size={16} style={{ display: 'inline', marginRight: '6px', verticalAlign: 'middle' }} />
              Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              style={inputStyle}
            />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={labelStyle}>
              <Lock size={16} style={{ display: 'inline', marginRight: '6px', verticalAlign: 'middle' }} />
              Confirm Password
            </label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleInputChange}
              style={inputStyle}
            />
          </div>

          {userType === 'customer' && (
            <div style={{ marginBottom: '20px' }}>
              <label style={labelStyle}>
                <MapPin size={16} style={{ display: 'inline', marginRight: '6px', verticalAlign: 'middle' }} />
                Address
              </label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                rows="3"
                style={{
                  ...inputStyle,
                  fontFamily: 'inherit',
                  resize: 'vertical'
                }}
              />
            </div>
          )}

          {userType === 'provider' && (
            <>
              <div style={{ marginBottom: '20px' }}>
                <label style={labelStyle}>
                  <FileText size={16} style={{ display: 'inline', marginRight: '6px', verticalAlign: 'middle' }} />
                  Bio
                </label>
                <textarea
                  name="bio"
                  value={formData.bio}
                  onChange={handleInputChange}
                  rows="4"
                  placeholder="Tell us about yourself and your background..."
                  style={{
                    ...inputStyle,
                    fontFamily: 'inherit',
                    resize: 'vertical'
                  }}
                />
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={labelStyle}>
                  <Briefcase size={16} style={{ display: 'inline', marginRight: '6px', verticalAlign: 'middle' }} />
                  Specialization
                </label>
                <input
                  type="text"
                  name="specialization"
                  value={formData.specialization}
                  onChange={handleInputChange}
                  placeholder="e.g., Plumbing, Electrical, Carpentry"
                  style={inputStyle}
                />
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={labelStyle}>
                  <Clock size={16} style={{ display: 'inline', marginRight: '6px', verticalAlign: 'middle' }} />
                  Years of Experience
                </label>
                <input
                  type="number"
                  name="experience"
                  value={formData.experience}
                  onChange={handleInputChange}
                  min="0"
                  style={inputStyle}
                />
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={labelStyle}>
                  <DollarSign size={16} style={{ display: 'inline', marginRight: '6px', verticalAlign: 'middle' }} />
                  Hourly Rate ($)
                </label>
                <input
                  type="number"
                  name="hourlyRate"
                  value={formData.hourlyRate}
                  onChange={handleInputChange}
                  min="0"
                  step="0.01"
                  style={inputStyle}
                />
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={labelStyle}>
                  <Clock size={16} style={{ display: 'inline', marginRight: '6px', verticalAlign: 'middle' }} />
                  Availability
                </label>
                <input
                  type="text"
                  name="availability"
                  value={formData.availability}
                  onChange={handleInputChange}
                  placeholder="e.g., Mon-Fri 9AM-5PM"
                  style={inputStyle}
                />
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={labelStyle}>
                  <Award size={16} style={{ display: 'inline', marginRight: '6px', verticalAlign: 'middle' }} />
                  Certifications
                </label>
                <textarea
                  name="certifications"
                  value={formData.certifications}
                  onChange={handleInputChange}
                  rows="3"
                  placeholder="List your relevant certifications..."
                  style={{
                    ...inputStyle,
                    fontFamily: 'inherit',
                    resize: 'vertical'
                  }}
                />
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={labelStyle}>
                  <FileText size={16} style={{ display: 'inline', marginRight: '6px', verticalAlign: 'middle' }} />
                  Portfolio/Website URL
                </label>
                <input
                  type="url"
                  name="portfolio"
                  value={formData.portfolio}
                  onChange={handleInputChange}
                  placeholder="https://your-portfolio.com"
                  style={inputStyle}
                />
              </div>
            </>
          )}

          <button
            onClick={handleSubmit}
            style={{
              width: '100%',
              padding: '16px',
              background: `linear-gradient(135deg, ${darkOlive} 0%, ${mediumOlive} 100%)`,
              color: textLight,
              border: 'none',
              borderRadius: '8px',
              fontSize: '16px',
              fontWeight: '600',
              cursor: 'pointer',
              marginTop: '10px',
              transition: 'transform 0.2s ease, box-shadow 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.boxShadow = '0 8px 16px rgba(85, 107, 47, 0.3)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = 'none';
            }}
          >
            Create {userType === 'customer' ? 'Customer' : 'Provider'} Account
          </button>

          <p style={{ 
            textAlign: 'center', 
            marginTop: '20px',
            color: textDark,
            fontSize: '14px'
          }}>
            Already have an account? <span onClick={() => navigate('/login')} style={{ color: mediumOlive, fontWeight: '600', cursor: 'pointer', textDecoration: 'none' }}>Sign In</span>
          </p>
        </div>
      </div>
    </div>
  );
}