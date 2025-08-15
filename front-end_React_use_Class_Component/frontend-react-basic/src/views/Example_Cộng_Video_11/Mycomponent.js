import React, { Component } from 'react'
import Childcomponent_of_Mycomponent from './Childcomponent_of_Mycomponent'

export default class Mycomponent extends Component {
  /*
  JSX -> chỉ return về một khối duy nhất , như kiểu div là một khối nếu ta khai báo thêm một thẻ <div> </div> thành 2 khối thì nó sẽ lỗi liền, nếu muốn nhiều div thì cần có một div lớn bao lấy all div
  */
  render() {
    return (
      <>

      <div className='div_first '>
        hello my componen le nguyen quoc huy ở từ file mycomponent 
      </div>

      <div className='div_second'>
        đây là div thứ 2
      </div>

      {/* <Childcomponent_of_Mycomponent  name = {"Lê Nguyễn Quôc Huy"}/> */}
      <Childcomponent_of_Mycomponent 
      name = {"Lê Nguyễn Quôc Hoàng"}
      age = {"22"}
      />
      {/* <Childcomponent_of_Mycomponent name = {"Lê Nguyễn Quôc Quốc"}/> */}
      </>
    )
  }
}
