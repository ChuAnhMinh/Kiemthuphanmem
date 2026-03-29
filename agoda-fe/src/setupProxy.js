const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function (app) {
    app.use(
        '/api/ask',
        createProxyMiddleware({
            target: 'https://www.askyourdatabase.com',
            changeOrigin: true,
            pathRewrite: { '^/api/ask': '/api/ask' },
        })
    );
};
