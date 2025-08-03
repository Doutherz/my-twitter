const login = (username, password) => {
    return fetch("http://localhost:3333/login",{
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            "username": username,
            "password": password
        })
    })
    .then(response => {
        if(response.status === 200){
            return response.json();
        }else if (response.status === 400){
            throw "Bad request"
        }else {
            throw "Something went wrong"
        }
    })
    .then(rJson => {
        localStorage.setItem("user_id", rJson.user_id)
        localStorage.setItem("session_token", rJson.session_token)
    })
    .catch(err => {
        console.log(err);
        return Promise.reject(err)
    })
}

const logout = () => {
    return fetch("http://localhost:3333/logout",
    {
        method: "POST",
        headers: {
            "Constent-Type": "application/json",
            "X-Authorization": localStorage.getItem("session_token")
        }
    })
    .then((response) => {
        if(response.status === 200){
            localStorage.removeItem("user_id")
            localStorage.removeItem("session_token")
            return
        }else if(response.status === 401){
            throw "Not logged in"
        }else{
            throw "Somthing went wrong"
        }
    })
    .catch((error) => {
        console.log("Err", error)
        return Promise.reject(error)
    })
}

const getUser = (user_id) => {
    return fetch("http://localhost:3333/users/" + user_id)
    .then((res) => {
        if(res.status === 200){
            return res.json();
        }else {
            throw "Something went wrong"
        }
    })
    .then((resJson) => {
        return resJson
    })
    .catch((err) => {
        console.log("Err", err)
        return Promise.reject(err)
    })
}

const searchUser = (q) => {
    return fetch("http://localhost:3333/search?q=" + q)
    .then((res) => {
        if(res.status === 200){
            return res.json();
        }else {
            throw "Something went wrong"
        }
    })
    .then((resJson) => {
        return resJson
    })
    .catch((err) => {
        console.log("Err", err)
        return Promise.reject(err)
    })
}

const create = (username, password, first, last) => {
    return fetch("http://localhost:3333/users",{
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            "first_name": first,
            "last_name": last,
            "username": username,
            "password": password
        })
    })
    .then(response => {
        if(response.status === 201){
            return response.json();
        }else if (response.status === 400){
            throw response.json();
        }else {
            throw "Something went wrong"
        }
    })
    .catch(err => {
        console.log(err);
        return Promise.reject(err)
    })
}

const follow = (user_id) => {
    return fetch("http://localhost:3333/users/"+user_id+"/follow",{
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "X-Authorization": localStorage.getItem("session_token")
        }
    })
    .then(response => {
        if(response.status === 200){
            return "Ok";
        }else if (response.status === 401){
            throw "Unauthorized"
        }else if (response.status === 403){
            throw "Already follow"
        }else {
            throw "Something went wrong"
        }
    })
    .catch(err => {
        console.log(err);
        return Promise.reject(err)
    })
}

const unfollow = (user_id) => {
    return fetch("http://localhost:3333/users/"+user_id+"/follow",{
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
            "X-Authorization": localStorage.getItem("session_token")
        }
    })
    .then(response => {
        if(response.status === 200){
            return "Ok";
        }else if (response.status === 401){
            throw "Unauthorized"
        }else if (response.status === 403){
            throw "Already follow"
        }else {
            throw "Something went wrong"
        }
    })
    .catch(err => {
        console.log(err);
        return Promise.reject(err)
    })
}

export const userService = {
    login,
    logout,
    getUser,
    searchUser,
    create,
    follow,
    unfollow
}