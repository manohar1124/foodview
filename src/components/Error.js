import { useRouteError }  from "react-router";
const Error = () => {
    const error = useRouteError();
    console.log(error);
    return (
        <div>
            <h1>ooops!</h1>
            <h2>Somthing went wrong.</h2>
            <h3>{error.status}</h3>
            
        </div>
    );
};

export default Error;
