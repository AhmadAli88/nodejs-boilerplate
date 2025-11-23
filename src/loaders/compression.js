const compression = require("compression");

module.exports = (app) => {
  //   app.use(compression({ threshold: 0 })); // Compress all responses, even small ones
  app.use(compression({ threshold: 1024 })); // Compress responses larger than 1KB
};
