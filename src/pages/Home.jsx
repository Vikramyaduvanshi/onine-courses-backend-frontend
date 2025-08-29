import { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux"
import { clearfilteredcourses, fetchcourses, setpage } from "../redux/courseslice";



export function Home(){
const isinitialmount= useRef(true);
let dispatch=useDispatch();
let lorder= useRef()
    let {courses,page,limit,coursename,sort,hashmmore}=useSelector((state)=>state.courses)


useEffect(()=>{
if(courses.length==0){
    dispatch(fetchcourses({coursename,page,limit}))
}
},[])


useEffect(()=>{
if(!isinitialmount && page>1){
    dispatch(fetchcourses({page}))
}
isinitialmount=false
},[page])


useEffect(()=>{
if(!coursename && !sort){
   dispatch(clearfilteredcourses());
}else if(coursename && sort){

}
else if(coursename){
    dispatch(fetchcourses({coursename}));
}
else if(sort){
    dispatch(fetchcourses({coursename}));
}

},[coursename,sort])


useEffect(()=>{

const oberserver= new IntersectionObserver(([entry])=>{

if(hashmmore && entry.isIntersecting){
    dispatch(setpage(1));
}

}
,
{
    threshold:1
}

)

    
let currentloader= lorder.current;
if(currentloader){
    oberserver.observe(currentloader);
}


return ()=>{
    if(currentloader){
        oberserver.unobserve(currentloader);
    }
}

},[hashmmore])


function setchange(){



    
}



return (

<>



</>

)
}