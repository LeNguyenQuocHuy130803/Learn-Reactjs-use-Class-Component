import React, { Component } from 'react'

export default class State_hight extends Component {

  state = {
    name: "",
    age: 22
  }

  change_onchange = (event) => {  // để viết được cái event này phải viết event ở dưới ô input trước, khi truyền event ở ô input dưới nó sẽ trả về dlieu là một html , thì gọi cái event đó lên trên dòng này thì sẽ lấy được thông tin nhập từ ô input
    console.log("thuộc tính event", event);
    console.log("thuộc tính event.targer", event.target);
    console.log("thuộc tính event.targer.value", event.target.value);
    this.setState({  // dùng this state để cập nhật lại hàm state và cập nhật xong nó sẽ gọi lại hàm render bên dưới để cập nhật lại giao diện
      name: event.target.value,
      age : 23
      // event: Là đối tượng sự kiện mà trình duyệt cung cấp khi một sự kiện xảy ra (như onChange, onClick, v.v.).

      // event.target:trả về một cái thẻ là thuộc tính   HTML mà sự kiện đang diễn ra trên đó (ví dụ: một <input> khi người dùng nhập văn bản).chính là ô input mà bạn đang nhập vào. xem dòng 11 trên

      // event.target.value: ở trên thì ta đã hiểu được là event.target là trả về thuộc tính của html rồi thì . đến value nữa thì value là giá trị mà người dùng nhập từ ô input thì nó lấy nó ra, xem dòng 12 trên

      // setState({ text: event.target.value }) cập nhật state, và React sẽ re-render để hiển thị giá trị mới.  
    })
  }

  render() {
    console.log("xem thử giá trị setState :",  this.state) // gọi để xem giá trị ban đầu khi chưa thay đổi là gì , đó chính là giá trị name và age ta khai báo ở trên
    
    return (
      <div className='onchange'>
        <input value={this.state.name} type='text' onChange={(event) => {this.change_onchange(event)}} />
        <p>My name is {this.state.name}</p>
      </div>

    )
  }
}
