import React from 'react'
import Header from './Header'
const Nav = (x) => {
    let {data}=x
  return (
    <div className='nav'>
        <h2>ShopZone</h2>
        <div className='menu'>
            <span>Home</span>
            <span>Orders</span>
            <span>About</span>
        </div>
        <Header data1={data}/>
    </div>
  )
}

export default Nav