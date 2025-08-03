const db = require('../../database');
const crypto = require('crypto');



const getHash = function(password, salt){
    return crypto.pbkdf2Sync(password, salt, 100000, 256, 'sha256').toString('hex');
};

const insert = function(user, done){

    //hash password
    const salt = crypto.randomBytes(64);
    const hash = getHash(user.password, salt);

    //creat user in database
    let values = [user.first_name, user.last_name, user.username, hash, salt.toString('hex')];
    
    db.run(
        'INSERT INTO users (first_name, last_name, username, password, salt) VALUES (?,?,?,?,?)',
        values,
        function(err){
            //return error if error in database
            if (err) {
                return done(err);
            }
            //return user id
            return done(err, this.lastID)
        }
    );
};


const authenticate = function(username, password, done){
    db.get(
        'SELECT user_id, password, salt FROM users WHERE username=?',
        [username],
        function(err, row) {
            if (err || !row) return done("Username incorrect");

            //create salt for password hash
            let salt = Buffer.from(row.salt, 'hex');
            if (row.password === getHash(password, salt)){
                return done(false, row.user_id);
            }else {
                return done("Password incorrect");
            }
    });
};

const getToken = function(id, done){
    db.get(
        'SELECT session_token FROM users WHERE user_id=?',
        [id],
        function(err, row){
          if (row && row.session_token){
            return done(null, row.session_token);
          }else{
            return done(null, null);
          } 
        }
    );
};

const getIDFromToken = function(token, done){
    if (token == null || token == undefined) return done(null, null);

    db.get(
        'SELECT user_id FROM users WHERE session_token=?',
        [token],
        function(err, row){
            if (row)
                return done(null, row.user_id);
            return done(err, null);
        }
    )
};

const setToken = function(id, done){
    //create token
    let token = crypto.randomBytes(16).toString('hex');

    //set token in data base
    db.run(
        'UPDATE users SET session_token=? WHERE user_id=?',
        [token, id],
        function(err){
            return done(err, token);
        }
    );
};

const removeToken = (token, done) => {
    //set session to null in data base
    db.run(
        'UPDATE users SET session_token=null WHERE session_token=?',
        [token],
        function(err){return done(err)}
    )
};


module.exports = {
    insert,
    removeToken,
    setToken,
    authenticate,
    getToken,
    getIDFromToken,
};
