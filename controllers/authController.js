const User = require('../model/user');
const jwt = require('jsonwebtoken');

//handle error
const handle_error = (err) => {
    console.log(err.message,err.code);
    const errors = {
        email:'',
        password: ''
    }

    const errorLogin = {
        message:''
    }

    const arrMessage = ['Incorrect Password','Incorrect Email'];

    if(err.code === 11000){
        errors.email = "This email already register.";
        return errors;
    }

    if(err.message.includes("User validation failed")){
        for(const properties of Object.values(err.errors)){
            errors[properties.path] = properties.message; // path = email or password, message = error message of model user
        }
    }
    if(arrMessage.includes(err.message)){
        return errorLogin.message = "Incorrect email or password";
    }

    return errors;
}

// const maxAge = 3 * 24 * 60 * 60;
const maxAge = 120;
const createToken = (id) => {
    
    // id = payload, DM secret jwt = secretOrPrivateKey, expiresIn = expire data (optional)
    return jwt.sign({id}, 'DM secret jwt',{
        expiresIn: 60
    });
}

const fun_view_signup = (req, res) => {
    res.render('signup');
}

const fun_view_login = (req, res) => {
    res.render('login');
}

const fun_signup = async (req, res) => {
    const { email , password } = req.body;
        try{
            const user = await User.create({email, password});
            const token = createToken(user._id);
            res.cookie('jwt',token, {httpOnly:true, maxAge: maxAge * 1000});
            res.status(201).json({user: user});
        }catch(err){
            const error = handle_error(err);
            res.status(400).json({
                "errors":error
            });
        }
}

const fun_login = async (req, res) => {
    const {email, password} = req.body;
    try{
        const user = await User.login(email,password);
        const token = createToken(user._id);
        res.cookie('jwt',token, {httpOnly:true, maxAge: maxAge * 1000});
        res.status(200).json({user : user._id});
    }catch(err){
        const error = handle_error(err);
        res.status(401).json({
            "errorLogin": error
        });
    }
}

const fun_logout = (req, res) => {
    res.cookie('jwt','',{maxAge: 1}); 
    res.redirect('/login');
}

module.exports = {
    fun_signup,
    fun_view_signup,
    fun_view_login,
    fun_login,
    fun_logout
}