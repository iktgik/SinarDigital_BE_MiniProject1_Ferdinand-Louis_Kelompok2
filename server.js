const express = require('express');
const app = require('./src/app');
const config = require('./src/config/app.config');

const PORT = process.env.PORT || config.port || 3000;

app.listen(PORT, () => {
  console.log(`${config.appName} running on http://localhost:${PORT}`);
});
