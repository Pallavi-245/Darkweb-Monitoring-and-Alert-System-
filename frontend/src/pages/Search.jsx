import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search as SearchIcon, Shield } from 'lucide-react';

function Search() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/results?q=${encodeURIComponent(query)}`);
    }
  };

  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center', 
      minHeight: '70vh',
      textAlign: 'center'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
        <Shield size={64} color="var(--accent-cyan)" />
        <h1 style={{ fontSize: '4rem', margin: 0, letterSpacing: '-1px' }}>DarkShield</h1>
      </div>
      
      <p style={{ color: 'var(--text-secondary)', marginBottom: '3rem', fontSize: '1.2rem', maxWidth: '600px' }}>
        Secure Search Engine powered by real-time Dark Web Threat Intelligence. 
        Browse the web without fear of phishing or malware.
      </p>

      <form 
        onSubmit={handleSearch} 
        style={{ 
          width: '100%', 
          maxWidth: '700px', 
          position: 'relative' 
        }}
      >
        <div style={{ position: 'absolute', left: '1.5rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }}>
          <SearchIcon size={24} />
        </div>
        <input 
          type="text" 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search the web securely or enter a URL..."
          style={{ 
            width: '100%', 
            padding: '1.5rem 1.5rem 1.5rem 4rem', 
            fontSize: '1.2rem',
            borderRadius: '50px',
            backgroundColor: 'var(--bg-tertiary)',
            border: '2px solid var(--border-color)',
            color: 'var(--text-primary)',
            outline: 'none',
            boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
            transition: 'all 0.3s ease'
          }}
          autoFocus
        />
        <button 
          type="submit" 
          className="btn" 
          style={{ 
            marginTop: '2rem', 
            padding: '1rem 3rem', 
            fontSize: '1.1rem',
            borderRadius: '50px'
          }}
        >
          Search Securely
        </button>
      </form>
    </div>
  );
}

export default Search;
