module.exports = {
  apps: [
    {
      name: "dev-store-sub",
      script: "yarn",
      args: "start",
      cwd: "/var/www/dev-subscription/sub-fe-store",
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: "1G",
      env: {
        NODE_ENV: "development",
      },
    },
  ],
};
