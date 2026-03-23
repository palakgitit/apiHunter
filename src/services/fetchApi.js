import { apiStart, apiSuccess, apiError } from "../redux/apiSlice";

export const fetchRequest = (endpoint, method) => async (dispatch) => {
    dispatch(apiStart()); 

    try {
        const response = await fetch(endpoint, {
            method: method,
        });

        if (!response.ok) {
            throw new Error("API request failed");
        }

        const data = await response.json();

        dispatch(apiSuccess(data)); 
    } catch (error) {
        dispatch(apiError(error.message)); 
    }
};