module.exports = {
  apps: [
    {
      name: "production-store",
      script: "pnpm",
      args: "start:prod",
      cwd: "/var/www/magnercare/landing",
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: "1G",
      env: {
        NODE_ENV: "production",
        PORT: "3001",
      },
    },
  ],
};
