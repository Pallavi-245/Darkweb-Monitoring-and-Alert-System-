import { useState, useEffect } from 'react';
import axios from 'axios';
import { AlertOctagon } from 'lucide-react';

function Alerts() {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    const fetchAlerts = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/alerts');
        setAlerts(res.data);
      } catch (error) {
        console.error("Error fetching alerts", error);
      }
    };
    
    fetchAlerts();
    const interval = setInterval(fetchAlerts, 5000); // Live refresh
    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <h1 className="mono" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem', color: 'var(--critical)' }}>
        <AlertOctagon size={28} /> Blocked Security Events
      </h1>

      <div className="card" style={{ padding: '0', overflow: 'hidden', borderLeft: '4px solid var(--critical)' }}>
        <div className="table-container" style={{ border: 'none', borderRadius: '0' }}>
          <table>
            <thead>
              <tr>
                <th>Target URL</th>
                <th>Assessed Risk</th>
                <th>Targeted User</th>
                <th>Trigger Source</th>
                <th>Timestamp</th>
              </tr>
            </thead>
            <tbody>
              {alerts.length === 0 ? (
                <tr><td colSpan="5" className="text-secondary text-center">No security alerts detected.</td></tr>
              ) : (
                alerts.map((alert) => (
                  <tr key={alert._id}>
                    <td className="text-primary mono" style={{ fontWeight: 600 }}>{alert.url}</td>
                    <td>
                      <span className={`badge ${alert.risk.toLowerCase()}`}>
                        {alert.risk}
                      </span>
                    </td>
                    <td className="text-secondary mono" style={{ fontSize: '0.9rem' }}>
                      {alert.user}
                    </td>
                    <td className="text-secondary mono" style={{ fontSize: '0.85rem' }}>
                      {alert.source}
                    </td>
                    <td className="text-secondary mono" style={{ fontSize: '0.85rem' }}>
                      {new Date(alert.timestamp).toLocaleString()}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Alerts;
