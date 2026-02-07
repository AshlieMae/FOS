import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion} from 'framer-motion';
import { 
  Search, MapPin, LogOut, Filter, Star, Clock, 
  ShoppingBag, Flame, Coffee, Pizza, Utensils, Heart, ChevronRight, Plus, ShoppingCart
} from 'lucide-react';

const Home: React.FC = () => {
  const [user, setUser] = useState<any>(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const [cartCount, setCartCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const loggedInUser = localStorage.getItem('currentUser');
    if (!loggedInUser) {
      navigate('/login');
    } else {
      setUser(JSON.parse(loggedInUser));
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    navigate('/login');
  };

  const addToCart = () => {
    setCartCount(prev => prev + 1);
  };

  const categories = [
    { name: 'All', icon: <Utensils size={18} /> },
    { name: 'Pizza', icon: <Pizza size={18} /> },
    { name: 'Asian', icon: <Flame size={18} /> },
    { name: 'Coffee', icon: <Coffee size={18} /> },
    { name: 'Burgers', icon: <ShoppingBag size={18} /> },
  ];

  const restaurants = [
    { id: 1, name: "La Maison Bleue", rating: 4.8, time: "20-30 min", img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=600", category: "French", price: "$$$" },
    { id: 2, name: "Sushi Zen", rating: 4.9, time: "30-45 min", img: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&q=80&w=600", category: "Japanese", price: "$$$" },
    { id: 3, name: "The Grill House", rating: 4.5, time: "15-25 min", img: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=600", category: "Steakhouse", price: "$$" },
    { id: 4, name: "Pasta e Basta", rating: 4.7, time: "25-35 min", img: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&q=80&w=600", category: "Italian", price: "$$" },
  ];

  if (!user) return null;

  return (
    <div style={styles.dashboardContainer}>
      {/* Sidebar Navigation */}
      <nav style={styles.sidebar}>
        <div>
          <div style={styles.logoSection}>
            <div style={styles.logoIcon}>F</div>
            <span style={styles.logoText}>
                Food <span style={{color: '#bf0f33'}}>Odering</span>
            </span>
          </div>
          
          <div style={styles.navLinks}>
            <div style={{...styles.navItem, ...styles.navActive}}><ShoppingBag size={20}/> Explore</div>
            <div style={styles.navItem}><Heart size={20}/> Favorites</div>
            <div style={styles.navItem}><Clock size={20}/> Orders</div>
            <div style={styles.navItem} onClick={() => navigate('/cart')}>
                <ShoppingCart size={20}/> Cart 
                {cartCount > 0 && <span style={styles.cartBadge}>{cartCount}</span>}
            </div>
          </div>
        </div>

        <button onClick={handleLogout} style={styles.logoutBtn}>
          <LogOut size={18} /> Logout
        </button>
      </nav>

      {/* Main Content Area */}
      <main style={styles.mainContent}>
        {/* Header */}
        <header style={styles.header}>
          <div>
            <h2 style={styles.welcomeText}>Hello, {user.fullName || user.email.split('@')[0]}! 👋</h2>
            <p style={styles.subText}>Find the best meals in your area.</p>
          </div>
          
          <div style={styles.headerRight}>
            <div style={styles.searchWrapper}>
              <Search size={20} style={styles.searchIcon} />
              <input 
                type="text" 
                placeholder="Search food or restaurants..." 
                style={styles.searchInput}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div style={styles.locationBadge}>
              <MapPin size={16} color="#bf0f33" />
              <span>Cebu City, PH</span>
            </div>
          </div>
        </header>

        {/* Categories */}
        <div style={styles.categoryScroller}>
          {categories.map((cat) => (
            <motion.div 
              whileTap={{ scale: 0.95 }}
              key={cat.name}
              onClick={() => setActiveCategory(cat.name)}
              style={{
                ...styles.categoryCard,
                backgroundColor: activeCategory === cat.name ? '#bf0f33' : '#fff',
                color: activeCategory === cat.name ? '#fff' : '#1A1A1A',
                borderColor: activeCategory === cat.name ? '#bf0f33' : '#E2E8F0'
              }}
            >
              {cat.icon}
              <span>{cat.name}</span>
            </motion.div>
          ))}
        </div>

        {/* Restaurant Grid */}
        <section style={styles.gridHeader}>
          <h3 style={styles.sectionTitle}>Available Restaurants</h3>
          <div style={{display: 'flex', gap: '10px'}}>
             <button style={styles.filterBtn}><Filter size={16} /> Filter</button>
             <button style={styles.textBtn}>See All <ChevronRight size={16}/></button>
          </div>
        </section>

        <div style={styles.restaurantGrid}>
          {restaurants
            .filter(res => res.name.toLowerCase().includes(searchQuery.toLowerCase()))
            .map((res, index) => (
            <motion.div 
              key={res.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -5 }}
              style={styles.card}
            >
              <div style={styles.imgWrapper}>
                <img src={res.img} alt={res.name} style={styles.cardImg} />
                <div style={styles.timeBadge}>{res.time}</div>
                <button style={styles.heartBtn}><Heart size={16} /></button>
              </div>
              <div style={styles.cardBody}>
                <div style={styles.cardHeader}>
                  <h4 style={styles.resName}>{res.name}</h4>
                  <div style={styles.rating}>
                    <Star size={14} fill="#FFD700" color="#FFD700"/> {res.rating}
                  </div>
                </div>
                <div style={styles.cardFooter}>
                  <p style={styles.resCategory}>{res.category} • {res.price}</p>
                  <motion.button 
                    whileTap={{ scale: 0.8 }}
                    onClick={addToCart}
                    style={styles.addBtn}
                  >
                    <Plus size={18} />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  dashboardContainer: { display: 'flex', height: '100vh', backgroundColor: '#F9FAFB', fontFamily: "'Inter', sans-serif" },
  sidebar: { 
    width: '280px', 
    backgroundColor: '#fff', 
    borderRight: '1px solid #F1F5F9', 
    display: 'flex', 
    flexDirection: 'column', 
    justifyContent: 'space-between',
    padding: '40px 24px' 
  },
  logoSection: { display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '40px' },
  logoIcon: { backgroundColor: '#bf0f33', color: '#fff', padding: '8px 14px', borderRadius: '12px', fontWeight: 900 },
  logoText: { fontSize: '1.1rem', fontWeight: 800, color: '#0F172A', whiteSpace: 'nowrap' },
  navLinks: { display: 'flex', flexDirection: 'column', gap: '8px' },
  navItem: { display: 'flex', alignItems: 'center', gap: '12px', padding: '14px 18px', color: '#64748B', fontWeight: 600, cursor: 'pointer', borderRadius: '14px', position: 'relative' },
  navActive: { backgroundColor: '#FFF1F2', color: '#bf0f33' },
  cartBadge: { position: 'absolute', right: '15px', backgroundColor: '#bf0f33', color: '#fff', fontSize: '0.7rem', padding: '2px 7px', borderRadius: '10px' },
  logoutBtn: { display: 'flex', alignItems: 'center', gap: '10px', color: '#94A3B8', fontWeight: 600, border: 'none', backgroundColor: 'transparent', cursor: 'pointer' },
  mainContent: { flex: 1, padding: '40px', overflowY: 'auto' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '40px' },
  welcomeText: { fontSize: '1.8rem', fontWeight: 800, color: '#0F172A', margin: 0 },
  subText: { color: '#64748B', margin: '4px 0 0 0' },
  headerRight: { display: 'flex', gap: '15px', alignItems: 'center' },
  searchWrapper: { display: 'flex', alignItems: 'center', backgroundColor: '#fff', border: '1px solid #E2E8F0', padding: '10px 16px', borderRadius: '14px', width: '300px' },
  searchInput: { border: 'none', outline: 'none', fontSize: '0.9rem', width: '100%', marginLeft: '8px' },
  searchIcon: { color: '#94A3B8' },
  locationBadge: { display: 'flex', alignItems: 'center', gap: '6px', backgroundColor: '#fff', padding: '10px 16px', borderRadius: '14px', border: '1px solid #E2E8F0', fontSize: '0.85rem', fontWeight: 600 },
  categoryScroller: { display: 'flex', gap: '12px', marginBottom: '40px' },
  categoryCard: { display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px', borderRadius: '14px', cursor: 'pointer', fontWeight: 600, border: '1px solid', transition: '0.2s' },
  gridHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' },
  sectionTitle: { fontSize: '1.4rem', fontWeight: 800, color: '#0F172A' },
  textBtn: { border: 'none', background: 'none', color: '#bf0f33', fontWeight: 700, cursor: 'pointer' },
  filterBtn: { display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '10px', border: '1px solid #E2E8F0', backgroundColor: '#fff', cursor: 'pointer', fontWeight: 600 },
  restaurantGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '25px' },
  card: { backgroundColor: '#fff', borderRadius: '20px', overflow: 'hidden', border: '1px solid #F1F5F9', cursor: 'pointer' },
  imgWrapper: { position: 'relative' },
  cardImg: { width: '100%', height: '180px', objectFit: 'cover' },
  timeBadge: { position: 'absolute', bottom: '12px', left: '12px', backgroundColor: 'rgba(255,255,255,0.95)', padding: '5px 10px', borderRadius: '8px', fontSize: '0.75rem', fontWeight: 700 },
  heartBtn: { position: 'absolute', top: '12px', right: '12px', backgroundColor: 'rgba(255,255,255,0.9)', border: 'none', width: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' },
  cardBody: { padding: '16px' },
  cardHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' },
  resName: { margin: 0, fontSize: '1.1rem', fontWeight: 700, color: '#0F172A' },
  rating: { display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.85rem', fontWeight: 700 },
  cardFooter: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  resCategory: { color: '#64748B', fontSize: '0.85rem', margin: 0 },
  addBtn: { width: '36px', height: '36px', borderRadius: '10px', border: 'none', backgroundColor: '#bf0f33', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }
};

export default Home;