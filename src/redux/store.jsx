import { configureStore } from "@reduxjs/toolkit";

import courseslice from "../redux/courseslice";



export let store = configureStore({

reducer:{
    courses:courseslice
}


})