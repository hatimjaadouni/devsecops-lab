const http = require('http');
const config = require('./config');

http.createServer((req, res) => {
  res.end('Hello DevSecOps');
}).listen(3000);

console.log('Serveur démarré, clé chargée : ' + (config.awsAccessKeyId ? 'oui' : 'non'));
