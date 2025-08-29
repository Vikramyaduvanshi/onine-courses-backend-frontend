import { createSlice, asyncThunkCreator } from '@reduxjs/toolkit';
import { api } from '../Api/api';



export let fetchcourses= asyncThunkCreator("cousres/fetchcourses", async ({page=1, limit=15, coursename="", sort="enc"}, thunkApi)=>{
try{
let res= await api.get("/courses/all-courses",{
    params :{
        page,limit,coursename,sort
    }
})
let data= await res.data;
return data;
}catch(e){

   return thunkApi.rejectWithValue(e.response?.data?.message || e.message);
}
    
})


let initialState={
courses:[],
loading:false,
error:"",
page:1,
coursename:"",
hashmore:true,
limit:15,
sort:'',
filterredcourses:[],
hashmore:true
}

let courseslice= createSlice({

name:'courses',
initialState,
reducers:{
    setpage:(state,action)=>{
state.page=action.payload+state.page;
    },
    setcoursename:(state,action)=>{
state.coursename=action.payload;

},
setsort:(state,action)=>{
state.sort=action.payload;
},
setfilteredcourses:(state,action)=>{
state.filterredcourses=action.payload;
},
clearfilteredcourses:(state,action)=>{

state.filterredcourses=[];
}

},
extraReducers:(builder)=>{
builder

.addCase(fetchcourses.pending, (state,action)=>{
state.loading=true

})
.addCase(fetchcourses.fulfilled, (state,action)=>{

state.loading=false;
state.courses=action.payload


})
.addCase(fetchcourses.rejected, (state,action)=>{

state.loading=false;  


})


}

})

export default courseslice.reducer;

export const {setpage,setcourse, setfilteredcourses,clearfilteredcourses,}=courseslice.actions;