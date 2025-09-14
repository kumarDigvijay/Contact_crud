const mongoose =require('mongoose')
const mongoosePaginate =require('mongoose-paginate-v2')
const contactSchema =new mongoose.Schema({
    first_name:{
        type:String
    },
    last_name:{
        type:String
    },
    email:{
        type:String,
        // required:true
    },
    phone:{
        type:String
    },
    address:{
        type:String
    }
})
contactSchema.plugin(mongoosePaginate)

 module.exports =mongoose.model('Contact',contactSchema)