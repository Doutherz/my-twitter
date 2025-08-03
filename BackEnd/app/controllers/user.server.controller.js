const users = require('../models/user.server.models');
const Joi = require('joi');


const create = (req, res) => {
    //validate data in body
    const schema = Joi.object({
        first_name: Joi.string().required(),
        last_name: Joi.string().required(),
        username: Joi.string().required(),
        password: Joi.string().required().min(8).max(20).pattern(new RegExp('^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[!@#$%^&*(),.?":{}|<>])[A-Za-z\\d!@#$%^&*(),.?":{}|<>]+$'))
    });

    const { error } = schema.validate(req.body);
    if (error) return res.status(400).json({"error_message": error.details[0].message});

    //create user in data base
    users.insert(req.body,function(err, id){
        if (err){
            res.status(400).json({
                "error_message": err
              });
        }else{
            res.status(201).json({"user_id":id});
        }
    });
}

//login user
const login = (req, res) => {
    const schema = Joi.object({
        username: Joi.string().required(),
        password: Joi.string().required()
    });

    const { error } = schema.validate(req.body);
    if (error) return res.status(400).json({"error_message": error.details[0].message});

    users.authenticate(req.body.username, req.body.password, function(err, id){
        if (err) return res.status(400).send({"error_message":err});
        users.getToken(id, function(err, token){
            if (err) return res.status(400).send({"error_message":err});
            /// return token if the users already loged in
            if (token){
                return res.send({user_id: id, session_token: token});
            } else {
                //create new token for user and send back the id and token
                users.setToken(id, function(err, token){
                    if(err){
                        res.status(500)
                    }else {
                        res.status(200).send({user_id: id, session_token: token});
                    }
                });
            }
        });
    });
}


const logout = (req, res) => {
    let token = req.get('X-Authorization');
    users.removeToken(token, function(err){
        if (err){
              return res.sendStatus(401);
        }else{
              return res.sendStatus(200);
        }
    });
    return null;
}


module.exports = {
    create,
    login,
    logout,
};