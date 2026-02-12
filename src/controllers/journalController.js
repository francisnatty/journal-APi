const Entry = require('../models/Entry')
const User = require('../models/User')

const getEntries = async (req, res) => {
    //search implementation

    const keyword = req.query.search ? {
        $or: [
            { title: { $regex: req.query.search, $options: 'i' } },
            { text: { $regex: req.query.search, $options: 'i' } }
        ]
    } : {};
   //when users makes request with the search 

    try {
        const entries = await Entry.find({ user: req.user.id, ...keyword });
        res.status(200).json(entries);

    } catch (e) {

        res.status(500).json({
            'message':
                "Server error"
        });

    }


}

const createEntry = async (req, res) => {

    const { title, text } = req.body;

    if (!title || !text) {

        return res.status(400).json({ 'message': "Missing field,Please add a text and title" })
    }

    const entry = await Entry.create({ user: req.user.id, text: req.body.text, title: req.body.title });
    if (entry) {
        res.status(201).json({
            'message': "Entry created",
            'data': entry,
        })
    } else {
        res.status(400).json({
            'message': "Unable to create entry"
        })
    }


}



module.exports = {
    getEntries,
    createEntry
}