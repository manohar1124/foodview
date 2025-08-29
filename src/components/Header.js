import {useState,useEffect } from "react";
import { Link } from "react-router-dom";

const Header = () => {

    const [btnNameReact, setBtnNameReact] = useState("Login");

    useEffect(() => {
        console.log("Button name changed to:", btnNameReact);
    }, [btnNameReact]);

    return(
        <div className="header">
            <div className="logo-container">
                <img src="https://cdn-icons-png.flaticon.com/128/1046/1046784.png" alt="Logo" />
            </div>
            <div className="naveitems">
                <ul>
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/about">About</Link></li>
                    <li>
                        <Link to="/contact">contact</Link>
                        </li>
                    <li>cart</li>
                    <li>
                        <button
                            className="login"
                            onClick={() => {
                                setBtnNameReact(btnNameReact === "Login" ? "Logout" : "Login");
                            }}
                        >
                            {btnNameReact}
                        </button>
                    </li>
                </ul>
            </div>
        </div>
    );
};

export default Header;
