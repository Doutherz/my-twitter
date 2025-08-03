const users = require('../models/user.server.models');

const isAuthenticated = (req, res , next) => {
    const token = req.get("X-Authorization");
    users.getIDFromToken(token, function(err, row){
        if (err) return res.status(401).send(err);
        if (row == null) return res.status(401).send("user not loged in");
        next();
    });
}

module.exports = {
    isAuthenticated
}