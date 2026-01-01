import React, { useState, useEffect } from 'react';
import { initializeApp } from 'firebase/app';
import { Link } from 'react-router-dom';
import { 
  getAuth, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut 
} from 'firebase/auth';

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCcaoVIzjoQIwAJ_9m_zxBcjPcWBjuSmBk",
  authDomain: "sign-up-login-page-af63e.firebaseapp.com",
  projectId: "sign-up-login-page-af63e",
  storageBucket: "sign-up-login-page-af63e.firebasestorage.app",
  messagingSenderId: "287209245759",
  appId: "1:287209245759:web:f70c09d0b6326e5d277c8a",
  measurementId: "G-HRDDHHJE3X"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const App = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUser(user);
        setIsAuthenticated(true);
      } else {
        setIsAuthenticated(false);
        setUser(null);
      }
    });
    return unsubscribe;
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    if (error) setError('');
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await signInWithEmailAndPassword(
        auth,
        formData.email,
        formData.password
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    try {
      await createUserWithEmailAndPassword(
        auth,
        formData.email,
        formData.password
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setFormData({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
      });
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  if (isAuthenticated) {
    return <MainPage user={user} onLogout={handleLogout} />;
  }

  return (
    <div style={styles.appContainer}>
      <div style={styles.authContainer}>
        <div style={styles.authCard}>
          
          {/* Header */}
          <div style={styles.authHeader}>
            <div style={styles.authIcon}>
              <svg viewBox="0 0 24 24" style={styles.authIconSvg}>
                <path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h1 style={styles.authTitle}>Welcome</h1>
            <p style={styles.authSubtitle}>
              {isLogin ? 'Sign in to continue' : 'Create your account'}
            </p>
          </div>

          {/* Toggle Buttons */}
          <div style={styles.toggleContainer}>
            <button
              type="button"
              onClick={() => {
                setIsLogin(true);
                setError('');
              }}
              style={{
                ...styles.toggleBtn,
                ...(isLogin ? styles.toggleBtnActive : {})
              }}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setIsLogin(false);
                setError('');
              }}
              style={{
                ...styles.toggleBtn,
                ...(!isLogin ? styles.toggleBtnActive : {})
              }}
            >
              Sign Up
            </button>
          </div>

          {/* Form */}
          <form onSubmit={isLogin ? handleLogin : handleSignup} style={styles.authForm}>
            
            {!isLogin && (
              <div style={styles.formGroup}>
                <label style={styles.label}>Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  required={!isLogin}
                  style={styles.input}
                />
              </div>
            )}

            <div style={styles.formGroup}>
              <label style={styles.label}>Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
                style={styles.input}
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Password</label>
              <div style={styles.passwordInput}>
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  required
                  minLength="6"
                  style={styles.passwordField}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={styles.showPasswordBtn}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            {!isLogin && (
              <div style={styles.formGroup}>
                <label style={styles.label}>Confirm Password</label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="••••••••"
                  required={!isLogin}
                  minLength="6"
                  style={styles.input}
                />
              </div>
            )}

            {error && (
              <div style={styles.errorMessage}>
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              style={{
                ...styles.submitBtn,
                ...(loading ? styles.submitBtnLoading : {})
              }}
            >
              {loading ? (
                <span style={styles.btnLoading}>
                  <span style={styles.spinner}></span>
                  {isLogin ? 'Signing In...' : 'Creating Account...'}
                </span>
              ) : (
                isLogin ? 'Sign In' : 'Sign Up'
              )}
            </button>

            <div style={styles.formFooter}>
              <p style={styles.footerText}>
                {isLogin ? "Don't have an account? " : "Already have an account? "}
                <button
                  type="button"
                  onClick={() => {
                    setIsLogin(!isLogin);
                    setError('');
                  }}
                  style={styles.switchBtn}
                >
                  {isLogin ? 'Sign Up' : 'Sign In'}
                </button>
              </p>
            </div>
          </form>
        </div>

        <p style={styles.secureText}>
          Secure authentication  
        </p>
      </div>
    </div>
  );
};

// Main Page Component
const MainPage = ({ user, onLogout }) => {
  return (
    <div style={styles.mainContainer}>
      {/* Navigation */}
      <nav style={styles.navbar}>
        <div style={styles.navContent}>
          <div style={styles.navLogo}>
            <div style={styles.logoIcon}></div>
            <span style={styles.logoText}>Dashboard</span>
          </div>
          <div style={styles.navUser}>
            <div style={styles.userInfo}>
              <p style={styles.userName}>{user?.email || 'User'}</p>
              <p style={styles.userStatus}>Logged in</p>
            </div>
            <button
              onClick={onLogout}
              style={styles.logoutBtn}
            >
              Sign Out
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main style={styles.mainContent}>
        {/* Welcome Card */}
        <div style={styles.welcomeCard}>
          <h1 style={styles.welcomeTitle}>Welcome back! 👋</h1>
          <p style={styles.welcomeText}>You're successfully authenticated and ready to go.</p>
        </div>

        {/* Content Grid */}
        <div style={styles.cardsGrid}>
          {/* Card 1 */}
          <div style={styles.infoCard}>
            <div style={styles.cardIcon}>
              <svg viewBox="0 0 24 24" style={styles.cardIconSvg}>
                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 style={styles.cardTitle}>Account Verified</h3>
            <p style={styles.cardText}>Your email has been verified and your account is secure.</p>
          </div>

          {/* Card 2 */}
          <div style={styles.infoCard}>
            <div style={styles.cardIcon}>
              <svg viewBox="0 0 24 24" style={styles.cardIconSvg}>
                <path d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
            <h3 style={styles.cardTitle}>User Info</h3>
            <p style={styles.cardText}>Email: {user?.email}</p>
            <p style={styles.cardText}>User ID: {user?.uid?.substring(0, 8)}...</p>
          </div>

          {/* Card 3 */}
          <div style={styles.infoCard}>
            <div style={styles.cardIcon}>
              <svg viewBox="0 0 24 24" style={styles.cardIconSvg}>
                <path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h3 style={styles.cardTitle}>Secure Session</h3>
            <p style={styles.cardText}>Your session is encrypted and protected.</p>
          </div>
        </div>

        {/* Action Button */}
        <div style={styles.actionSection}>
          <Link to='/dashboard' style={styles.actionLink}>
            <button style={styles.actionBtn}>
              Get Started
            </button>
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer style={styles.mainFooter}>
        <p style={styles.footerText}>© 2024 Your App. All rights reserved.</p>
      </footer>
    </div>
  );
};

// Styles
const styles = {
  // Login Page Styles
  appContainer: {
    background: '#121212',
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px'
  },
  authContainer: {
    width: '100%',
    maxWidth: '440px',
    margin: '0 auto'
  },
  authCard: {
    background: '#1e1e1e',
    borderRadius: '16px',
    padding: '40px',
    boxShadow: '0 10px 30px rgba(138, 43, 226, 0.2)',
    border: '1px solid #2d2d2d'
  },
  authHeader: {
    textAlign: 'center',
    marginBottom: '30px'
  },
  authIcon: {
    width: '60px',
    height: '60px',
    background: 'linear-gradient(135deg, #8a2be2, #4b0082)',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 20px'
  },
  authIconSvg: {
    width: '30px',
    height: '30px',
    fill: '#ffffff'
  },
  authTitle: {
    color: '#8a2be2',
    fontSize: '28px',
    fontWeight: '600',
    margin: '0 0 10px'
  },
  authSubtitle: {
    color: '#9370db',
    fontSize: '16px',
    margin: '0'
  },
  toggleContainer: {
    display: 'flex',
    background: '#2d2d2d',
    borderRadius: '12px',
    padding: '4px',
    marginBottom: '30px'
  },
  toggleBtn: {
    flex: '1',
    padding: '12px 20px',
    background: 'transparent',
    border: 'none',
    color: '#9370db',
    fontSize: '16px',
    fontWeight: '500',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'all 0.3s ease'
  },
  toggleBtnActive: {
    background: 'linear-gradient(135deg, #8a2be2, #4b0082)',
    color: '#ffffff'
  },
  authForm: {
    width: '100%'
  },
  formGroup: {
    marginBottom: '24px'
  },
  label: {
    display: 'block',
    color: '#9370db',
    fontSize: '14px',
    fontWeight: '500',
    marginBottom: '8px'
  },
  input: {
    width: '100%',
    padding: '14px 16px',
    background: '#2d2d2d',
    border: '2px solid #2d2d2d',
    borderRadius: '8px',
    fontSize: '16px',
    color: '#ffffff',
    outline: 'none',
    transition: 'border-color 0.3s ease',
    boxSizing: 'border-box',
    ':focus': {
      borderColor: '#8a2be2',
      boxShadow: '0 0 0 3px rgba(138, 43, 226, 0.3)'
    }
  },
  passwordInput: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center'
  },
  passwordField: {
    width: '100%',
    padding: '14px 16px',
    background: '#2d2d2d',
    border: '2px solid #2d2d2d',
    borderRadius: '8px',
    fontSize: '16px',
    color: '#ffffff',
    outline: 'none',
    transition: 'border-color 0.3s ease',
    boxSizing: 'border-box',
    paddingRight: '70px'
  },
  showPasswordBtn: {
    position: 'absolute',
    right: '8px',
    background: 'transparent',
    border: 'none',
    color: '#9370db',
    fontSize: '14px',
    fontWeight: '500',
    cursor: 'pointer',
    padding: '6px 12px',
    borderRadius: '4px',
    transition: 'color 0.3s ease',
    ':hover': {
      color: '#8a2be2'
    }
  },
  errorMessage: {
    background: '#ff6b6b',
    color: '#ffffff',
    padding: '12px 16px',
    borderRadius: '8px',
    fontSize: '14px',
    marginBottom: '20px',
    textAlign: 'center'
  },
  submitBtn: {
    width: '100%',
    padding: '16px',
    background: 'linear-gradient(135deg, #8a2be2, #4b0082)',
    color: '#ffffff',
    border: 'none',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    marginBottom: '24px',
    ':hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 6px 20px rgba(138, 43, 226, 0.4)'
    },
    ':disabled': {
      opacity: '0.7',
      cursor: 'not-allowed',
      transform: 'none',
      boxShadow: 'none'
    }
  },
  submitBtnLoading: {
    opacity: '0.8'
  },
  btnLoading: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px'
  },
  spinner: {
    width: '16px',
    height: '16px',
    border: '2px solid rgba(255, 255, 255, 0.3)',
    borderTopColor: '#ffffff',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite'
  },
  formFooter: {
    textAlign: 'center',
    marginTop: '24px',
    paddingTop: '24px',
    borderTop: '1px solid #2d2d2d'
  },
  switchBtn: {
    background: 'none',
    border: 'none',
    color: '#8a2be2',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    padding: '0',
    marginLeft: '4px',
    textDecoration: 'underline',
    ':hover': {
      color: '#9370db'
    }
  },
  secureText: {
    textAlign: 'center',
    color: '#9370db',
    fontSize: '12px',
    marginTop: '20px',
    opacity: '0.7'
  },

  // Main Page Styles
  mainContainer: {
    background: '#121212',
    minHeight: '100vh',
    color: '#ffffff'
  },
  navbar: {
    background: '#1e1e1e',
    boxShadow: '0 2px 10px rgba(138, 43, 226, 0.2)',
    position: 'sticky',
    top: '0',
    zIndex: '1000',
    borderBottom: '2px solid #8a2be2'
  },
  navContent: {
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '0 20px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: '70px'
  },
  navLogo: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px'
  },
  logoIcon: {
    width: '32px',
    height: '32px',
    background: 'linear-gradient(135deg, #8a2be2, #4b0082)',
    borderRadius: '8px'
  },
  logoText: {
    fontSize: '24px',
    fontWeight: '700',
    color: '#8a2be2'
  },
  navUser: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px'
  },
  userInfo: {
    textAlign: 'right'
  },
  userName: {
    margin: '0',
    fontSize: '14px',
    fontWeight: '600',
    color: '#ffffff'
  },
  userStatus: {
    margin: '4px 0 0',
    fontSize: '12px',
    color: '#8a2be2'
  },
  logoutBtn: {
    padding: '10px 20px',
    background: 'transparent',
    border: '2px solid #ff6b6b',
    color: '#ff6b6b',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    ':hover': {
      background: '#ff6b6b',
      color: '#ffffff'
    }
  },
  mainContent: {
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '30px 20px'
  },
  welcomeCard: {
    background: '#1e1e1e',
    borderRadius: '16px',
    padding: '40px',
    marginBottom: '40px',
    border: '1px solid #8a2be2',
    boxShadow: '0 8px 30px rgba(138, 43, 226, 0.2)'
  },
  welcomeTitle: {
    color: '#8a2be2',
    fontSize: '36px',
    margin: '0 0 16px',
    fontWeight: '700'
  },
  welcomeText: {
    color: '#9370db',
    fontSize: '18px',
    margin: '0',
    lineHeight: '1.6'
  },
  cardsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '24px',
    marginBottom: '40px'
  },
  infoCard: {
    background: '#1e1e1e',
    borderRadius: '16px',
    padding: '30px',
    border: '1px solid #2d2d2d',
    transition: 'all 0.3s ease',
    ':hover': {
      transform: 'translateY(-4px)',
      borderColor: '#8a2be2',
      boxShadow: '0 10px 30px rgba(138, 43, 226, 0.3)'
    }
  },
  cardIcon: {
    width: '56px',
    height: '56px',
    background: 'rgba(138, 43, 226, 0.1)',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '24px'
  },
  cardIconSvg: {
    width: '24px',
    height: '24px',
    fill: '#8a2be2'
  },
  cardTitle: {
    color: '#8a2be2',
    fontSize: '20px',
    fontWeight: '600',
    margin: '0 0 12px'
  },
  cardText: {
    color: '#9370db',
    fontSize: '16px',
    margin: '0 0 8px',
    lineHeight: '1.5'
  },
  actionSection: {
    textAlign: 'center',
    marginTop: '40px'
  },
  actionLink: {
    textDecoration: 'none'
  },
  actionBtn: {
    padding: '18px 48px',
    background: 'linear-gradient(135deg, #8a2be2, #4b0082)',
    color: '#ffffff',
    border: 'none',
    borderRadius: '12px',
    fontSize: '18px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    ':hover': {
      transform: 'translateY(-3px)',
      boxShadow: '0 10px 30px rgba(138, 43, 226, 0.4)'
    }
  },
  mainFooter: {
    textAlign: 'center',
    padding: '30px 20px',
    color: '#9370db',
    borderTop: '1px solid #2d2d2d',
    marginTop: '60px'
  },
  footerText: {
    margin: '0',
    fontSize: '14px'
  }
};

// Add CSS animation
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;
document.head.appendChild(styleSheet);

export default App;