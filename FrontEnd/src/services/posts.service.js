const getFeed = () => {
    return fetch("http://localhost:3333/feed",
    {
        method: "GET",
        headers: {
            "Constent-Type": "application/json",
            "X-Authorization": localStorage.getItem("session_token")
        }
    })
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

const likePost = (post_id) => {
    return fetch("http://localhost:3333/posts/"+post_id+"/like",{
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
            throw "Already liked"
        }else {
            throw "Something went wrong"
        }
    })
    .catch(err => {
        console.log(err);
        return Promise.reject(err)
    })
}

const unLikePost = (post_id) => {
    return fetch("http://localhost:3333/posts/"+post_id+"/like",{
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
            throw "Already liked"
        }else {
            throw "Something went wrong"
        }
    })
    .catch(err => {
        console.log(err);
        return Promise.reject(err)
    })
}

const getSinglePost = (post_id) => {
    return fetch("http://localhost:3333/posts/" + post_id)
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

const postPost = (text) => {
    return fetch("http://localhost:3333/posts/",{
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "X-Authorization": localStorage.getItem("session_token")
        },
        body: JSON.stringify({
            "text": text
        })
    })
    .then(response => {
        if(response.status === 201){
            return response.json();
        }else if (response.status === 400){
            throw "Bad request"
        }else {
            throw "Something went wrong"
        }
    })
    .catch(err => {
        console.log(err);
        return Promise.reject(err)
    })
}

const edit = (text, id) => {
    return fetch("http://localhost:3333/posts/" + id,{
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            "X-Authorization": localStorage.getItem("session_token")
        },
        body: JSON.stringify({
            "text": text
        })
    })
    .then(response => {
        if(response.status === 200){
            return "OK";
        }else if (response.status === 400){
            throw "Bad request"
        }else {
            throw "Something went wrong"
        }
    })
    .catch(err => {
        console.log(err);
        return Promise.reject(err)
    })
}

const deletePost = (post_id) => {
    return fetch("http://localhost:3333/posts/"+post_id,{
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
            throw "Already liked"
        }else {
            throw "Something went wrong"
        }
    })
    .catch(err => {
        console.log(err);
        return Promise.reject(err)
    })
}
export const postService = {
    getFeed,
    getSinglePost,
    postPost,
    likePost,
    unLikePost,
    edit,
    deletePost
}