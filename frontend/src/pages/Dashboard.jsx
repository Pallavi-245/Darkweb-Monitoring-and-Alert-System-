import { useState, useEffect } from 'react';
import axios from 'axios';
import { ShieldCheck, ShieldAlert, Activity, Database, Download } from 'lucide-react';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

ChartJS.register(ArcElement, Tooltip, Legend);

function Dashboard() {
  const [stats, setStats] = useState(null);
  const [alerts, setAlerts] = useState([]);
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsRes, alertsRes] = await Promise.all([
          axios.get('http://localhost:5000/api/stats'),
          axios.get('http://localhost:5000/api/alerts')
        ]);
        setStats(statsRes.data);
        setAlerts(alertsRes.data.slice(0, 5)); // Top 5 recent alerts
      } catch (error) {
        console.error("Error fetching dashboard data", error);
      }
    };
    
    fetchData();
    const interval = setInterval(fetchData, 5000); // Live refresh
    return () => clearInterval(interval);
  }, []);

  const exportPDF = () => {
    try {
      const doc = new jsPDF();
      doc.setFont("helvetica", "bold");
      doc.text("DarkShield Security Report", 14, 20);
      
      doc.setFontSize(10);
      doc.setFont("helvetica", "normal");
      doc.text(`Generated on: ${new Date().toLocaleString()}`, 14, 28);
      doc.text(`Report for: ${user.username || 'Admin'}`, 14, 34);

      const tableColumn = ["Query", "Target URL", "Risk Level", "Source", "Time"];
      const tableRows = [];

      alerts.forEach(alert => {
        const alertData = [
          alert.query || 'N/A',
          alert.url,
          alert.risk,
          alert.source,
          new Date(alert.timestamp).toLocaleTimeString()
        ];
        tableRows.push(alertData);
      });

      autoTable(doc, { 
        head: [tableColumn],
        body: tableRows,
        startY: 40,
        theme: 'grid',
        styles: { font: 'helvetica', fontSize: 9, cellPadding: 3 },
        headStyles: { fillColor: [0, 204, 255], textColor: 255, fontStyle: 'bold' },
        alternateRowStyles: { fillColor: [245, 245, 245] }
      });
      doc.save(`DarkShield_Report_${new Date().getTime()}.pdf`);
    } catch (err) {
      console.error("Failed to generate PDF", err);
      alert("Failed to generate PDF. Check console for details.");
    }
  };

  if (!stats) return <div className="container mono">Loading telemetry...</div>;

  const chartData = {
    labels: ['Safe', 'Low Risk', 'Medium Risk', 'High Risk', 'Critical Risk'],
    datasets: [{
      data: [
        stats.safeSearches,
        stats.riskDistribution.LOW,
        stats.riskDistribution.MEDIUM,
        stats.riskDistribution.HIGH,
        stats.riskDistribution.CRITICAL
      ],
      backgroundColor: [
        '#00ff66', '#00ccff', '#ffcc00', '#ff3333', '#ff0055'
      ],
      borderColor: '#121216',
      borderWidth: 2,
    }]
  };

  const chartOptions = {
    plugins: {
      legend: { position: 'bottom', labels: { color: '#f0f0f5', font: { family: 'Space Grotesk' } } }
    },
    cutout: '75%',
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 className="mono mb-4" style={{ margin: 0 }}>Dashboard Overview</h1>
        <button onClick={exportPDF} className="btn">
          <Download size={18} /> Export PDF Report
        </button>
      </div>
      
      <div className="stats-grid">
        <div className="card">
          <div className="text-secondary mono flex" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Activity size={16} /> Total Threats in DB
          </div>
          <div className="stat-value">{stats.totalThreats.toLocaleString()}</div>
        </div>
        
        <div className="card" style={{ borderBottom: '4px solid var(--critical)' }}>
          <div className="text-secondary mono flex" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <ShieldAlert size={16} color="var(--critical)" /> Blocked Searches (Alerts)
          </div>
          <div className="stat-value" style={{ color: 'var(--critical)' }}>{stats.totalAlerts.toLocaleString()}</div>
        </div>
        
        <div className="card" style={{ borderBottom: '4px solid var(--safe)' }}>
          <div className="text-secondary mono flex" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <ShieldCheck size={16} color="var(--safe)" /> Total Searches Performed
          </div>
          <div className="stat-value" style={{ color: 'var(--safe)' }}>{stats.totalSearches.toLocaleString()}</div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
        <div className="card" style={{ flex: '1', minWidth: '300px' }}>
          <h3 className="mono" style={{ marginBottom: '1.5rem', color: 'var(--text-secondary)' }}>Risk Distribution</h3>
          <div style={{ height: '300px', display: 'flex', justifyContent: 'center' }}>
            <Doughnut data={chartData} options={chartOptions} />
          </div>
        </div>

        <div className="card" style={{ flex: '2', minWidth: '400px' }}>
          <h3 className="mono" style={{ marginBottom: '1.5rem', color: 'var(--text-secondary)' }}>Recent Blocked Alerts</h3>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Query</th>
                  <th>Target URL</th>
                  <th>Risk Level</th>
                  <th>Source</th>
                  <th>Time</th>
                </tr>
              </thead>
              <tbody>
                {alerts.length === 0 ? (
                  <tr><td colSpan="5" className="text-secondary text-center">No alerts logged yet.</td></tr>
                ) : (
                  alerts.map(alert => (
                    <tr key={alert._id}>
                      <td className="text-secondary mono">"{alert.query || 'N/A'}"</td>
                      <td className="text-primary mono" style={{ fontSize: '0.9rem' }}>{alert.url}</td>
                      <td>
                        <span className={`badge ${alert.risk.toLowerCase()}`}>
                          {alert.risk}
                        </span>
                      </td>
                      <td className="text-secondary">{alert.source}</td>
                      <td className="text-secondary mono" style={{ fontSize: '0.85rem' }}>
                        {new Date(alert.timestamp).toLocaleTimeString()}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
