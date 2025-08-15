import React, { Component } from 'react'
import Child_of_Much_Props from './Child_of_Much_Props'

export default class Much_Props extends Component {
    state = {
        firstName: "",
        lastName: "",
        address: " ",
        jobs : [
          {id: 1, title: "Developer", salary: "10000$"},
          {id: 2, title: "Designer", salary: "8000$"},
          {id: 3, title: "QA", salary: "6000$"},
        ]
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
        <Child_of_Much_Props 
        // các cái name, age, address được gọi là tạo props từ cha truyền xuống và sang child_... để lấy props từ cha xuống.
        name = {this.state.firstName}  // gọi ở trên á ở trên ta đang khai báo state là firstName : " " thì kết quả chạy ra ban đầu là rỗng
        age = {"22"}
        address = {"hòa phước"}
        jobs_of_huy = {this.state.jobs} // truyền jobs từ cha sang con
        />

        </>
    )
  }
}
