<template>
    <div>
        <h1>Register</h1>
        <form @submit.prevent="handleSubmit" class="styled-form">
            <label for="text">Username:</label>
            <input type="text" name="username" v-model="username"/>
            <div v-show="submitted && !username" class="error-message">Please type in your username</div>
            <br>

            <label for="text">First name:</label>
            <input type="text" name="first" v-model="first"/>
            <div v-show="submitted && !first" class="error-message">Please type in your firstname</div>
            <br>

            <label for="text">Last name:</label>
            <input type="text" name="last" v-model="last"/>
            <div v-show="submitted && !first" class="error-message">Please type in your lastname</div>
            <br>

            <label for="password">Password:</label>
            <input type="password" name="password" v-model="password">
            <div v-show="submitted && !password" class="error-message">Please type in your password</div>
            <br>

            <button type="submit">Register & Login</button>

            <div v-if="error" v-show="error" class="error-message">{{ error.error_message }}</div>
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
                first: "",
                last: "",
                submitted: false,
                error: null
            }
        },
        methods: {
            handleSubmit(e) {
                this.submitted = true
                const {username, password, first, last} = this
                if(!(username && password && first && last)){
                    return;
                }
                
                userService.create(username, password, first, last)
                .then(result => {
                    console.log("user created")
                    userService.login(username, password)
                    .then(() => {
                        console.log("Auth succesful")
                        this.$router.push("/")
                    })
                    .catch(error => {
                        this.error = error
                        this.submitted = false
                    })
                })
                .catch((error) => {
                    error.then(err => {
                        this.error = err;
                        this.submitted = false
                    })
                })
            }
        }
    }
</script>