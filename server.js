const http = require("http");
const fs = require("fs");
const simple = require("./simple.json");
const complex = require("./complex.json");

const server = http.createServer((req, res) => {
  if (req.url === "/simple") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(simple));
  } else if (req.url === "/complex") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(complex));
  } else if (req.url === "/") {
    fs.readFile("./index.html", (err, data) => {
      if (err) {
        res.writeHead(500, { "Content-Type": "text/plain" });
        res.end("Error loading index.html");
        return;
      }
      res.writeHead(200, { "Content-Type": "text/html" });
      res.end(data);
    });
  } else {
    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "Not Found" }));
  }
});

const PORT = process.env.PORT ? Number(process.env.PORT) : 3000;

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log(`Simple JSON at  http://localhost:${PORT}/simple`);
  console.log(`Complex JSON at http://localhost:${PORT}/complex`);
});
