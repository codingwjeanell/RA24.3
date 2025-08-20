const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('Hello World');
});

if (require.main === module) {
  app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
  });
}

module.exports = app;
