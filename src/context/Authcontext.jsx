import { useEffect, useState } from "react";
import { createContext } from "react";



export let Authcontext = createContext();
export function Authprovider({children}){
const [user, setuser]=useState(null);
const [loading,setloading]=useState(false);

async function  login({email, password}){
    setloading(true);
try{
    let obj={
method:"POST",
 headers: {
        "Content-Type": "application/json"
      },
      
body: JSON.stringify({email,password})

}
let  res = await fetch("http://localhost:3000/users/login",obj);

let userdata = await  res.json();
setloading(false)
if(userdata.success){
    let obj={};
    obj.ProfilePicture=userdata.ProfilePicture;
    obj.email=userdata.email;
    obj.name=userdata.name;
    obj.pictureId=userdata.pictureId;
    obj.role=userdata.role;
    setuser(obj);

localStorage.setItem("accesstoken", userdata.accesstoken);
localStorage.setItem("refreshtoken", userdata.refreshtoken);
}else{
    setloading(false)
    alert(userdata.message);
}

}catch(e){
    setloading(false);
console.log(e.message);
alert("something wrong pease try again");
}
}

// useEffect( ()=>{
// let obj={
//     email:"charlie.brown@example.com",
//     password:'hashed_password_charlie_789'
// }
// login(obj);
// },[])



function logout(){
setuser(null);
localStorage.clear();
}

    return (
<>
<Authcontext.Provider  value={{user,login,loading,logout}}>
{children};
</Authcontext.Provider>
</>
    )

}