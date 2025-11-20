module.exports = {
  apps: [
    {
      name: 'high-tronic-api',
      script: './app.js',
      env: {
        NODE_ENV: 'production',
        PORT: 3000,
        DB_HOST: 'localhost',
        DB_USER: 'root',
        DB_PASSWORD: 'cesar',
        DB_NAME: 'facturacion',
        DB_CONNECTION_LIMIT: 10
      }
    }
  ]
};
