const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();

app.set('trust proxy', true);

app.use(
    '/',
    createProxyMiddleware({
        target: 'https://your-api.onrender.com',
        changeOrigin: true,
        secure: true,
        logLevel: 'debug'
    })
);

const PORT = process.env.PORT || 10000;

app.listen(PORT, () => {
    console.log(`Proxy listening on ${PORT}`);
});
