const social = require('../models/social.server.model');
const users = require('../models/user.server.models');
const post = require('../models/post.server.models');

const getUser = (req, res) => {
    const user_id = req.params.user_id;
    const user = {
        "user_id": 0,
        "first_name": "",
        "last_name": "",
        "username": "",
        "followers": [],
        "following": [],
        "posts": []
    };

    social.getUser(user_id, function(err, row){
        
        if (err) return res.status(500).send(err);
        if (!row) return res.status(404).send("No user found")
    

        user.user_id = row.user_id;
        user.first_name = row.first_name;
        user.last_name = row.last_name;
        user.username = row.username;

        social.getFollowers(user_id, function(err, rows){
            
            if (err) return res.status(500).send(err);
            user.followers = rows;
            
            social.getFollowing(user_id, function(err, rows){
                
                if (err) return res.status(500).send(err);
                user.following = rows;
                
                social.getPosts(user_id, function(err, post_ids){
                    
                    if (err) return res.status(500).send(err);
                    
                    const promises = post_ids.map(singlePost => {
                        return new Promise((resolve, reject) => {
                            post.getFullPostDetails(singlePost.post_id, function(err, user){
                                if (err) reject(err);
                                resolve(user);
                            });
                        });
                    });
    
                    Promise.all(promises)
                    .then(users => {
                        user.posts = users;
                        return res.status(200).send(user);
                    })
                    .catch(err => {
                        console.log(err);
                        res.status(500).send("error getting post users details");
                    });
                });
            });
        });

    });
}

const follow = (req, res) => {
    const token = req.get("X-Authorization");

    users.getIDFromToken(token, function(err, id){
        if (err) return res.status(401).send({"error_message":err});

        social.followUser(id, parseInt(req.params.user_id), function(err){
            if (err) return res.status(err).send({"error_message":err});
            return res.status(200).send("Followed user");
        });
    });
}

const unFollow = (req, res) => {
    const token = req.get("X-Authorization");

    users.getIDFromToken(token, function(err, id){
        if (err) return res.status(401).send({"error_message":err});

        social.unFollowUser(id, parseInt(req.params.user_id), function(err){
            if (err) return res.status(err).send({"error_message":err});
            return res.status(200).send("Unfollowed user");
        });
    });
}

const search = (req, res) => {
    let q = req.query.q;
    if (q === undefined) q = "";
    social.searchUser(q,function(err, rows){
        if (err) return res.status(500);
        return res.send(rows);
    })
}



module.exports = {
    follow,
    unFollow,
    search,
    getUser
};