import { createSlice } from "@reduxjs/toolkit";

const apiSlice = createSlice({
    name: "api",
    initialState: {
        loading: false,
        data: null,
        error: null,
        endpoint: "",
        method: ""
    },

    reducers: {
        apiStart: (state) => {
            state.loading = true;
            state.error = null;
        },

        apiSuccess: (state, action) => {
            state.loading = false;
            state.data = action.payload;
        },

        apiError: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },

        setRequestInfo: (state, action) => {
            state.endpoint = action.payload.endpoint;
            state.method = action.payload.method;
        }
    }
});

export const { apiStart, apiSuccess, apiError, setRequestInfo } = apiSlice.actions;

export default apiSlice.reducer;