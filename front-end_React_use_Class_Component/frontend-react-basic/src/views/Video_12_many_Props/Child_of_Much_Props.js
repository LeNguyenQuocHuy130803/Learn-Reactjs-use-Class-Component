import React, { Component } from 'react'

export default class Child_of_Much_Props extends Component {

    
  render() {
    let {name , age, address, jobs_of_huy} = this.props
    return (
      <>
        ta đã lấy được tên là : {name} và tuổi là : {age} và địa chỉ là : {address}
      <div className='jobs_list'>
        {
          jobs_of_huy.map((item,idex)=>{
            return (
              <div key={item.id}>
                {item.title} - {item.salary}
              </div>
            )
          })
        }
      </div>

    </>
    )
  }
}
