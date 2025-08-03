const db = require('../../database');
//make post
const createPost = function(text, id, done){
    const values = [text, Date.now(), id];
    db.run(
        'INSERT INTO posts (text, date_published, author_id) VALUES (?,?,?)',
        values,
        function(err){
            if (err) return done(err);
            return done(err, this.lastID)
        }
    );
}

const getFullPostDetails = function(id, done){
    const postJson = {
        "post_id": 0,
        "timestamp": 0,
        "text": "",
        "author":{},
        "likes": []
    }

    getPost(id, function(err, row){
        if(err || !row) return done("No post found");
        
        postJson.post_id = row.post_id;
        postJson.timestamp = row.date_published;
        postJson.text = row.text;
        
        getUser(row.author_id, function(err, author){
            
            if(err) return done("User sql error");
            
            
            postJson.author = author;

            getLikes(id, function(err, likes){
                if(err) return done("sql likes error");
    
                const promises = likes.map(like => {
                    return new Promise((resolve, reject) => {
                        getUser(like.user_id, function(err, user){
                            if (err) reject(err);
                            resolve(user);
                        });
                    });
                });

                Promise.all(promises)
                .then(users => {
                    postJson.likes = users;
                    return done(null,postJson);
                })
                .catch(err => {
                    console.log(err);
                    return done("error getting like users details");
                });

            })
        })
    });
}

//get single post
const getPost = function(id, done){
    db.get(
        'SELECT post_id, date_published, text, author_id FROM posts WHERE post_id=?',
        [id],
        function(err, row) {
            
            if (err || !row) return done(err, null);
            return done(null, row);     
    });
}
//update single post
const updatePost = function(text, id, author_id, done){
    db.run(
        'UPDATE posts SET text = ? WHERE post_id = ? AND author_id = ?',
        [text, id, author_id],
        function(err){
            if (err) return done(err);
            if (this.changes == 0) return done(true);
            return done(null)
        }
    );
}
//delete a single post
const deletePost = function(post_id,user_id, done){
    db.run(
        'DELETE FROM posts WHERE post_id = ? AND author_id = ?',
        [post_id, user_id],
        function(err){
            
            if (err) return done(err);
            if (this.changes == 0) return done(true);

            db.run(
                'DELETE FROM likes WHERE post_id = ?',
                [post_id],
                function(err){
                    
                    if (err) return done(err);
                    return done(null)
                }
            );
        }
    );
}
// like a post
const likePost = function(post_id, user_id, done){
    db.run(
        'INSERT INTO likes (post_id, user_id) VALUES (?,?)',
        [post_id, user_id],
        function(err){
            if (err) return done(err);
            return done(null)
        }
    );
}
// unlike a post

const unlikePost = function(post_id, user_id, done){
    db.run(
        'DELETE FROM likes WHERE post_id = ? AND user_id = ?',
        [post_id, user_id],
        function(err){
            
            if (err) return done(err);
            if (this.changes == 0) return done(true);
            return done(null)
        }
    );
}

// get user from id
const getUser = function(id, done){
    db.get(
        'SELECT user_id, first_name, last_name, username FROM users WHERE user_id=?',
        [id],
        function(err, row) {
            if (err || !row) return done(err, null);
            return done(null, row);     
    });
}
// get likes from post
const getLikes = function(id, done){
    db.all(
        'SELECT user_id FROM likes WHERE post_id=?',
        [id],
        function(err, rows) {
            if (err || !rows) return done(err, null);
            return done(null, rows);     
    });
}

module.exports = {
    createPost,
    getPost,
    updatePost,
    deletePost,
    likePost,
    unlikePost,
    getLikes,
    getUser,
    getFullPostDetails
};