import React, { Component } from 'react'

export default class Dom_events extends Component {

    // định nghĩa function để gọi đến nó
    change_onclick_alert = () =>{
        alert("mày đã làm đúng rồi đấy")
    }
    
  render() {
    return (
      <div className='dom_event'>
        <button onClick={this.change_onclick_alert}> pleases click me</button>
        {/* <button onClick={() => {this.change_onclick_alert()}}> pleases click me</button>   // // cách 2 là dùng arr function     */}
      </div>
    )
  }
}
