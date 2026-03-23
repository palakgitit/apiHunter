import { useState } from "react";
import { useDispatch } from "react-redux";
import { fetchRequest } from "../services/fetchApi";
import { axiosRequest } from "../services/axiosApi";
import { setRequestInfo } from "../redux/apiSlice";


const ApiForm = () => {

    const [endpoint, setEndpoint] = useState("");
    const [method, setMethod] = useState("GET");

    const dispatch = useDispatch();

    const handleFetch = () => {
        dispatch(setRequestInfo({ endpoint, method }));
        dispatch(fetchRequest(endpoint, method));
    };

    const handleAxios = () => {
        dispatch(setRequestInfo({ endpoint, method }));
        dispatch(axiosRequest(endpoint, method));
    };

    return (
        <div className="form-container">

            <h2>API Hunter</h2>

            <input
                type="text"
                placeholder="Enter API Endpoint"
                className="form-input"
                value={endpoint}
                onChange={(e) => setEndpoint(e.target.value)}
            />

            <select
                className="form-select"
                value={method}
                onChange={(e) => setMethod(e.target.value)}
            >
                <option value="GET">GET</option>
                <option value="POST">POST</option>
            </select>

            <div className="button-group">

                <button className="fetch-btn" onClick={handleFetch}>
                    Call API (fetch)
                </button>

                <button className="axios-btn" onClick={handleAxios}>
                    Call API (axios)
                </button>

            </div>

        </div>
    );
};

export default ApiForm;