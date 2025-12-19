var jwt = require('jsonwebtoken');
const JWT_SECRET = "rohitsharma";

const fetchuser = (req, res, next) => {

    // Get token from header
    const token = req.header('auth-token');
    if (!token) {
        return res.status(401).send({ error: 'Please authenticate using a valid token' });
    }

    try {
        // Verify token
        const data = jwt.verify(token, JWT_SECRET);
        req.user = data.user;  // Add user data to request
        next(); // Continue to next middleware/route
    } 
    catch (error) {
        return res.status(401).send({ error: 'Please authenticate using a valid token' });
    }
};

module.exports = fetchuser;
