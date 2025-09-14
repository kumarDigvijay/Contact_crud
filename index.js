const express = require('express')

const contactRoutes =require('./routes/contact.routes');
const  connectDB  = require('./config/database');
const app = express()
const PORT = 4003;

//database connection
connectDB()
//middleware
app.set('view engine', 'ejs')
app.use(express.urlencoded({ extended: true }))
app.use(express.static('public'))
app.use('/',contactRoutes)



app.listen(PORT, () => {
    console.log(`server is listen on port number ${PORT}`);
})