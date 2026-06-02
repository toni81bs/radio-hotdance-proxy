const http = require('http');

export default function handler(req, res) {
  // Линкът към Радио Vega
  const streamUrl = "http://listen.hotget.net:800/;";

  // Задаваме заглавните части за стрийминг и заобикаляне на CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Content-Type', 'audio/mpeg');
  res.setHeader('Connection', 'keep-alive');
  res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');

  // Имитираме браузър
  const options = {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
    }
  };

  // Правим заявката и я препращаме в реално време
  http.get(streamUrl, options, (streamRes) => {
    streamRes.pipe(res);
  }).on('error', (e) => {
    res.status(500).send("Грешка при връзка с радиото.");
  });
}