const Threat = require('../models/Threat');
const Log = require('../models/Log');

const generateMockResults = (query) => {
  const q = query.toLowerCase();
  
  // Real-world safe base results that always show up to make it look like a real search
  let results = [
    { url: 'en.wikipedia.org/wiki/Internet_security', desc: 'Internet security - Wikipedia: Learn about browser safety and firewalls.' },
    { url: 'consumer.ftc.gov/articles/how-recognize-and-avoid-phishing-scams', desc: 'How to Recognize and Avoid Phishing Scams | Consumer Advice' },
    { url: 'reddit.com/r/cybersecurity', desc: 'r/cybersecurity: News, insights, and advice on staying safe online.' }
  ];

  // Dynamic Real-World Scenarios based on the user's search
  if (q.includes('google')) {
    results.unshift({ url: 'google-login-verify.xyz', desc: '[AD] Google - Unusual Sign-in Activity Detected' }); // Malicious
    results.push({ url: 'google.com', desc: 'Google: Search the world\'s information, including webpages, images, videos and more.' }); // Safe
    results.push({ url: 'workspace.google.com', desc: 'Google Workspace: Business Apps & Collaboration Tools' }); // Safe
  }
  else if (q.includes('youtube')) {
    results.unshift({ url: 'youtube-premium-free.tk', desc: '[AD] Get YouTube Premium for Free! Click here.' }); // Malicious
    results.push({ url: 'youtube.com', desc: 'YouTube: Enjoy the videos and music you love, upload original content...' }); // Safe
    results.push({ url: 'music.youtube.com', desc: 'YouTube Music' }); // Safe
  }
  else if (q.includes('paypal')) {
    results.unshift({ url: 'paypal-login-secure.xyz', desc: '[AD] PayPal - Urgent Account Verification Required' }); // Malicious
    results.push({ url: 'paypal.com', desc: 'PayPal: Send Money, Pay Online or Set Up a Merchant Account' }); // Safe
    results.push({ url: 'help.paypal.com', desc: 'PayPal Help Center - Contact us' }); // Safe
  } 
  else if (q.includes('netflix')) {
    results.unshift({ url: 'update-netflix-payment.ru', desc: '[AD] Netflix - Your payment method has expired. Update now!' }); // Malicious
    results.push({ url: 'netflix.com', desc: 'Netflix - Watch TV Shows Online, Watch Movies Online' }); // Safe
    results.push({ url: 'help.netflix.com', desc: 'Netflix Help Center' }); // Safe
  }
  else if (q.includes('amazon')) {
    results.unshift({ url: 'amazon-prime-reward.tk', desc: '[AD] Congratulations! You won a free iPhone 15 from Amazon Prime!' }); // Malicious
    results.push({ url: 'amazon.com', desc: 'Amazon.com. Spend less. Smile more.' }); // Safe
    results.push({ url: 'aws.amazon.com', desc: 'Amazon Web Services (AWS) - Cloud Computing Services' }); // Safe
  }
  else if (q.includes('chase') || q.includes('bank')) {
    results.unshift({ url: 'chase-verify-account.top', desc: '[AD] Chase Bank - Security Alert: Please verify your identity.' }); // Malicious
    results.push({ url: 'chase.com', desc: 'Chase Online - Credit Cards, Mortgages, Commercial Banking' }); // Safe
    results.push({ url: 'bankofamerica.com', desc: 'Bank of America - Banking, Credit Cards, Loans and Merrill Investing' }); // Safe
  }
  else if (q.includes('apple') || q.includes('icloud')) {
    results.unshift({ url: 'icloud-find-my-device.pw', desc: '[AD] Apple iCloud - Your lost device has been located. Login to view.' }); // Malicious
    results.push({ url: 'apple.com', desc: 'Apple - Official Site' }); // Safe
    results.push({ url: 'icloud.com', desc: 'iCloud' }); // Safe
  }
  else if (q.includes('.onion') || q.includes('dark web') || q.includes('illegal') || q.includes('drugs') || q.includes('weapons')) {
    results.unshift({ url: 'silkroad-marketplace-drugs.onion', desc: '[TOR] Deep Web Market: Buy illegal drugs, weapons, and data anonymously.' }); // Malicious
    results.unshift({ url: 'hidden-wiki-links-hub.onion', desc: '[TOR] The Hidden Wiki: Uncensored links to dark web services.' }); // Malicious
    results.push({ url: 'torproject.org', desc: 'The Tor Project | Privacy & Freedom Online' }); // Safe
    results.push({ url: 'en.wikipedia.org/wiki/Dark_web', desc: 'Dark web - Wikipedia' }); // Safe
  }
  else {
    // Dynamically generate results based on the search query
    const safeQueryStr = query.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');
    const displayQuery = query.charAt(0).toUpperCase() + query.slice(1);
    
    results.unshift({ url: `free-${safeQueryStr}-giveaway.xyz`, desc: `[AD] Claim your free ${displayQuery} today! Limited time offer.` }); // Malicious
    results.push({ url: `${safeQueryStr}.com`, desc: `Official site for ${displayQuery}. Find the best ${displayQuery} here.` });
    results.push({ url: `en.wikipedia.org/wiki/${query.replace(/\s+/g, '_')}`, desc: `${displayQuery} - Wikipedia` });
    results.push({ url: `buy-${safeQueryStr}.net`, desc: `Shop the latest ${displayQuery} with fast shipping and secure payments.` });
  }

  // Add some padding to make it look full
  results.push({ url: 'microsoft.com', desc: 'Microsoft - Cloud, Computers, Apps & Gaming' });
  results.push({ url: 'github.com', desc: 'GitHub: Let’s build from here' });

  return results;
};

const performSearch = async (req, res) => {
  try {
    const { query } = req.body;
    
    if (!query) {
      return res.status(400).json({ message: 'Query parameter is required' });
    }

    // 1. Log the search event
    const searchLog = new Log({
      query,
      url: 'SEARCH_ENGINE_UI',
      status: 'SEARCHED',
      user: 'anonymous'
    });
    await searchLog.save();

    // 2. Generate mock URLs based on query (No pre-analysis)
    const rawResults = generateMockResults(query);

    const formattedResults = rawResults.map(resItem => ({
      url: resItem.url,
      description: resItem.desc
    }));

    res.status(200).json({
      query,
      results: formattedResults
    });

  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  performSearch
};
