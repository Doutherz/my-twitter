const feed = require('../controllers/feed.server.controllers');


module.exports = (app) => {

    app.route('/feed').get(feed.userFeed);

};