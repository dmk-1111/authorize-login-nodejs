const mongoose = require('mongoose');
const { isEmail } = require('validator');
const bcrypt = require('bcrypt');

const Schema = mongoose.Schema;
const userModel  = new Schema({
    email:{
        type: String,
        required: [true,"Please enter email address"],
        unique: true,
        lowercase:true,
        validate: [isEmail,"Please valid your email address"]
    },
    password:{
        type: String,
        required: true,
        minlength: [6, "Password must be at least 6 characters long"]
    }
});

// Data is saved
// userModel.post('save', function(doc,next) {  
//     console.log("User' data was created:", doc);
//     next();
// });

//Data before save
userModel.pre('save', async function(next) {
    try{
        const saltRounds = 10;
        const salt = await bcrypt.genSalt(saltRounds);
        this.password = await bcrypt.hash(this.password, salt);
        console.log("Before User' data was created:", this);
        next();
    }catch(err){
        next(err);  
    }
});

// Static login
userModel.statics.login = async function(email,password){
    const user = await this.findOne({email});
    if(user){
        const auth = await bcrypt.compare(password, user.password);
        if(auth){
            return user;
        }
        throw Error('Incorrect Password');
    }
    throw Error('Incorrect Email');

}
module.exports = mongoose.model('User',userModel);
