const post = require('../models/post.server.models');
const user = require('../models/user.server.models');
const Joi = require('joi');
var Filter = require('bad-words'),
filter = new Filter();

const getPost = (req, res) => {
    post.getFullPostDetails(req.params.post_id, function(err, post){
        if (err) return res.status(404).send(err);
        return res.send(post);
    })
}

const create = (req, res) => {
    //validate req
    const schema = Joi.object({
        text: Joi.string().required()
    });

    const { error } = schema.validate(req.body);
    if (error) return res.status(400).json({"error_message": error.details[0].message});

    user.getIDFromToken(req.get('X-Authorization'), function(err, id){
        
        if (err) return res.status(500).send(err);

        post.createPost(filter.clean(req.body.text), id, function(err, id){
            
            if (err) return res.status(500).send(err);

            return res.status(201).send({"post_id":id});
        });
    });
}

const like = (req, res) => {
    user.getIDFromToken(req.get('X-Authorization'), function(err, id){
        
        if (err) return res.status(500).send(err);

        post.getPost(req.params.post_id, function(err, row){
            if (err || !row) return res.sendStatus(404);
            post.likePost(req.params.post_id, id, function(err){
                if (err) return res.status(403).send("already liked the post");
                res.sendStatus(200);
            });
        })
        
    });
}

const unLike = (req, res) => {
    user.getIDFromToken(req.get('X-Authorization'), function(err, id){
        
        if (err) return res.status(500).send(err);
        post.getPost(req.params.post_id, function(err, row){
            if (err || !row) return res.sendStatus(404);
            post.unlikePost(req.params.post_id, id, function(err){
                if (err) return res.status(403).send("no like found");
                res.sendStatus(200);
            });
        })
        
    });
}

const update = (req, res) => {

    //validate req
    const schema = Joi.object({
        text: Joi.string().required()
    });

    const { error } = schema.validate(req.body);
    if (error) return res.status(400).json({"error_message": error.details[0].message});

    user.getIDFromToken(req.get('X-Authorization'), function(err, user_id){
        if (err) return res.status(500).send(err);
        post.getPost(req.params.post_id, function(err, row){
            if (err || !row) return res.status(404).send("No post found")

            post.updatePost(filter.clean(req.body.text), req.params.post_id, user_id, function(err){
                if (err) return res.status(403).send("you can only update own post");
                return res.sendStatus(200);
            });
        });    
    });
}

const deletePost = (req, res) => {
    user.getIDFromToken(req.get('X-Authorization'), function(err, user_id){
        if (err) return res.status(500).send(err);
        post.getPost(req.params.post_id, function(err, row){
            if (err || !row) return res.status(404).send("No post found")
            post.deletePost(req.params.post_id, user_id, function(err){
                
                if (err) return res.status(403).send("you can only delete own post");
                return res.sendStatus(200);
            });
        });
    });
}

module.exports = {
    getPost,
    create,
    like,
    unLike,
    update,
    deletePost
}