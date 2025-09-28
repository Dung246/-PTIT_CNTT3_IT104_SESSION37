import { configureStore } from "@reduxjs/toolkit";
import studen_slice from "./slices/studentSlice"

export const storeRedux = configureStore({
    reducer:{
        student:studen_slice
    }
})