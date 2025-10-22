const express = require('express');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname, 'my_site')));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Сервер запущен на порту ${PORT}`);
});