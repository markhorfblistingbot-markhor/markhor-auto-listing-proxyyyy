module.exports = async (req, res) => {
  // CORS Headers
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  const GAS_URL = "https://script.google.com/macros/s/AKfycbz_1zadB5WtiQCqI5w7MuufNjZ8fFw3wqEmjQrvX575a6mSFye0sVJF-NChG43wU2nC/exec";

  try {
    const bodyToSend = typeof req.body === 'string' ? req.body : JSON.stringify(req.body);
    
    const response = await fetch(GAS_URL, {
      method: "POST",
      body: bodyToSend,
      headers: { 
        "Content-Type": "application/json"
      }
    });
    
    const data = await response.json();
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
