chrome.runtime.sendMessage({ type: 'CHECK_URL', url: window.location.hostname }, (response) => {
  if (response && response.isMalicious) {
    const overlay = document.createElement('div');
    overlay.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      background-color: #ff0055;
      color: white;
      z-index: 2147483647;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      font-family: 'Courier New', Courier, monospace;
      text-align: center;
      padding: 2rem;
    `;
    overlay.innerHTML = `
      <h1 style="font-size: 4rem; margin-bottom: 1rem; font-weight: bold; text-shadow: 0 0 20px rgba(255,255,255,0.5);">🚨 BLOCKED BY DARKSHIELD 🚨</h1>
      <p style="font-size: 1.5rem; max-width: 800px;">The website <strong>${window.location.hostname}</strong> has been flagged as a CRITICAL threat in our dark web intelligence feed.</p>
      <div style="background: rgba(0,0,0,0.3); padding: 1.5rem; border-radius: 8px; margin-top: 2rem; display: inline-block;">
        <p style="font-size: 1.2rem; margin: 0;"><strong>Risk Level:</strong> ${response.threat.risk}</p>
        <p style="font-size: 1.2rem; margin: 0.5rem 0 0 0;"><strong>Source:</strong> ${response.threat.source || 'Unknown'}</p>
      </div>
      <button id="darkshield-goback" style="margin-top: 3rem; padding: 1rem 2rem; font-size: 1.2rem; background: white; color: #ff0055; border: none; border-radius: 8px; cursor: pointer; font-weight: bold; box-shadow: 0 4px 15px rgba(0,0,0,0.3);">Go Back to Safety</button>
    `;
    
    // Attempt to stop page load
    window.stop();
    
    // Clear the body and append our overlay
    document.documentElement.innerHTML = '';
    document.documentElement.appendChild(overlay);
    
    document.getElementById('darkshield-goback').addEventListener('click', () => {
      window.history.back();
    });
  }
});
