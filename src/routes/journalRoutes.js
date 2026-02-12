const express= require('express');
const router= express.Router();
const {protect} = require('../middleware/authMiddleware');


const {getEntries, createEntry }= require('../controllers/journalController')

// router.get('/',protect, getEntries)
// router.post('/',protect,createEntry)

router.route('/').get(protect,getEntries).post(protect,createEntry);

module.exports=router;
