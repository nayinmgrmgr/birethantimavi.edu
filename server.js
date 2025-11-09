// 1. Import express and cors
const express = require('express');
const cors = require('cors');

// 2. Create app
const app = express();
app.use(cors());
app.use(express.json());

// 3. Default route
app.get('/', (req, res) => {
  res.send('Welcome to SBHS School Result API.');
});

// 4. Students list
app.get('/students/Results', (req, res) => {
  const students = [
    { id: 1, name: 'Nayin', class: '1', roll: '1' },
    { id: 2, name: 'Thapa', class: '2', roll: '2' },
    { id: 3, name: 'Magar', class: '3', roll: '3' }
  ];
  res.json(students);
});

// 5. Add student
app.post('/students/Result', (req, res) => {
  const { name, class: studentClass, roll } = req.body;
  res.send(`Student ${name} from class ${studentClass} with roll number ${roll} added successfully`);
});

// 6. Start server
app.listen(5000, () => {
  console.log('✅ Server is running on http://localhost:5000');
});
