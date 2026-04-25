// Service Worker for Dark Web Monitor

let lastThreatId = null;

// Transparent 1x1 pixel for notification icon requirement
const DUMMY_ICON = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=';

const checkNewThreats = async () => {
  try {
    const res = await fetch('http://localhost:5000/api/threat-feed');
    if (!res.ok) throw new Error('Network response was not ok');
    const data = await res.json();
    
    if (data && Array.isArray(data) && data.length > 0) {
      const latest = data[data.length - 1]; 
      
      if (latest && latest.risk === 'CRITICAL' && latest._id !== lastThreatId) {
        lastThreatId = latest._id;
        chrome.notifications.create({
          type: 'basic',
          iconUrl: DUMMY_ICON,
          title: 'DarkShield Security Alert',
          message: `CRITICAL Threat Detected: ${latest.url || 'Unknown URL'} (${latest.source || 'Unknown Source'})`,
          priority: 2
        });
      }
    }
  } catch (e) {
    console.error("DarkShield Background: Failed to fetch threat feed", e);
  }
};

// Manifest V3 Service Workers sleep, so we use chrome.alarms instead of setInterval
chrome.alarms.create('threatPollAlarm', { periodInMinutes: 1 });

chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === 'threatPollAlarm') {
    checkNewThreats();
  }
});

// Run once on startup
checkNewThreats();

// Listen for content script URL checks
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.type === 'CHECK_URL' && request.url) {
    fetch('http://localhost:5000/api/threat-feed')
      .then(res => {
        if (!res.ok) throw new Error('API failed');
        return res.json();
      })
      .then(data => {
        if (!Array.isArray(data)) return sendResponse({ isMalicious: false });
        
        const cleanRequestUrl = request.url.replace(/^www\./, '').toLowerCase();
        
        const threat = data.find(t => {
            if (!t.url) return false;
            const cleanThreatUrl = t.url.replace(/^www\./, '').toLowerCase();
            return cleanRequestUrl.includes(cleanThreatUrl) || cleanThreatUrl.includes(cleanRequestUrl);
        });
        
        if (threat) {
          sendResponse({ isMalicious: true, threat });
        } else {
          sendResponse({ isMalicious: false });
        }
      })
      .catch((e) => {
        console.error("Content script check failed:", e);
        sendResponse({ isMalicious: false });
      });
      
    return true; // Keep message channel open for async response
  }
});
