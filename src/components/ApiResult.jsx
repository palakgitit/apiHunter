import { useSelector } from "react-redux";

const ApiResult = () => {

    const { loading, data, error, endpoint, method } = useSelector(
        (state) => state.api
    );

    let statusClass = "status";
    let statusMessage = "";

    if (loading) {
        statusClass += " loading";
        statusMessage = "Loading...";
    } else if (error) {
        statusClass += " error";
        statusMessage = "Error";
    } else if (data) {
        statusClass += " success";
        statusMessage = "Success";
    }

    return (
        <div className="result-container">

            <h2>API Result</h2>

            <p><strong>API Endpoint:</strong> {endpoint}</p>
            <p><strong>Method:</strong> {method}</p>

            <p className={statusClass}>
                Status: {statusMessage}
            </p>

            {error && (
                <p className="error-text">
                    {error}
                </p>
            )}

            {data && (
                <pre className="json-box">
                    {JSON.stringify(data, null, 2)}
                </pre>
            )}

        </div>
    );
};

export default ApiResult;
