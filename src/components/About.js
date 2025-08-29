import User from "./User";
import { Component} from "react";
import UserClass  from "./UserClass";
class About extends Component{
    constructor(props){
        super(props);
    }
   
    render(){
        return (
            <div className="user-card-container1">
                <h1>About Us</h1>
            
            
            <UserClass name={"Manohar Kandrapu"} location={"Hyderabad"} contact={"8247020842"} />
            </div>
        );
    }
}


export default About;
