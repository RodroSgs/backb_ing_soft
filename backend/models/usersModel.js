const mongoose = require('mongoose')

const userSchema = mongoose.Schema({
    nombre: {
        type: String,
        required: [true, 'Por favor teclea tu nombre']
    },

    email: {
        type: String,
        required: [true, 'Por favor teclea tu nombre'],
        unique: true
    },

    password: {
        type: String,
        required: [true, 'Por favor teclea tu nombre'],
    },

    esAdmin: {
        type: Boolean,
        default: false
    }
})

module.exports = mongoose.model('User', userSchema)

