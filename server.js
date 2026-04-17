const http = require("http");

server = http.createServer((_req, res) => {
  res.write("Hello, this is my first Node.js server!");
  res.end();
});

server.listen(3000);
