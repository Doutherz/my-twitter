import {createRouter, createWebHistory} from "vue-router"

import Home from "../views/pages/Home.vue"
import Login from "../views/pages/Login.vue"
import SignlePost from "../views/pages/SinglePost.vue"
import MyProfile from "../views/pages/MyProfile.vue"
import Profile from "../views/pages/Profile.vue"
import Register from "../views/pages/Register.vue"
import { authService } from "../services/auth.service"

const routes = [
    {path: "/", component: Home},
    {path: "/login", component: Login},
    {path: "/posts/:id", component: SignlePost},
    {path: "/my-profile", component: MyProfile, beforeEnter: authService.ifAuthenticated},
    {path: "/profile/:user_id", component: Profile},
    {path: "/register", component: Register}

]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router