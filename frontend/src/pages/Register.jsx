import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Lock, User } from 'lucide-react';

function Register() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await axios.post('http://localhost:5000/api/auth/register', { username, password });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data));
      navigate('/'); // Redirect to dashboard
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
      <div className="card" style={{ maxWidth: '400px', width: '100%' }}>
        <h2 className="mono text-center mb-4" style={{ marginBottom: '2rem', textAlign: 'center' }}>Deploy Node</h2>
        
        {error && (
          <div style={{ backgroundColor: 'var(--critical-bg)', color: 'var(--critical)', padding: '0.75rem', borderRadius: '4px', marginBottom: '1.5rem', textAlign: 'center' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleRegister}>
          <div className="input-group">
            <User style={{ position: 'absolute', margin: '1rem 1.2rem', color: 'var(--text-secondary)' }} size={20} />
            <input 
              type="text" 
              placeholder="Choose Username" 
              value={username} 
              onChange={(e) => setUsername(e.target.value)}
              style={{ paddingLeft: '3.5rem', width: '100%' }}
              required 
            />
          </div>
          
          <div className="input-group">
            <Lock style={{ position: 'absolute', margin: '1rem 1.2rem', color: 'var(--text-secondary)' }} size={20} />
            <input 
              type="password" 
              placeholder="Create Password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)}
              style={{ paddingLeft: '3.5rem', width: '100%' }}
              required 
            />
          </div>

          <button type="submit" className="btn" style={{ width: '100%', justifyContent: 'center', marginTop: '1rem' }} disabled={loading}>
            {loading ? 'Deploying...' : 'Register'}
          </button>
        </form>

        <p style={{ marginTop: '2rem', textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Already deployed? <span style={{ color: 'var(--accent-cyan)', cursor: 'pointer' }} onClick={() => navigate('/login')}>Access Node</span>
        </p>
      </div>
    </div>
  );
}

export default Register;
