require('dotenv').config();
const connectDB = require('./src/config/db');
const express = require('express');
const limiter = require('./src/middleware/limiter')


const app = express();



//invoke the function to connect
connectDB()


app.use(limiter);
app.use(express.json())
app.use('/api/users', require('./src/routes/userRoutes'))
app.use('/api/entries', require('./src/routes/journalRoutes'))

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log('Server running on port ${PORT}')
});

