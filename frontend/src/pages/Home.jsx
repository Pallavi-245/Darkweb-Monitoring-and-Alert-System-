import { Link } from 'react-router-dom';
import { Shield } from 'lucide-react';

function Home() {
  return (
    <div style={{ textAlign: 'center', padding: '4rem 0' }}>
      <Shield size={80} color="var(--accent-cyan)" style={{ marginBottom: '2rem' }} />
      <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>DarkShield</h1>
      <h2 style={{ color: 'var(--text-secondary)', marginBottom: '3rem', fontWeight: 400 }}>
        Dark Web Threat Intelligence & URL Monitoring Platform
      </h2>
      
      <p style={{ maxWidth: '800px', margin: '0 auto 3rem auto', fontSize: '1.2rem', color: 'var(--text-secondary)' }}>
        Protect your enterprise from malicious domains, phishing attacks, and 
        compromised dark web infrastructure in real-time. DarkShield aggregates simulated 
        TOR intelligence feeds and instantly blocks unsafe web navigation via a dedicated browser extension.
      </p>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
        <Link to="/dashboard" className="btn" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
          View Command Center
        </Link>
        <Link to="/threat-feed" className="btn" style={{ background: 'transparent', padding: '1rem 2rem', fontSize: '1.1rem' }}>
          Explore Tor Intelligence
        </Link>
      </div>
    </div>
  );
}

export default Home;
