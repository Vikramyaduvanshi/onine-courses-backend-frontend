import { Profiler, useContext } from "react"
import { NavLink } from "react-router-dom"; 
import { Authcontext } from "../context/Authcontext"
import pwc from "../assets/pwc.jpg"
import "../App.css"
import profie from "../assets/profile.png"
import login from "../assets/login.png"


export function Navbar(){
let {user}=useContext(Authcontext)
console.log("navbar", user)


    return (

<>
{!user ?

<div className="navbar">
   
<div className="logo"><img src={pwc} alt="" /></div>
<nav className="nav">
<NavLink to="/">Home</NavLink>
</nav>
<div className="profile">
<img src={login} alt="" />
</div>
</div>

 : (

user?.role=="student" ? (

<div className="navbar">
   
<div className="logo"><img src={pwc} alt="" /></div>
<nav className="nav">
<NavLink to="/">Home</NavLink>
<NavLink to="/dashbord">Dashbord</NavLink>
</nav>
<div className="profile">
{user?. ProfilePicture? (<>
<img src={user.ProfilePicture} alt="" />

</>):(<>
<img src={profie} alt="" />
</>)}
</div>


</div>
):user?.role=="constructor" ? (

<div className="navbar">
<div className="logo"></div>
<nav className="nav">

</nav>
<div className="profile">

</div>


</div>

): (


<div className="navbar">
<div className="logo">  </div>
<nav className="nav">

</nav>
<div className="profile">

</div>


</div>

)




)} 


</>



    )
}