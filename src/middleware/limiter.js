const rateLimit= require('express-rate-limit');

const limiter =rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100, //limit ip to 100 requests per windowMs
    message : 'Too many requests from this IP,please try again after 15minutes'
});

module.exports= limiter;


