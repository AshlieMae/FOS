import React, { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, LogIn, CheckCircle2, AlertCircle } from 'lucide-react';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const navigate = useNavigate();
  const location = useLocation();
  
  // Check if we arrived here from a successful signup
  const successMessage = location.state?.message;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulate API delay
    setTimeout(() => {
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const user = users.find((u: any) => u.email === email && u.password === password);

      if (user) {
        setIsLoading(false);
        // Store session (simplified)
        localStorage.setItem('currentUser', JSON.stringify(user));
        navigate('/home'); 
      } else {
        setError('Invalid email or password. Please try again.');
        setIsLoading(false);
      }
    }, 800);
  };

  return (
    <div style={styles.fullscreenContainer}>
      {/* Left Side: Visual Hero (Matches Signup for Brand Consistency) */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        style={styles.heroSection}
      >
        <div style={styles.overlay} />
        <div style={styles.heroContent}>
          <motion.h1 
            initial={{ x: -30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            style={styles.heroTitle}
          >
            Welcome <br />Back.
          </motion.h1>
          <p style={styles.heroSubtitle}>
            Log in to access your personalized menu and track your active orders in real-time.
          </p>
        </div>
      </motion.div>

      {/* Right Side: Login Form */}
      <div style={styles.formSection}>
        <motion.div 
          initial={{ x: 30, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          style={styles.formBox}
        >
          <div style={{ marginBottom: '40px' }}>
            <h2 style={styles.formTitle}>Login</h2>
            <p style={styles.formSubtitle}>Enter your credentials to continue</p>
          </div>

          <form onSubmit={handleLogin}>
            <AnimatePresence mode="wait">
              {/* Success Notification */}
              {successMessage && !error && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  style={styles.successBox}
                >
                  <CheckCircle2 size={18} /> {successMessage}
                </motion.div>
              )}

              {/* Error Notification */}
              {error && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  style={styles.errorBox}
                >
                  <AlertCircle size={18} /> {error}
                </motion.div>
              )}
            </AnimatePresence>

            <div style={styles.inputField}>
              <label style={styles.label}>EMAIL ADDRESS</label>
              <div style={styles.inputControl}>
                <Mail size={18} style={styles.inputIcon} />
                <input 
                  type="email" 
                  style={styles.input} 
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required 
                />
              </div>
            </div>

            <div style={styles.inputField}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <label style={styles.label}>PASSWORD</label>
                <Link to="/forgot" style={styles.forgotLink}>Forgot?</Link>
              </div>
              <div style={styles.inputControl}>
                <Lock size={18} style={styles.inputIcon} />
                <input 
                  type="password" 
                  style={styles.input} 
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required 
                />
              </div>
            </div>

            <button type="submit" style={styles.submitBtn} disabled={isLoading}>
              {isLoading ? 'Verifying...' : 'Sign In'}
              {!isLoading && <LogIn size={20} style={{ marginLeft: '10px' }} />}
            </button>
          </form>

          <p style={styles.footer}>
            New to the platform? <Link to="/signup" style={styles.signupLink}>Create an account</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

// Styles remain consistent with Signup for a unified brand feel
const styles: { [key: string]: React.CSSProperties } = {
  fullscreenContainer: {
    display: 'flex',
    width: '100vw',
    height: '100vh',
    overflow: 'hidden',
    backgroundColor: '#fff',
    fontFamily: "'Inter', sans-serif",
  },
  heroSection: {
    flex: '1.2',
    position: 'relative',
    backgroundImage: 'url("https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=1200")',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    display: 'flex',
    alignItems: 'center',
    padding: '0 8%',
  },
  overlay: {
    position: 'absolute',
    inset: 0,
    background: 'linear-gradient(135deg, rgba(0,0,0,0.85) 0%, rgba(191, 15, 51, 0.4) 100%)',
  },
  heroContent: { position: 'relative', zIndex: 2, color: 'white', maxWidth: '450px' },
  heroTitle: { fontSize: '4.5rem', fontWeight: 900, lineHeight: 1, marginBottom: '20px' },
  heroSubtitle: { fontSize: '1.1rem', opacity: 0.8, lineHeight: 1.6 },
  formSection: { flex: '1', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px' },
  formBox: { width: '100%', maxWidth: '400px' },
  formTitle: { fontSize: '2.5rem', fontWeight: 800, color: '#111', margin: 0 },
  formSubtitle: { color: '#666', marginTop: '10px', fontSize: '1.1rem' },
  successBox: {
    backgroundColor: '#f0fdf4', color: '#16a34a', padding: '14px', borderRadius: '12px',
    display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px', fontSize: '0.9rem', border: '1px solid #dcfce7'
  },
  errorBox: {
    backgroundColor: '#fff1f2', color: '#e11d48', padding: '14px', borderRadius: '12px',
    display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px', fontSize: '0.9rem', border: '1px solid #ffe4e6'
  },
  inputField: { marginBottom: '24px' },
  label: { display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#999', marginBottom: '8px', letterSpacing: '1px' },
  inputControl: {
    display: 'flex', alignItems: 'center', border: '2px solid #f0f0f0', borderRadius: '14px', padding: '14px 18px',
  },
  inputIcon: { color: '#ccc', marginRight: '12px' },
  input: { border: 'none', outline: 'none', width: '100%', fontSize: '1rem', fontWeight: 500 },
  forgotLink: { fontSize: '0.75rem', fontWeight: 700, color: '#bf0f33', textDecoration: 'none' },
  submitBtn: {
    width: '100%', backgroundColor: '#bf0f33', color: 'white', padding: '18px', borderRadius: '14px',
    border: 'none', fontSize: '1.1rem', fontWeight: 700, cursor: 'pointer', display: 'flex',
    alignItems: 'center', justifyContent: 'center', boxShadow: '0 10px 20px rgba(191, 15, 51, 0.2)'
  },
  footer: { textAlign: 'center', marginTop: '30px', color: '#777' },
  signupLink: { color: '#bf0f33', textDecoration: 'none', fontWeight: 700 }
};

export default Login;