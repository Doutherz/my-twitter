<template>
    <div class="menu">
    <nav class="navbar">
      <ul class="nav-list">
        <router-link to="/">Home</router-link>
      
        <router-link v-if="isLoggedIn" to="/my-profile">Profile</router-link>
        
        <router-link v-if="!isLoggedIn" to="/login">Login</router-link>      
        <button v-else @click="handleLogout">Logout</button>

        <p>Search</p><input type="text" v-model="searchQuery" @input="handleSearch">
        <div class="search" v-if="searchResult.length != 0">
          
          
          <li v-for="user in searchResult" :key="user.user_id" :value="user.user_id">
            <router-link :to="'/profile/'+user.user_id">{{ user.username }}</router-link>
            
          </li>
        </div>
        <p v-else-if="searchResult.length === 0 && searchQuery">No Profiles found</p>
      </ul>
      
    </nav>
    </div>
    <router-view />
  
</template>

<script>
  import {userService} from "../services/users.service"
  export default {
        
        data() {
            return {
                isLoggedIn: false,
                searchQuery: "",
                searchResult: [],
                error: ""
            }
        },
        mounted() {
            this.isLoggedIn = localStorage.getItem("session_token");
        },
        watch: {
            $route(to, from) {
              this.isLoggedIn = localStorage.getItem("session_token");
            }
        },
        methods:{
          handleSearch(){
              if (!this.searchQuery){
                this.searchResult = []
                return;
              }
              userService.searchUser(this.searchQuery)
              .then(result => {
                this.searchResult = result; 
              })
              .catch(error => {
                  this.error = error;
              })  
          },
          handleLogout() {
              if (!this.isLoggedIn){
                return;
              }
              userService.logout()
              .then(result => {
                  console.log("Logout succesful")
                  this.isLoggedIn = false;
                  this.$router.push("/login")
              })
              .catch(error => {
                  this.error = error;
                  this.submitted = false
              })   
          }
        }
    }
</script>

