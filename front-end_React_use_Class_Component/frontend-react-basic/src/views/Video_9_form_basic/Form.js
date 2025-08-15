import React, { Component } from "react";

export default class Form extends Component {

  state = {
    firstName: "",
    lastName: ""

  }

  change_onchange_firstName = (event) => {
    this.setState({
      firstName : event.target.value,
    })
  }

  change_onchange_lastName = (event) => {
    this.setState({
      lastName : event.target.value,
    })
  }

  change_onclick = (event) => {
    event.preventDefault(); // ngăn chặn sự kiện mặc định load lại trang của form
    alert("Name là : " + this.state.firstName + "Họ là : " + this.state.lastName)
    console.log("lấy dữ liệu sau khi nhấn submit: ", this.state);
    
  }

  render() {
    console.log(">>>>call me :", this.state);
    
    return (
      <>
        <form>
          <label htmlFor="fname">First name:</label>
          <br />
          <input type="text"  value={this.state.firstName} onChange={(event) => {this.change_onchange_firstName(event)}}/>
          <br />
          <label htmlFor="lname">Last name:</label>
          <br />
          <input type="text" value={this.state.lastName} onChange={(event) => {this.change_onchange_lastName(event)}}/>
          <br />
          <br />
          <button type="submit"
          onClick={(event) => {this.change_onclick(event)}}
          >Submit</button>
          
        </form>
      </>
    );
  }
}
