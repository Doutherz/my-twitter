const db = require('../../database');

const getUser = function(id, done){
    db.get('SELECT user_id, first_name, last_name, username FROM users WHERE user_id = ?',
        [id],
        function(err, row){
            if (err) return done(err, null);
            return done(null, row);
        }
    );
}

const getPosts = function(id, done){
    db.all('SELECT post_id FROM posts WHERE author_id = ?',
        [id],
        function(err, rows){
            if (err) return done(err, null);
            return done(null, rows);
        }
    );
}

const getFollowers = function(id, done){
    db.all('SELECT users.user_id AS user_id, users.first_name, users.last_name, users.username FROM followers JOIN users ON followers.user_id = users.user_id WHERE follower_id = ?;',
        [id],
        function(err, rows){
            //console.log(err)
            if (err) return done(err, null);
            //console.log(rows);
            return done(null, rows);
        }
    );
}

const getFollowing = function(id, done){
    db.all('SELECT followers.follower_id AS user_id, users.first_name, users.last_name, users.username FROM followers JOIN users ON users.user_id = followers.follower_id WHERE followers.user_id = ?;',
        [id],
        function(err, rows){
            if (err) return done(err, null);
            return done(null, rows);
        }
    );
}

const followUser = function(id,follower_id, done){

    let values = [id, follower_id];
    //check if follower exists
    
    userExists(follower_id, function(err, exists){
        if(!exists) return done(404);
        //follow users in data base
        db.run(
            'INSERT INTO followers (user_id, follower_id) VALUES (?,?)',
            values,
            function(err){
                //return error if error in database
                if (err) {
                    return done(403);
                }
                //return user id
                return done(null)
            }
        );
    });
    
};

const unFollowUser = function(id, follower_id, done){
    let values = [id, follower_id];
    //delete follower from data base where id and follower match 
    userExists(follower_id, function(err, exists){
        if(!exists) return done(404);
        db.run(
            'DELETE FROM followers WHERE user_id = ? AND follower_id = ?',
            values,
            function(err){
                //return error if error in database
                //console.log(err);
                //console.log(this.changes)
                if (err || this.changes == 0) {
                    return done(403);
                }
                return done(null)
            }
        );
    });

};

const searchUser = function(query, done){
    let values = [`%${query}%`, `%${query}%`, `%${query}%`];
    db.all('SELECT user_id, first_name, last_name, username FROM users WHERE first_name LIKE ? OR last_name LIKE ? OR username LIKE ?',
        values,
        function(err, rows){
            if (err) return done(err, null);
            return done(null, rows);
        }
    );
}

const userExists = function(id, done){
    db.get(
        'SELECT user_id FROM users WHERE user_id=?',
        [id],
        function(err, row) {
            if (err || !row) return done(null, false);
            return done(null, true);     
    });
};

module.exports = {
    followUser,
    unFollowUser,
    searchUser,
    getUser,
    getPosts,
    getFollowers,
    getFollowing
};