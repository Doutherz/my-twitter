const db = require('../../database');
const social = require('../models/social.server.model');

const getFeed = function(id, done){
    //when no user is logged in there will be no id and should return all post in order of the newest first
    
    
    if (id == null){
        db.all(
            `SELECT post_id FROM posts ORDER BY date_published DESC`,
            [],
            function(err, rows) {
                if (err) return done(err, null);
                return done(null, rows);     
        });
    }else {
        //when logged in return all post from users you follow / or people who follow you??? and your posts
        //get follower IDs
        
        social.getFollowing(id, function(err, followers){
            if (err) return done(err);
            
            const followerIds = followers.map(followers => followers.user_id);
            followerIds.push(id);
            

            db.all(
                `SELECT post_id FROM posts WHERE author_id IN (${followerIds.map(_ => '?').join(',')}) ORDER BY date_published DESC`,
                followerIds,
                function(err, rows) {
                    if (err || !rows) return done(err, null);
                    
                    return done(null, rows);     
            });
        });
    }
}

module.exports = {
    getFeed
}