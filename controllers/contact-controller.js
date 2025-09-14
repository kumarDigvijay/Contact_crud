const Contact = require('../models/contact.model');
const mongoose = require('mongoose')

const getContacts = async (req, res) => {
    try {
        const { page = 1, limit = 3 } = req.query
        const options = {
            page: parseInt(page),
            limit: parseInt(limit)
        }
        const result = await Contact.paginate({}, options)
        // res.send(result)
        res.render('home', {
            totalDocs: result.totalDocs,
            limit: result.limit,
            totalPages: result.totalPages,
            currentPage: result.page,
            counter: result.pagingCounter,
            hasPrevPage: result.hasPrevPage,
            hasNextPage: result.hasNextPage,
            prevPage: result.prevPage,
            nextPage: result.nextPage,
            contacts: result.docs
        })


    } catch (error) {
        res.render('500', { message: error })
    }
}

const getContact = async (req, res) => {
    var paramId = mongoose.Types.ObjectId.isValid(req.params.id)
    if (!paramId) {
        res.render('404', { message: 'Invalid Id' })
    }
    try {
        const contact = await Contact.findById(req.params.id)
        if (!contact) return res.render('404', { message: 'contact not found' })
        res.render('show-contact', { contact })
    } catch (error) {
        res.render('500', { message: error })
    }
}

const addContactPage = (req, res) => { res.render('add-contact') }

const addContact = async (req, res) => {
    try {
        await Contact.create(req.body)
        res.redirect('/')
    } catch (error) {
        res.render('500', { message: error })
    }

}

const updateContactPage = async (req, res) => {
    var paramId = mongoose.Types.ObjectId.isValid(req.params.id)
    if (!paramId) {
        res.render('404', { message: 'Invalid Id' })
    }
    try {
        const contact = await Contact.findById(req.params.id)
        if (!contact) return res.render('404', { message: 'Contact not found' })
        res.render('update-contact', { contact })
    } catch (error) {
        res.render('500', { message: error })
    }

}

const updateContact = async (req, res) => {
    var paramId = mongoose.Types.ObjectId.isValid(req.params.id)
    if (!paramId) {
        res.render('404', { message: 'Invalid Id' })
    }
    try {
        const contact = await Contact.findByIdAndUpdate(req.params.id, req.body)
        if (!contact) return res.render('404', { message: 'Contact not found' })
        res.redirect('/')
    } catch (error) {
        res.render('500', { message: error })
    }



}

const deleteContact = async (req, res) => {
    var paramId = mongoose.Types.ObjectId.isValid(req.params.id)
    if (!paramId) {
        res.render('404', { message: 'Invalid Id' })
    }
    try {
        const contact = await Contact.findByIdAndDelete(req.params.id)
        if (!contact) return res.render('404', { message: 'Contact not found' })
        res.redirect('/')
    } catch (error) {
        res.render('500', { message: error })
    }

}

module.exports = {
    getContacts,
    getContact,
    addContactPage,
    addContact,
    updateContactPage,
    updateContact,
    deleteContact
}