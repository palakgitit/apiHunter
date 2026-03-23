import axios from "axios";
import { apiStart, apiSuccess, apiError } from "../redux/apiSlice";
export const axiosRequest = (endpoint, method, bodyData) => async (dispatch) => {
    dispatch(apiStart());

    try {
        const response = await axios({
            url: endpoint,
            method: method,
            data: bodyData
        });

        dispatch(apiSuccess({
            data: response.data,
            status: response.status
        }));

    } catch (error) {
        dispatch(apiError(error.message));
    }
};