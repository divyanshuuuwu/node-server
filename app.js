const http = require('http');

const server = http.createServer((req, res) => {
    console.log(req.url, req.method, req.headers)
    res.setHeader('Content-Type', 'text/html');
    res.write('<html>')
    res.write('<head><title>divis page</title></head>')
    res.write('<body><h1>hey wsg</h1></body>')
    res.end
});

const PORT = 3000;
server.listen(PORT,() => {
    console.log(`server running on address http://localhost:${PORT}`);
})