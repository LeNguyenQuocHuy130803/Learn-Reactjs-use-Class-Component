import React, { Component } from 'react'

export default class Childcomponent_of_Mycomponent extends Component {
  state = {
    name : "",
    age : " "
  }
  render() {
    console.log("dùng props :", this.props);
    // const name = this.props.name;
    // const age = this.props.age;

    const {name, age} = this.props;
    return (
      <>
        <div>đây là file Childcomponent_of_Mycomponent con chủa Mycomponent  : {name} và tuối là : {age}</div>
      </>
    )
  }

}
