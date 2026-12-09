import React from 'react'
import Cart from './Cart'
const Header = (x) => {
    let {data1}=x
  return (
    <div className='head'>

        <Cart data2={data1}/>
    </div>
  )
}

export default Header