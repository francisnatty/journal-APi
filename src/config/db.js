const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        //wait for connection

        const conn = await mongoose.connect(process.env.MONNGO_URI);

    } catch (error) {

        console.error('Error:  ${error.message}');
        process.exit(1); //stop server if db fails

    }

}

module.exports= connectDB;