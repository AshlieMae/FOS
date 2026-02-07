import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { UtensilsCrossed, ArrowRight, X, Code, Crown, ChevronRight } from 'lucide-react';


import AshlieImg from '../assets/Ashlie.jpeg'; 
import AndreiImg from '../assets/Andrei.jpg'; 
import JennybethImg from '../assets/Jennybeth.jpg'; 
import Sir_DarrelImg from '../assets/Sir_Darrel.jpg'; 
import Sir_MaxImg from '../assets/Sir_Max.jpg'; 


const teamMembers = [
  { 
    name: "Ashlie Mae Yecyec", role: "Developer", icon: <Code size={14} />, color: "#ec4899", image: AshlieImg },
  { name: "Jennybeth Gales", role: "Developer", icon: <Code size={14} />, color: "#ec4899", image: JennybethImg },
  { name: "Andrei Lou Marcon", role: "Developer", icon: <Code size={14} />, color: "#ec4899", image: AndreiImg },
  { name: "Darrel Cardaña", role: "Founder", icon: <Crown size={14} />, color: "#facc15", image: Sir_DarrelImg },
  { name: "Max Angelo Perin", role: "Founder", icon: <Crown size={14} />, color: "#facc15", image: Sir_MaxImg },
];

const Welcome: React.FC = () => {
  const navigate = useNavigate();
  const [isTeamModalOpen, setIsTeamModalOpen] = useState(false);

  return (
    <div style={styles.container}>
      {/* Background Section */}
      <div style={styles.bgWrapper}>
        <div style={styles.overlay} />
        <img 
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=1600" 
          alt="Gourmet Food" 
          style={styles.bgImage} 
        />
      </div>

      {/* Hero Content */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={styles.contentBox}>
        <div style={styles.brandGroup}>
          <div style={styles.logoBadge}><UtensilsCrossed size={32} color="#fff" /></div>
          <h1 style={styles.brandTitle}>Food Ordering <span style={{color: '#bf0f33'}}>System</span></h1>
        </div>
        
        <h2 style={styles.heroText}>Premium flavors, <br /> delivered to your <span style={styles.highlight}>doorstep.</span></h2>
        
        <div style={styles.buttonGroup}>
          <motion.button 
            whileHover={{ scale: 1.05 }} 
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate('/signup')} 
            style={styles.primaryBtn}
          >
            Get Started <ArrowRight size={20} />
          </motion.button>
          <button onClick={() => navigate('/login')} style={styles.loginLink}>
            I already have an account
          </button>
        </div>
      </motion.div>

      {/* Team Modal with Horizontal Scroll */}
      <AnimatePresence>
        {isTeamModalOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={styles.modalOverlay}>
            <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} style={styles.modalContent}>
              <div style={styles.modalHeader}>
                <div>
                  <h2 style={styles.modalTitle}>Meet Our Team</h2>
                  <p style={styles.modalSubtitle}>The minds behind the Food Ordering System v1.0</p>
                </div>
                <button onClick={() => setIsTeamModalOpen(false)} style={styles.closeIconBtn}><X /></button>
              </div>

              <div style={styles.scrollContainer} className="hide-scrollbar">
                {teamMembers.map((member, index) => (
                  <motion.div 
                    key={index} 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    style={styles.memberCard}
                  >
                    <div style={{...styles.avatarBox, borderColor: member.color}}>
                      <img src={member.image} alt={member.name} style={styles.avatarImage} />
                    </div>
                    <h4 style={styles.mName}>{member.name}</h4>
                    <div style={{
                      ...styles.mRoleTag, 
                      backgroundColor: `${member.color}15`, 
                      color: member.color, 
                      borderColor: member.color 
                    }}>
                      {member.icon} <span>{member.role}</span>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div style={styles.modalFooter}>
                <button onClick={() => setIsTeamModalOpen(false)} style={styles.modalCloseBtn}>Close View</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Footer Branding */}
      <div style={styles.footer}>
        <span style={styles.teamLink} onClick={() => setIsTeamModalOpen(true)}>
          Meet the Team <ChevronRight size={14} />
        </span>
        <p style={styles.versionLabel}>Version 1.0</p>
      </div>

      <style>{`
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
};

// Styles (consistent with your UI)
const styles: { [key: string]: React.CSSProperties } = {
  container: { height: '100vh', width: '100vw', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', backgroundColor: '#0c0c0c', fontFamily: "'Inter', sans-serif", position: 'relative' },
  bgWrapper: { position: 'absolute', inset: 0, zIndex: 1 },
  bgImage: { width: '100%', height: '100%', objectFit: 'cover', opacity: 0.4 },
  overlay: { position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent, #000)', zIndex: 2 },
  contentBox: { position: 'relative', zIndex: 10, textAlign: 'center' },
  brandGroup: { marginBottom: '30px' },
  logoBadge: { backgroundColor: '#bf0f33', width: '64px', height: '64px', borderRadius: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 15px' },
  brandTitle: { color: '#fff', fontSize: '2.5rem', fontWeight: 800, margin: 0 },
  heroText: { color: '#fff', fontSize: '3.2rem', fontWeight: 800, lineHeight: 1.1 },
  highlight: { color: '#bf0f33' },
  buttonGroup: { marginTop: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' },
  primaryBtn: { backgroundColor: '#fff', color: '#000', padding: '18px 50px', borderRadius: '14px', fontSize: '1.1rem', fontWeight: 700, border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '12px' },
  loginLink: { background: 'none', border: 'none', color: 'rgba(255,255,255,0.6)', cursor: 'pointer', fontSize: '0.95rem', textDecoration: 'underline' },
  modalOverlay: { position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.92)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 100, backdropFilter: 'blur(12px)' },
  modalContent: { backgroundColor: '#111', width: '90%', maxWidth: '950px', borderRadius: '32px', border: '1px solid #222', overflow: 'hidden' },
  modalHeader: { padding: '40px 40px 10px', display: 'flex', justifyContent: 'space-between' },
  modalTitle: { color: '#fff', fontSize: '1.8rem', margin: 0 },
  modalSubtitle: { color: '#666', fontSize: '0.9rem' },
  closeIconBtn: { background: 'none', border: 'none', color: '#555', cursor: 'pointer' },
 scrollContainer: { 
    display: 'flex', 
    gap: '30px',              // Increased gap between cards
    padding: '40px 40px 50px', // More padding for a breathable look
    overflowX: 'auto' 
  },
  memberCard: { 
    minWidth: '260px',        // Increased from 190px
    backgroundColor: '#181818', 
    padding: '40px 25px',     // Added more vertical padding
    borderRadius: '32px',     // Rounder corners
    border: '1px solid #222', 
    textAlign: 'center', 
    flexShrink: 0,
    boxShadow: '0 10px 30px rgba(0,0,0,0.5)' // Added depth
  },
  avatarBox: { 
    width: '140px',           // Increased from 85px
    height: '140px',          // Increased from 85px
    borderRadius: '50%', 
    border: '4px solid',      // Thicker border
    margin: '0 auto 20px', 
    overflow: 'hidden' 
  },
  avatarImage: { 
    width: '100%', 
    height: '100%', 
    objectFit: 'cover' 
  },
  mName: { 
    color: '#fff', 
    margin: '0 0 12px', 
    fontSize: '1.2rem',       // Increased font size
    fontWeight: 700 
  },
  mRoleTag: { 
    display: 'inline-flex', 
    alignItems: 'center', 
    gap: '8px', 
    fontSize: '0.75rem',      // Slightly larger text
    padding: '8px 16px',      // Larger tag
    borderRadius: '100px', 
    border: '1px solid', 
    textTransform: 'uppercase', 
    fontWeight: 700 
  },
  modalFooter: { padding: '0 40px 40px', textAlign: 'center' },
  modalCloseBtn: { backgroundColor: '#bf0f33', color: '#fff', border: 'none', padding: '12px 35px', borderRadius: '12px', cursor: 'pointer', fontWeight: 700 },
  footer: { position: 'absolute', bottom: '30px', textAlign: 'center', width: '100%', zIndex: 10 },
  teamLink: { color: '#fff', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '5px', opacity: 0.7, marginBottom: '10px' },
  versionLabel: { color: 'rgba(255,255,255,0.25)', fontSize: '0.7rem', letterSpacing: '1px', textTransform: 'uppercase' }
};

export default Welcome;