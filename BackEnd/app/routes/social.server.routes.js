const social = require('../controllers/social.server.controller');
const auth = require('../lib/authentication');

module.exports = (app) => {

    app.route('/users/:user_id/follow')
        .post(auth.isAuthenticated, social.follow)
        .delete(auth.isAuthenticated, social.unFollow);
    app.route('/search').get(social.search);
    app.route('/users/:user_id').get(social.getUser)
};