const users = require('../controllers/user.server.controller');
const auth = require('../lib/authentication');

module.exports = (app) => {
    app.route('/users')
        .post(users.create);
    app.route('/login')
        .post(users.login);
    app.route('/logout')
        .post(auth.isAuthenticated, users.logout);
};