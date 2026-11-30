// import React from 'react'

// const App = () => {
//   let isLoggedin=true;
//   if(isLoggedin){
//     return <h1>Welcome back , user!</h1>
//   }
//   else{
//   return <h1>Please Login</h1>
//   }
  
// }

// export default App

//  ternnary
// import React from 'react'

// const App = () => {
//   let isLoggedin = false

//   return (
//     <div>
//        {isLoggedin? "welcome back" : "Please login"}
//     </div>
   
//   )
// }

// export default App



// logical and 

// import React from 'react'

// const App = () => {
//   let isLoggedin = true;

//   return (
//     <div>
//        {isLoggedin && "welcome back" }
//     </div>
   
//   )
// }

// export default App


// using useState()

import React, { useState } from 'react'

const App = () => {
  let[isLoggedin,setIsLoggedin]=useState(true)
  return (
    <div>
      {isLoggedin ?(
        <div>
          <h1>Welocome Back : User !</h1>
          <button onClick={()=>{setIsLoggedin(false)}}>Logout</button>
        </div>):
        (
        <div>
          <h1>Please Login to access the website</h1>
          <button onClick={()=>{setIsLoggedin(true)}}>Login</button>
        </div>
      )
      }
    </div>
  )
}

export default App