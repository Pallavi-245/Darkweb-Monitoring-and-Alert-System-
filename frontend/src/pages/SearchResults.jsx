import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ShieldCheck, ShieldAlert, AlertOctagon } from 'lucide-react';

function SearchResults() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q');
  const navigate = useNavigate();

  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  // Interstitial Modal State
  const [showModal, setShowModal] = useState(false);
  const [selectedResult, setSelectedResult] = useState(null);
  const [analyzing, setAnalyzing] = useState(null); // Track which URL is being analyzed

  useEffect(() => {
    const fetchResults = async () => {
      setLoading(true);
      try {
        const res = await axios.post('http://localhost:5000/api/search', { query });
        setResults(res.data.results);
      } catch (error) {
        console.error("Search error", error);
      } finally {
        setLoading(false);
      }
    };

    if (query) {
      fetchResults();
    }
  }, [query]);

  const handleResultClick = async (e, result) => {
    e.preventDefault();
    setAnalyzing(result.url);

    try {
      // 1. Analyze the URL live
      const res = await axios.post('http://localhost:5000/api/check-url', { 
        url: result.url, 
        user: 'admin@company.com', 
        query 
      });

      // Artificial delay so user sees the analysis happening
      setTimeout(() => {
        setAnalyzing(null);
        if (res.data.status === 'SAFE') {
          // Open normally
          window.open(`https://${result.url}`, '_blank');
        } else {
          // Show Alert Modal
          setSelectedResult({ ...result, ...res.data });
          setShowModal(true);
        }
      }, 1000);
      
    } catch (error) {
      console.error("Analysis error", error);
      setAnalyzing(null);
    }
  };

  const proceedAnyway = () => {
    setShowModal(false);
    window.open(`https://${selectedResult.url}`, '_blank');
  };

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', paddingTop: '2rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', marginBottom: '3rem' }}>
        <h2 className="mono" style={{ margin: 0 }}>Results for: <span style={{ color: 'var(--accent-cyan)' }}>"{query}"</span></h2>
        <button onClick={() => navigate('/')} className="btn" style={{ padding: '0.5rem 1rem' }}>New Search</button>
      </div>

      {loading ? (
        <div className="mono text-secondary">Fetching search results...</div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {results.map((result, idx) => (
            <div key={idx} className="card" style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              gap: '0.5rem',
              borderLeft: '4px solid var(--border-color)',
              position: 'relative',
              overflow: 'hidden'
            }}>
              {/* "Analyzing" Full Screen Overlay */}
              {analyzing === result.url && (
                <div style={{
                  position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
                  backgroundColor: 'rgba(10, 10, 12, 0.95)',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                  zIndex: 9999, backdropFilter: 'blur(10px)'
                }}>
                  <ShieldCheck className="spinner-icon" size={80} color="var(--accent-cyan)" style={{ marginBottom: '2rem' }} />
                  <h2 className="mono" style={{ color: 'var(--text-primary)', marginBottom: '1rem' }}>Connecting to {result.url}...</h2>
                  <p className="mono" style={{ color: 'var(--accent-cyan)', fontSize: '1.2rem' }}>
                    DarkShield Firewall: Analyzing threat intelligence feeds...
                  </p>
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <a 
                  href={`https://${result.url}`} 
                  onClick={(e) => handleResultClick(e, result)}
                  style={{ 
                    color: 'var(--text-primary)', 
                    fontSize: '1.4rem', 
                    fontWeight: 'bold', 
                    textDecoration: 'none' 
                  }}
                  className="hover-underline"
                >
                  {result.url}
                </a>
              </div>
              <p style={{ color: 'var(--text-secondary)' }}>{result.description}</p>
            </div>
          ))}
        </div>
      )}

      {/* Interstitial Alert Modal */}
      {showModal && selectedResult && (
        <div style={{
          position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
          backgroundColor: 'rgba(10, 10, 12, 0.95)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 9999, backdropFilter: 'blur(10px)'
        }}>
          <div style={{
            backgroundColor: '#121216',
            border: '2px solid var(--critical)',
            borderRadius: '8px',
            padding: '3rem',
            maxWidth: '600px',
            textAlign: 'center',
            boxShadow: '0 0 50px rgba(255, 0, 85, 0.3)'
          }}>
            <AlertOctagon size={80} color="var(--critical)" style={{ marginBottom: '1.5rem' }} />
            <h1 style={{ color: 'var(--critical)', marginBottom: '1rem' }}>WARNING: Unsafe Website Detected</h1>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', fontSize: '1.1rem' }}>
              DarkShield has blocked navigation to this search result because it has been flagged by our Threat Intelligence Engine.
            </p>
            
            <div style={{ 
              backgroundColor: 'var(--critical-bg)', 
              padding: '1.5rem', 
              borderRadius: '4px',
              marginBottom: '2rem',
              textAlign: 'left'
            }}>
              <div className="mono" style={{ marginBottom: '0.5rem' }}><strong>Target URL:</strong> {selectedResult.url}</div>
              <div className="mono" style={{ marginBottom: '0.5rem' }}><strong>Risk Level:</strong> <span style={{ color: 'var(--critical)' }}>{selectedResult.risk}</span></div>
              <div className="mono"><strong>Intel Source:</strong> {selectedResult.source}</div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
              <button className="btn danger" onClick={() => setShowModal(false)} style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
                Go Back to Safety
              </button>
              <button 
                onClick={proceedAnyway}
                style={{ 
                  background: 'transparent', border: '1px solid var(--text-secondary)', 
                  color: 'var(--text-secondary)', padding: '1rem 2rem', borderRadius: '4px', cursor: 'pointer' 
                }}
              >
                Proceed Anyway (Unsafe)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default SearchResults;
