import { useState, useEffect } from 'react';
import axios from 'axios';
import { Database, Filter } from 'lucide-react';

function ThreatFeed() {
  const [threats, setThreats] = useState([]);
  const [filter, setFilter] = useState('ALL'); // ALL, TOR, OPEN_WEB

  useEffect(() => {
    const fetchFeed = async () => {
      try {
        let url = 'http://localhost:5000/api/threat-feed';
        if (filter !== 'ALL') {
          url += `?sourceType=${filter}`;
        }
        const res = await axios.get(url);
        setThreats(res.data);
      } catch (error) {
        console.error("Error fetching threat feed", error);
      }
    };
    
    fetchFeed();
    const interval = setInterval(fetchFeed, 10000); // Poll every 10s
    return () => clearInterval(interval);
  }, [filter]);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 className="mono" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Database size={28} color="var(--accent-cyan)" /> 
          Threat Intelligence Feed
        </h1>
        
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <Filter size={18} color="var(--text-secondary)" />
          <select 
            value={filter} 
            onChange={(e) => setFilter(e.target.value)}
            style={{ 
              background: 'var(--bg-tertiary)', 
              color: 'var(--text-primary)', 
              border: '1px solid var(--border-color)', 
              padding: '0.5rem 1rem', 
              borderRadius: '4px',
              fontFamily: 'Space Grotesk' 
            }}
          >
            <option value="ALL">All Sources</option>
            <option value="TOR">TOR Dark Web Only</option>
            <option value="OPEN_WEB">Open Web Only</option>
          </select>
        </div>
      </div>

      <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
        <div className="table-container" style={{ border: 'none', borderRadius: '0' }}>
          <table>
            <thead>
              <tr>
                <th>Domain / URL</th>
                <th>Risk Vector</th>
                <th>Source Type</th>
                <th>Threat Type</th>
                <th>Intelligence Source</th>
                <th>Detection Date</th>
              </tr>
            </thead>
            <tbody>
              {threats.map((threat) => (
                <tr key={threat._id}>
                  <td className="text-primary mono" style={{ fontWeight: 600 }}>{threat.url}</td>
                  <td>
                    <span className={`badge ${threat.risk.toLowerCase()}`}>
                      {threat.risk}
                    </span>
                  </td>
                  <td>
                    <span className={`badge ${threat.sourceType === 'TOR' ? 'tor' : 'open-web'}`}>
                      {threat.sourceType.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="text-secondary" style={{ textTransform: 'capitalize' }}>
                    {threat.type.replace('_', ' ')}
                  </td>
                  <td className="text-secondary mono" style={{ fontSize: '0.85rem' }}>
                    {threat.source}
                  </td>
                  <td className="text-secondary mono" style={{ fontSize: '0.85rem' }}>
                    {threat.date}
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

export default ThreatFeed;
