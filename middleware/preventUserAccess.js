const jwt = require('jsonwebtoken');
const User = require('../model/user');

const requireAuth = (req,res,next) => {
    const token = req.cookies.jwt;
    if(token){
        jwt.verify(token, 'DM secret jwt', (err,decodeToken) => {
            if(err){
                res.redirect('/login');
            }else{
                console.log(decodeToken);
                console.log('Success Login!');
                next();
            }
        });
    }else{
        res.redirect("/login");
    }
}

// check current user
const checkUser = (req, res, next) => {
  const token = req.cookies.jwt;
  if (token) {
    jwt.verify(token, 'DM secret jwt', async (err, decodedToken) => {
      if (err) {
        res.locals.user = null;
        next();
      } else {
        let user = await User.findById(decodedToken.id);
        res.locals.user = user;
        next();
      }
    });
  } else {
    res.locals.user = null;
    next();
  }
};

module.exports = {
    requireAuth,
    checkUser
}