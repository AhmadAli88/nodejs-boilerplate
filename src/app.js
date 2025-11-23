//config
require('dotenv').config();
//import module aliases
require('module-alias/register');
const express = require('express');
const AppRoutes = require('./api');
const colors = require('./loaders/colors');
const config = require('./config');
const { appMiddlewares } = require('./loaders');
const app = express();

//importing cron jobs
// require('./utils/helpers/cronJobs');

//loaders
appMiddlewares(app);

//Health check route
app.get('/health', (req, res) => {
  res.status(200).send('OK');
});

//Initial route
app.get('/', (req, res) => {
  res.status(200).send('Initial route running...');
});

app.use('/myproject/api/v1', AppRoutes);

app.use((req, res) => {
  res.status(404).json({
    status: '404',
    message: 'Route Not Found',
  });
});

//Starting server
async function startServer() {
  app
    .listen(config.port, () => {
      console.log(
        colors.fg.cyan,
        `
      ########################################
      🛡️  Server is listening on port: ${config.port}  🛡️
      ########################################
      `,
        colors.reset
      );
    })
    .on('error', (err) => {
      console.log('Server starting error: ', err);
      process.exit(1);
    });
}

startServer();
