const express = require('express');
const mongoose = require('mongoose');
const Router = require('./routes/authRoute');
const app = express();
const cookieParser = require('cookie-parser');
const { requireAuth, checkUser } = require('./middleware/preventUserAccess');

// middleware
app.use(express.static('public'));

// view engine
app.set('view engine', 'ejs');
app.use(express.json());
app.use(cookieParser());

// database connection
const dbURI = 'mongodb+srv://user_0002:user12345@dmkcluster.k60wxg4.mongodb.net/dmk-db?appName=DmkCluster';
mongoose.connect(dbURI, { useNewUrlParser: true, useUnifiedTopology: true, useCreateIndex:true })
  .then((result) => app.listen(3000, (err) => {
    if(err){
      console.log('Error connection : ' + err);
    }
    console.log('Success connection db...');
  }))
  .catch((err) => console.log(err));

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
