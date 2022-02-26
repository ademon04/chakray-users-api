const express = require('express')
const app = express()

//Import MongoDB connection
const archivoDB = require('./connection')

//Import body-parser
const bodyParser = require('body-parser')
app.use(bodyParser.json())
app.use(bodyParser.urlencoded({extended:'true'}))
const cors = require('cors');

//MiddLewares
app.use(cors());
app.use(bodyParser.json());


//Import Routes archive and model user
const userRoute = require('./routes/user') 

app.use('/api/user', userRoute)


app.get('/',(req, res) => {
    res.end('welcome to the server...')
})




//Config Basic server
app.listen(3006, function(){
    console.log("The server node has been runinig")
})



