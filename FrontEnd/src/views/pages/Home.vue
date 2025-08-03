<template>
    <div>
        <h1>Welcome to Chirrup</h1>

        <em v-if="loading">Loding posts...</em>

        <ul v-if="posts.length">
            <li v-for="post in posts" :key="post.post_id">
                
                <Post :text="post.text" :author="post.author" :datePublished="new Date(post.timestamp)" :likes="post.likes" :post_id="post.post_id"/>
            </li>
        </ul>
        <div v-if="error">
            {{error}}
        </div>
    </div>
</template>

<script>
    import {postService} from "../../services/posts.service"
    import Post from "../components/Post.vue"

    export default {
        data() {
            return {
                posts: [],
                error: "",
                loading: true
            }
        },
        mounted() {
            postService.getFeed()
            .then(posts => {
                this.posts = posts
                this.loading = false
            })
            .catch(err => this.error = err);
        },
        components:{
            Post
        }
    }
</script>