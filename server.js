const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const bcrypt = require("bcryptjs");
const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.json());
app.use(express.static(__dirname));

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'class679@351dog', // use your MySQL password if needed
  database: 'userDB'
});

app.get('/hello-user', (req, res) => {
  const sql = 'SELECT * FROM users LIMIT 1';

  db.query(sql, (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).send('Database error');
    }

    if (results.length === 0) {
      return res.send('No users found');
    }

    const user = results[0];
    res.send(`Hello, ${user.first_name}!`);
  });

});
//WHAT I ADDED
const crypto = require('crypto');


app.post('/login', (req, res) => {
  console.log("login hit");
  const username = req.body.username;
  console.log("username"+ username)
  const hashedPassword = crypto
    .createHash('sha256')
    .update(req.body.password)
    .digest('hex');
  console.log("password"+ req.body.password)

const sql = `
SELECT * FROM users
WHERE username = ? AND password = ?
`;

db.query(sql, [username, req.body.password], (err, results) => {
  if (err) {
    console.error(err);
    return res.status(500).send('Server error');
}

if (results.length > 0) {
  res.send(`Welcome back, ${results[0].first_name}!`);
} else {
  res.send('Invalid username or password.');
  }
});
});



// here and down is step 3
app.post("/create-user", async (req, res) => {
  const { username, password, firstName, lastName, birthday } = req.body;

  if (!username || !password || !firstName || !lastName || !birthday) {
    return res.status(400).send("All fields are required.");
  }

  try {
    const passwordHash = await bcrypt.hash(password, 10);

    db.query(
      "INSERT INTO users (username, password, first_name, last_name, birthday) VALUES (?, ?, ?, ?, ?)",
      [username, passwordHash, firstName, lastName, birthday],
      (err, result) => {
        if (err) return res.status(500).send("Database error");
        res.status(201).json({ message: "User created", userId: result.insertId });
      }
    );

  } catch (err) {
    res.status(500).send("Server error");
  }
});
//Here and up is step 3



app.use((req, res) => {
  res.status(404).send('Not Found');
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});