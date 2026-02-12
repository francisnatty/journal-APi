const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
    let token;

    // 1. Check if the header exists and starts with "Bearer"
    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith('Bearer')
    ) {
        try {
            // 2. Get the token from the header
            // "Bearer eyJhbGciOi..." -> split turn into array -> take index [1]
            token = req.headers.authorization.split(' ')[1];

            // 3. Verify the token (Decodes it to get the ID)
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // 4. Get the user from the DB (exclude the password field)
            // This is the "Magic Line": We attach the user to the request object!
            req.user = await User.findById(decoded.id).select('-password');

            // 5. Move to the next piece of middleware (the controller)
            next();
        } catch (error) {
            console.log(error);
            res.status(401).json({ message: 'Not authorized, token failed' });
        }
    }

    if (!token) {
        res.status(401).json({ message: 'Not authorized, no token' });
    }
};

module.exports = { protect };