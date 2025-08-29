import axios from "axios";



export const api = axios.create({
    baseURL:'http://localhost:3000'
})



api.interceptors.request.use((config)=>{

let token= localStorage.getItem("accesstoken");
if(token){
    config.headers.Authorization=`Bearer ${token}`;
}

let refreshtoke=localStorage.getItem("refreshtoken");
if(refreshtoke){
    config.headers.refreshtoken= `Bearer ${refreshtoke}`;
}

return config;

});


api.interceptors.response((response)=>{

let accesstoken= response.headers['new-access-token'];
if(accesstoken){
    localStorage.setItem('accesstoken', accesstoken);
}

return response;
},

(error)=>{

if(error.response && error.response.status==401){
    localStorage.clear();
    window.location.href="/login"
}
}
)

