import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, ArrowRight, AlertCircle, User } from 'lucide-react'; // Added User icon

const Signup: React.FC = () => {
  const [fullName, setFullName] = useState(''); // New state for Full Name
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    setTimeout(() => {
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      
      // Basic validation
      if (!fullName.trim()) {
        setError('Please enter your full name.');
        setIsLoading(false);
        return;
      }

      if (users.find((user: any) => user.email === email)) {
        setError('This email is already registered.');
        setIsLoading(false);
        return;
      }

      if (password.length < 6) {
        setError('Password must be at least 6 characters.');
        setIsLoading(false);
        return;
      }

      // Saving user with name
      users.push({ fullName, email, password });
      localStorage.setItem('users', JSON.stringify(users));
      setIsLoading(false);
      navigate('/login', { state: { message: 'Account created successfully!' } });
    }, 800);
  };

  return (
    <div style={styles.container}>
      {/* Left Side: Immersive Hero */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        style={styles.heroSide}
      >
        <div style={styles.overlay} />
        <div style={styles.heroContent}>
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <h1 style={styles.heroTitle}>Taste the <br />Excellence.</h1>
            <p style={styles.heroSubtitle}>
              Join over 50,000 foodies enjoying premium deliveries daily.
            </p>
          </motion.div>
        </div>
      </motion.div>

      {/* Right Side: Form Section */}
      <div style={styles.formSide}>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={styles.formWrapper}
        >
          <div style={styles.header}>
            <h2 style={styles.title}>Create Account</h2>
            <p style={styles.subtitle}>Fill in your details to start your journey</p>
          </div>

          <form onSubmit={handleSignup}>
            <AnimatePresence>
              {error && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  style={styles.errorBadge}
                >
                  <AlertCircle size={16} />
                  <span>{error}</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* FULL NAME FIELD */}
            <div style={styles.inputGroup}>
              <label style={styles.label}>FULL NAME</label>
              <div style={styles.inputWrapper}>
                <User size={18} style={styles.icon} />
                <input
                  type="text"
                  required
                  placeholder="John Doe"
                  style={styles.input}
                  value={fullName}
                  onChange={e => setFullName(e.target.value)}
                />
              </div>
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>EMAIL ADDRESS</label>
              <div style={styles.inputWrapper}>
                <Mail size={18} style={styles.icon} />
                <input
                  type="email"
                  required
                  placeholder="name@company.com"
                  style={styles.input}
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>PASSWORD</label>
              <div style={styles.inputWrapper}>
                <Lock size={18} style={styles.icon} />
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  style={styles.input}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={isLoading}
              style={{
                ...styles.button,
                opacity: isLoading ? 0.7 : 1,
                transform: isLoading ? 'scale(0.98)' : 'scale(1)'
              }}
            >
              {isLoading ? 'Creating Account...' : 'Sign Up'}
              {!isLoading && <ArrowRight size={18} style={{ marginLeft: '8px' }} />}
            </button>
          </form>

          <p style={styles.footerText}>
            Already a member? <Link to="/login" style={styles.link}>Sign In</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

// ... (styles remain the same as your previous high-quality version)

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    display: 'flex',
    height: '100vh',
    backgroundColor: '#F8F9FA',
    fontFamily: "'Inter', -apple-system, sans-serif",
  },
  heroSide: {
    flex: '1.2',
    position: 'relative',
    backgroundImage: 'url("https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=1200")',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'white',
    padding: '60px',
  },
  overlay: {
    position: 'absolute',
    top: 0, left: 0, right: 0, bottom: 0,
    background: 'linear-gradient(135deg, rgba(191, 15, 51, 0.9) 0%, rgba(50, 0, 0, 0.8) 100%)',
  },
  heroContent: { position: 'relative', zIndex: 1, maxWidth: '480px' },
  heroTitle: { fontSize: '4rem', fontWeight: 800, lineHeight: 1.1, marginBottom: '24px', letterSpacing: '-0.02em' },
  heroSubtitle: { fontSize: '1.25rem', lineHeight: '1.6', color: 'rgba(255,255,255,0.8)' },
  formSide: { flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px' },
  formWrapper: { width: '100%', maxWidth: '420px', padding: '20px' },
  header: { marginBottom: '32px' },
  title: { fontSize: '2.25rem', fontWeight: 700, color: '#1A1A1A', marginBottom: '8px' },
  subtitle: { color: '#666', fontSize: '1rem' },
  errorBadge: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: '#FFF5F5',
    color: '#E53E3E',
    padding: '12px',
    borderRadius: '8px',
    marginBottom: '20px',
    fontSize: '0.875rem',
    border: '1px solid #FED7D7',
  },
  inputGroup: { marginBottom: '24px' },
  label: { display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#4A5568', marginBottom: '8px', letterSpacing: '0.05em' },
  inputWrapper: {
    display: 'flex',
    alignItems: 'center',
    border: '2px solid #E2E8F0',
    borderRadius: '12px',
    padding: '14px 16px',
    transition: 'all 0.2s ease',
    backgroundColor: 'white',
  },
  icon: { marginRight: '12px', color: '#A0AEC0' },
  input: { border: 'none', outline: 'none', width: '100%', fontSize: '1rem', color: '#1A202C' },
  button: {
    width: '100%',
    padding: '16px',
    backgroundColor: '#bf0f33',
    color: 'white',
    border: 'none',
    borderRadius: '12px',
    fontSize: '1rem',
    fontWeight: 600,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.3s ease',
    boxShadow: '0 10px 15px -3px rgba(191, 15, 51, 0.3)',
  },
  footerText: { textAlign: 'center', marginTop: '32px', color: '#718096', fontSize: '0.95rem' },
  link: { color: '#bf0f33', textDecoration: 'none', fontWeight: 700 },
};

export default Signup;