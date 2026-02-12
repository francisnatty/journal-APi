const mongoose = require('mongoose');
const user = require('../models/User')


const entrySchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User',
    },

    title: {
        type: String,
        required: [true, 'Please add a title'],
    },
    text: {
        type: String,
        required: [true, 'please add some text'],
    },

    //NEW FIELD

    image: {
        type: String,  //We just store the URL/Path
        requred: false
    }
}, { timestamps: true },

)

module.exports = mongoose.model('Entry', entrySchema);
