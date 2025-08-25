module.exports = {
  apps : [{
    name   : "auth-service",
    script : "./index.js",
    watch: true,
    instances: "max",
    exec_mode: "cluster",
    env_production: {
      NODE_ENV: "production"
    },
    env_development: {
      NODE_ENV: "development"
    }
  }]
}
