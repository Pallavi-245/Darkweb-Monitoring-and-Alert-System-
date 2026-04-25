import { useState } from 'react';
import { Settings, UserPlus, Monitor } from 'lucide-react';

function Monitoring() {
  const [email, setEmail] = useState('');
  const [users, setUsers] = useState([
    { id: 1, email: 'admin@company.com', status: 'Active' },
    { id: 2, email: 'employee@company.com', status: 'Active' }
  ]);

  const handleAddUser = (e) => {
    e.preventDefault();
    if (email && !users.find(u => u.email === email)) {
      setUsers([...users, { id: Date.now(), email, status: 'Active' }]);
      setEmail('');
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h1 className="mono" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
        <Settings size={28} color="var(--accent-cyan)" /> Extension Configuration
      </h1>

      <div className="card" style={{ marginBottom: '2rem' }}>
        <h3 className="mono" style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Monitor size={18} /> Browser Extension Settings
        </h3>
        <p className="text-secondary mb-4">
          The DarkShield Chrome Extension requires the backend API to be running on <code>http://localhost:5000</code>. 
          When installed, it automatically intercepts tab navigations and blocks URLs that appear in the Dark Web Threat Feed.
        </p>
        <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
          <div className="badge safe">Extension API Link: Connected</div>
          <div className="badge tor">Tor Feed Sync: Active</div>
        </div>
      </div>

      <div className="card" style={{ marginBottom: '2rem', borderLeft: '4px solid var(--accent-cyan)' }}>
        <h3 className="mono" style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Monitor size={18} /> Manual URL Scanner
        </h3>
        
        <form 
          className="input-group"
          onSubmit={async (e) => {
            e.preventDefault();
            const form = e.target;
            const url = form.elements.scanUrl.value;
            try {
              const res = await fetch('http://localhost:5000/api/check-url', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ url, user: 'admin@company.com' })
              });
              const data = await res.json();
              
              const resultDiv = document.getElementById('manual-scan-result');
              if (data.status === 'BLOCKED') {
                resultDiv.innerHTML = `
                  <div style="background: rgba(255, 0, 85, 0.1); border: 1px solid #ff0055; padding: 1rem; border-radius: 4px; color: #ff0055;">
                    <strong style="font-size: 1.1rem;">⚠️ BLOCKED: MALICIOUS URL</strong><br/>
                    <span style="font-family: monospace;">Risk Level: ${data.risk} | Source: ${data.source}</span>
                  </div>
                `;
              } else {
                resultDiv.innerHTML = `
                  <div style="background: rgba(0, 255, 102, 0.1); border: 1px solid #00ff66; padding: 1rem; border-radius: 4px; color: #00ff66;">
                    <strong style="font-size: 1.1rem;">✅ SAFE: URL VERIFIED</strong><br/>
                    <span style="font-family: monospace;">Risk Level: ${data.risk} | Safe to browse.</span>
                  </div>
                `;
              }
            } catch (err) {
              console.error(err);
            }
          }}
        >
          <input 
            type="text" 
            name="scanUrl"
            placeholder="Enter URL to scan manually (e.g. phishing-bank-login.xyz)" 
            required
            style={{ fontFamily: 'monospace' }}
          />
          <button type="submit" className="btn">Run Scan</button>
        </form>

        <div id="manual-scan-result" style={{ marginTop: '1rem' }}></div>
      </div>

      <div className="card">
        <h3 className="mono" style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <UserPlus size={18} /> Monitored Users
        </h3>
        
        <form onSubmit={handleAddUser} className="input-group">
          <input 
            type="email" 
            placeholder="Add employee email to monitor..." 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button type="submit" className="btn">Enroll User</button>
        </form>

        <div className="table-container" style={{ marginTop: '2rem' }}>
          <table>
            <thead>
              <tr>
                <th>User Identity</th>
                <th>Monitoring Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user.id}>
                  <td className="text-primary mono">{user.email}</td>
                  <td><span className="badge safe">{user.status}</span></td>
                  <td>
                    <button 
                      className="btn danger" 
                      style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}
                      onClick={() => setUsers(users.filter(u => u.id !== user.id))}
                    >
                      Revoke
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Monitoring;
