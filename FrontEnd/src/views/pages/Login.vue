<template>
    <div>
        <h1>Login</h1>
        <form @submit.prevent="handleSubmit" class="styled-form">
            <label for="text">Username:</label>
            <input type="text" name="username" v-model="username"/>
            <div v-show="submitted && !username" class="error-message">Please type in your username</div>
            <br>

            <label for="password">Password:</label>
            <input type="password" name="password" v-model="password">
            <div v-show="submitted && !password" class="error-message">Please type in your password</div>
            <br>

            <button type="submit">Login</button>

            <div v-show="error" class="error-message">{{ error }} Username/password incorect</div>
        </form>
        <router-link :to="'/register'">Register</router-link>
    </div>
</template>

<script>
    import {userService} from "../../services/users.service"
    export default {
        data(){
            return{
                username:"",
                password:"",
                submitted: false,
                error: ""
            }
        },
        methods: {
            handleSubmit(e) {
                this.submitted = true
                const {username, password} = this
                if(!(username && password)){
                    return;
                }
                
                userService.login(username, password)
                .then(result => {
                    console.log("Auth succesful")
                    this.loggedIn = true;
                    this.$router.push("/")
                })
                .catch(error => {
                    this.error = error;
                    this.submitted = false
                })
                
            }
        }
    }
</script>