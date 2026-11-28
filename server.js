const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();

app.set('trust proxy', true);

// Simple health check so you can confirm the proxy process is alive
app.get('/health', (req, res) => {
    res.send('Proxy is running');
});

app.use(
    '/',
    createProxyMiddleware({
        target: 'https://api242.onrender.com',
        changeOrigin: true,
        secure: true,
        logLevel: 'debug',
        onError: (err, req, res) => {
            console.error('Proxy error:', err.message);
            res.status(500).send('Proxy error: ' + err.message);
        },
        onProxyReq: (proxyReq, req, res) => {
            console.log(`[Proxy] ${req.method} ${req.url} → ${proxyReq.path}`);
        }
    })
);

const PORT = process.env.PORT || 443;

app.listen(PORT, () => {
    console.log(`Proxy listening on ${PORT}`);
});
