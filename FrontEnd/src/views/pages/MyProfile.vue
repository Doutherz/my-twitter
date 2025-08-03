<template>
    <div class="profile" v-if="!loading">
        <h1>My Profile</h1>
        <h2>{{ user.username }}</h2>
        <h3>{{ user.first_name + " " + user.last_name}}</h3>
        <p>Likes  {{numOfLikes}}</p>

       

        <h3>Followers {{followers.length}}</h3>
        <li v-for="follower in followers" :key="follower.user_id">
            <router-link :to="'/profile/'+follower.user_id">Username: {{ follower.username }}</router-link>
        </li>

        <h3>Following {{following.length}}</h3>
        <li v-for="follower in following" :key="follower.user_id">
            <router-link :to="'/profile/'+follower.user_id">Username: {{ follower.username }}</router-link>
        </li>

        <div class="create-post">
            <h2>Create post</h2>
            <form @submit.prevent="handleSubmit">
                <input type="text" name="postText" autocomplete="off">
                <button type="submit">Post</button>
            </form>
        </div>

        <ul v-if="posts.length">
            <li v-for="post in posts" :key="post.post_id">
                
                <Post :text="post.text" :author="post.author" :datePublished="new Date(post.timestamp)" :likes="post.likes" :post_id="post.post_id"/>
                       
            </li>
        </ul>
    </div>
    <em v-else>Loading profile...</em>
</template>

<script>
    import {userService} from "../../services/users.service"
    import Post from "../components/Post.vue"
    import { postService } from "../../services/posts.service"

    export default {
        data() {
            return {
                user: {},
                followers: [],
                following: [],
                posts:[],
                numOfLikes: 0,
                loading: true,
                error: ""
            }
        },
        methods: {
            handleSubmit(submit){
                postService.postPost(submit.target.elements.postText.value)
                .then(data => {
                    console.log("Post created")
                    location.reload()
                })
                .catch(err => this.error =err)
            }
        },
        mounted() {
            userService.getUser(localStorage.getItem("user_id"))
            .then(user => {
                this.user = user;
                this.followers = user.followers;
                this.following = user.following;
                this.posts = user.posts;
                this.posts.forEach((post) => {
                    this.numOfLikes += post.likes.length;
                });
                this.loading = false;
            })
            .catch(err => this.error = err);
        },
        components:{
            Post
        }
    }
</script>