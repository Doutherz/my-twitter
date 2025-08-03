<template>
    <div class="post-container" v-show="!deleted">
        <div class="author">
            <p>Author: {{author.username}}</p>
            <p>Date: {{datePublished.toLocaleDateString()}}</p>
            <p>Total Likes: {{numOfLikes}}</p>
            <button v-if="!liked && loggedIn" @click="like">Like</button>
            <button v-if="liked  && loggedIn" @click="unlike">Unlike</button>
            <router-link v-if="post_id" :to="'/posts/' + post_id">Go To</router-link> 
        </div>
        <div v-if="!isEditing" class="post-body">
            <p>{{outText}}</p>
        </div>
        <div v-else class="post-body">
            <textarea type="text" class="editPostBox" v-model="editText"/>
            <button @click="editSubmit">Save</button>
        </div>
        <button v-if="isAuthor" @click="edit">Edit</button>
        <button v-if="isAuthor" @click="deletePost">Delete</button>
    </div>
</template>

<script>
    import {postService} from "../../services/posts.service"
    export default {
        data() {
            return {
                liked: false,
                loggedIn: false,
                numOfLikes: 0,
                isAuthor: false,
                isEditing: false,
                editText: "",
                outText: "",
                err: "",
                deleted: false
            }
        },
        props: {
            text: String,
            author: Object,
            datePublished: Date,
            likes: Array,
            post_id: Number,
            
        },
        mounted(){
            this.numOfLikes = this.likes.length
            this.editText = this.text
            this.outText = this.text
            if (localStorage.getItem("user_id") == this.author.user_id){
                this.isAuthor = true
            }

            if (localStorage.getItem("session_token")){
                this.loggedIn = true
            }

            this.likes.forEach(like => {
                if (like.user_id === parseInt(localStorage.getItem("user_id"))){
                    this.liked = true
                        
                }
                
            })
        },
        methods:{
            like(){
                if (localStorage.getItem("session_token")){
                    postService.likePost(this.post_id)
                    .then(() => {
                        console.log("post liked")
                        this.liked = true 
                        ++this.numOfLikes
                    })
                    .catch(err => {
                        console.log(err)
                        window.alert(err)
                    })
                }
            },
            unlike(){
                if (localStorage.getItem("session_token")){
                    postService.unLikePost(this.post_id)
                    .then (() => {
                        console.log("post unliked")
                        this.liked = false
                        --this.numOfLikes
                    })
                    .catch(err => {
                        console.log(err)
                        window.alert(err)
                    })
                }
            },
            deletePost(){
                if (this.isAuthor) {
                    postService.deletePost(this.post_id)
                    .then(() => {
                        console.log("post deleted");
                        this.deleted = true;
                    })
                    .catch(err => {
                        console.log(err)
                        window.alert(err)
                    })
                }
            },
            edit(){
                if (this.isAuthor){
                    this.isEditing = true
                }
            },
            editSubmit(){
                if (this.isAuthor){
                    postService.edit(this.editText,this.post_id)
                    .then(() => {
                        console.log("Success")
                        this.outText = this.editText 
                        this.isEditing = false
                    })
                    .catch(err => {
                        console.log(err)
                        window.alert(err)
                    })    
                }
            }
        }
    }
</script>