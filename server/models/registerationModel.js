
const mongoose = require('mongoose');

const registerationModel = new mongoose.Schema({ 
    
    
    role : String,
    name : String,
    email : String,
    password : String

});

module.exports = mongoose.model('Registerations', registerationModel );