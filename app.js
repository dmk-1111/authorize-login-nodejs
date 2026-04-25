const express = require('express');
const Router = require('./routes/authRoute');
const db = require('./db/db');
const app = express();
const cookieParser = require('cookie-parser');
const { requireAuth, checkUser } = require('./middleware/preventUserAccess');

// Connection database
db(app);

// middleware
app.use(express.static('public'));

// view engine
app.set('view engine', 'ejs');
app.use(express.json());
app.use(cookieParser());

// routes
app.get('*',checkUser);
app.get('/', (req, res) => res.render('home'));
app.get('/smoothies', requireAuth, (req, res) => res.render('smoothies')); 

app.use(Router);

app.get('/set-cookie', (req,res) => {
  
  //If we haven't install cookie-parser
  // res.setHeader('Set-Cookie','newUser=true');

  //After install
  res.cookie('user', false);
  res.cookie('admin', true, {maxAge: 1000 * 60 * 60 * 24});

  res.send('Hi, cookie!');
});

app.get('/read-cookie', (req, res) => {
  const cookies = req.cookies;
  res.json(cookies);
});
