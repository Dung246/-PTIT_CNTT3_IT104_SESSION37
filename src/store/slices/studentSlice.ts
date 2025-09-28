import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import type { Student } from "../../features/students/types";
//Hàm lấy data từ server
export const getAllUser = createAsyncThunk("getAllUser", async () => {
    try {
        const response = await axios.get('http://localhost:8080/students?name_like=');
        return response.data
    } catch (error) {
        console.log("err", error);
    }

})

//HÀM THÊM MỚI USER
export const addUser = createAsyncThunk("addUser", async (newUser: any) => {
    try {
        const response = await axios.post("http://localhost:8080/students", newUser);
        console.log(11, response);

        return response.data
    } catch (error) {
        console.log("err", error);
    }
})

//HÀM XÓA USER
export const deleteUser = createAsyncThunk("deleteUSer", async (id: string) => {
    try {
        const response = await axios.delete(`http://localhost:8080/students/${id}`)
        return id
    } catch (error) {
        console.log("err", error);
    }
})

//hàm update
export const updateUser = createAsyncThunk("updateUser", async ({ newUser, id }) => {
    try {
        const resp = await axios.put(`http://localhost:8080/students/${id}`, newUser);
        return resp.data;
    } catch (error) {
        console.log("err", error);
    }
})

const studentSlice = createSlice({
    name: "studentManager",
    initialState: {
        students: [],
        loading:false
    },

    reducers: {
        setLoading: (state, action) => {
            state.loading = action.payload;
        }
    },

    extraReducers: (builder) => {
        builder
            .addCase(getAllUser.pending, (state) => {
                //đang lấy dữ liệu
                console.log("Đang xử lý");
                state.loading = true;
            })
            .addCase(getAllUser.fulfilled, (state, action) => {
                //Lấy dữ liệu thành công
                console.log("Xử lý thành công", action);
                state.loading = false;
                state.students = action.payload
            })
            .addCase(addUser.fulfilled, (state: any, action: any) => {
                console.log(222, action);
                state.students.push(action.payload)
            })
            .addCase(deleteUser.fulfilled, (state: any, action: any) => {
                state.students = state.students.filter((d: any) => d.id !== action.payload)
            })
            .addCase(updateUser.fulfilled, (state, action) => {
                state.students = state.students.map((e: Student) => {
                    if (e.id === action.payload.id) {
                        return action.payload
                    }
                    return e
                })
            })
    }
})

export const {setLoading} = studentSlice.actions

export default studentSlice.reducer