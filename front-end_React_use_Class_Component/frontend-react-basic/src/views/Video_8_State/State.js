import React, { Component } from 'react'
// import{useState} from 'react'

export default class State extends Component {

  state = {  // đây là cách khai báo Object
    name: 'Lê Nguyễn Quốc Huy',
    age : 22
  }

  render() {
    //  Sử dụng state đơn giản
    return (
      <>
      
      <div className='state'>
        {/*  gọi state đã khai báo ở trên xuốngxuống */}
        Học cách sử dụng State trong React  với :  {this.state.name}
      </div>
 
      <div className='age'>
      Học cách sử dụng State trong React  với :  {this.state.age}
      </div>
      </>
    )
  }
}
