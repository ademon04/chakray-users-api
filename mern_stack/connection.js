const mongoose = require('mongoose');
const newLocal = 'mongodb://127.0.0.1:27017/mernstack';
mongoose.connect(newLocal);

const objetobd = mongoose.connection

objetobd.on('connected', () =>{console.log('correct connection to MongoDB')})
objetobd.on('error', () =>{console.log('error connection to MongoDB')})

module.exports = mongoose
