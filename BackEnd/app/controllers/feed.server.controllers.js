const feed = require('../models/feed.server.models');
const user = require('../models/user.server.models');
const post = require('../models/post.server.models');
const userFeed = (req, res) =>{
    user.getIDFromToken(req.get('X-Authorization'), function(err, id){
        if (err) return res.status(500).send(err);


        feed.getFeed(id, function(err, postsIds){
            if (err) return res.status(500).send(err);

            const promises = postsIds.map(signlePost => {
                return new Promise((resolve, reject) => {
                    post.getFullPostDetails(signlePost.post_id, function(err, postDetails){
                        if (err) reject(err);
                        resolve(postDetails);
                    });
                });
            });

            Promise.all(promises)
            .then(postDetails => {
                return res.status(200).send(postDetails);
            })
            .catch(err => {
                return res.status(500).send("error getting like users details");
            });
        });
    });
}

module.exports = {
    userFeed
}