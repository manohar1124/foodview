import React from "react";

class UserClass extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      userInfo: {
        name: "Dummy",
        location: "Hyderabad",
        contact: "Not Available", // GitHub API does not provide this
       
      },
    };
  }

  async componentDidMount() {
    try {
      const data = await fetch("https://api.github.com/users/manohar1124");
      const json = await data.json();

      this.setState({
        userInfo: {
          name: json.name || "Manohar",
          location: json.location || "Hyderabad",
          contact: json.blog || "8247020842", // using blog field as a possible contact
        },
      });

      console.log(json);
    } catch (error) {
      console.error("Error fetching GitHub user:", error);
    }
  }

  render() {
    const { name, location, contact } = this.state.userInfo;

   return (
      
       
        <div className="user-card">
          <h2>Name: {name}</h2>
          <h3>Location: {location}</h3>
          <h4>Contact: {contact}</h4>
        </div>
      
   );
  }
}

export default UserClass;
