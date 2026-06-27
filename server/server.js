const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

app.get('/api/hello', (req, res) => {
  res.json({ message: 'Hello from the Node.js backend!' });
});

app.get('/', (req, res) => {
  res.send('<p style="color: red;">Hello from the Node.js backend!</p>');
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}...`);
});
