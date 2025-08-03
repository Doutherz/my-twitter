<template>
    <div>
        <em v-if="post.loading">Loading post...</em>

        <div v-else>
            <router-link :to="'/profile/'+post.author.user_id">
                <h2>Author profile</h2>
                <p>Username: {{ post.author.username }}</p>
                <p>Full name: {{ post.author.first_name + " " + post.author.last_name}}</p>
            </router-link>
            
            <br>

            <Post :text="post.text" :author="post.author" :datePublished="new Date(post.timestamp)" :likes="post.likes" :post_id="post.post_id"/>
            <div>
                <p>Likes</p>
                <li v-for="user in post.likes" :key="post.likes.user_id">
                    <router-link :to="'/profile/'+user.user_id">--{{ user.username }}</router-link>
                </li>
            </div>
            
        </div>
    </div>
</template>

<script>
    import {postService} from "../../services/posts.service"
    import Post from "../components/Post.vue"

    export default {
        data() {
            return {
                post: {},
                error: ""
            }
        },
        created() {
            this.post.loading = true;

            postService.getSinglePost(this.$route.params.id)
            .then((post) => {
                this.post = post;
            })
            .catch(error => this.error = error);
        },
        components:{
            Post
        }
    }
</script>