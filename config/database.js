const mongoose =require('mongoose')

const connectDB=()=>{
    mongoose.connect('mongodb://127.0.0.1:27017/contact-crud')
        .then(() => console.log('database connection established'))
        .catch(err => console.log(err.messaage))
}
module.exports =connectDB