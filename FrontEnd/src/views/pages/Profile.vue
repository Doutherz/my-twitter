<template>
    <div class="profile" v-if="!loading">
        <h1>Profile</h1>
        <h2>{{ user.username }}</h2>
        <h3>{{ user.first_name + " " + user.last_name}}</h3>
        <p>Likes  {{numOfLikes}}</p>

        

        <h3>Followers {{followers.length}}</h3>
        <button v-if="!followed && loggedIn" @click="follow">Follow</button>
            <button v-if="followed  && loggedIn" @click="unfollow">Unfollow</button>
        <li v-for="follower in followers" :key="follower.user_id">
            <router-link :to="'/profile/'+follower.user_id">Username: {{ follower.username }}</router-link>
            
        </li>

        <h3>Following {{following.length}}</h3>
        <li v-for="follower in following" :key="follower.user_id">
            <router-link :to="'/profile/'+follower.user_id">Username: {{ follower.username }}</router-link>
        </li>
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

    export default {
        data() {
            return {
                user: {},
                followers: [],
                following: [],
                followed: false,
                isLoggedIn: false,
                posts:[],
                numOfLikes: 0,
                loading: true,
                error: ""
            }
        },
        mounted() {
            this.refreshProfile();
            if (localStorage.getItem("session_token")){
                this.loggedIn = true
            }
        },
        watch: {
            $route(to, from) {
                this.refreshProfile();
            }
        },
        methods: {
            refreshProfile(){
                userService.getUser(this.$route.params.user_id)
                .then(user => {
                    this.user = user;
                    this.followers = user.followers;
                    this.following = user.following;
                    this.posts = user.posts;
                    this.numOfLikes = 0;
                    this.posts.forEach((post) => {
                        this.numOfLikes += post.likes.length;
                    });
                    this.followers.forEach(follower => {
                        if (follower.user_id === parseInt(localStorage.getItem("user_id"))){
                            this.followed = true               
                        }
                    })
                    this.loading = false;
                })
                .catch(err => this.error = err);
            },
            follow(){
                if (localStorage.getItem("session_token")){
                    userService.follow(this.user.user_id)
                    .then(() => {
                        console.log("User followed")
                        this.followed = true 
                        this.refreshProfile()
                    })
                    .catch(err => {
                        console.log(err)
                        window.alert(err)
                    })
                }
            },
            unfollow(){
                if (localStorage.getItem("session_token")){
                    userService.unfollow(this.user.user_id)
                    .then(() => {
                        console.log("User unfollowed")
                        this.followed = false 
                        this.refreshProfile()
                    })
                    .catch(err => {
                        console.log(err)
                        window.alert(err)
                    })
                }
            }
        },
        components:{
            Post
        }
    }
</script>