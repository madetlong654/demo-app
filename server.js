var http = require('http');
var VERSION = 'v2';
http.createServer(function (req, res) {
  if (req.url === '/health') { res.end('ok'); return; }
  res.end('Hello from demo-app ' + VERSION + '\n');
}).listen(3000, '0.0.0.0', function () { console.log('listening on 3000'); });
