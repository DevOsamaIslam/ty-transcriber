module.exports = {
  apps: [
    {
      name: 'ty-transcriber-dev',
      script: 'npx',
      args: 'vite dev --host 0.0.0.0',
      env: {
        NODE_ENV: 'development'
      }
    }
  ]
};