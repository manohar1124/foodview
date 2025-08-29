// ContactClass.js
import React from "react";

class UserClass extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      userInfo: {
       
        contact: "8247020842",
        email: "manohar@gmail.com",
      },
    };
  }

  render() {
    const { name, location, contact, email } = this.state.userInfo;

    return (
      <div className=" contact-card-container">
        <div className="contact-card">
          <h4 style={{ color: "blue" }}>Contact: {contact}</h4>
          <h4 style={{ color: "blue" }}>Email: {email}</h4>
        </div>
      </div>
    );
  }
}

export default UserClass;
