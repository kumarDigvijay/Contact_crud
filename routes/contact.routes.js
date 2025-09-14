const express = require('express')
const { addContact, getContact, getContacts, addContactPage, updateContactPage, updateContact, deleteContact } = require('../controllers/contact-controller')
const router = express.Router()
// const Contact = require('../models/contact.model');

//routes
router.get('/', getContacts)

router.get('/show-contact/:id',getContact )

router.get('/add-contact',addContactPage )

router.post('/add-contact',addContact)

router.get('/update-contact/:id', updateContactPage)

router.post('/update-contact/:id',  updateContact)

router.get('/delete-contact/:id',deleteContact )
module.exports = router