const express = require('express');
const app = express();

// Middleware to parse incoming JSON data from request bodies
app.use(express.json());

// Read the GREETING environment variable, or fall back to a default message locally
const greeting = process.env.GREETING || 'Hello from your deployed app!';

// GET endpoint
app.get('/api/message', (req, res) => {
  res.json({ message: greeting });
});

// POST endpoint to handle form data
app.post('/api/notes', (req, res) => {
  const { name, note } = req.body;

  // Validation: Ensure both fields are provided
  if (!name || !note) {
    return res.status(400).json({ error: 'Both name and note are required.' });
  }

  // Success response returning confirmation and received data
  res.status(201).json({ 
    message: 'Note received!', 
    data: { name, note } 
  });
});

// Start the server on the assigned port or default to 3000 locally
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});