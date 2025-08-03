const post = require('../controllers/post.server.controller');
const auth = require('../lib/authentication');

module.exports = (app) => {

    app.route('/posts/:post_id').get(post.getPost)
        .patch(auth.isAuthenticated, post.update)
        .delete(auth.isAuthenticated, post.deletePost);
    app.route('/posts').post(auth.isAuthenticated, post.create);
    app.route('/posts/:post_id/like')
        .post(auth.isAuthenticated, post.like)
        .delete(auth.isAuthenticated, post.unLike);
    

};