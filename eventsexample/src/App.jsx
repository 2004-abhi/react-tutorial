// import React from 'react'

// export const App = () => {
//   function f1(){
//     alert("After dec 15th no one will come.....")
//   }
//   return (
//     <div>App</div>
//   )
// }



// import React from 'react'

// const App = () => {
//   function f1(user){
//     alert("after dec 15th no one will come")
//     console.log(user,"shocked");
    
//   }
//   return (
//     <div>
//       <button onClick={()=>{f1("ankitha")}}>Click</button>
//     </div>
//   )
// }

// export default App

// import React from 'react'

// const App = () => {
//   function f1(event){
//     console.log(event.target.value);
    
//   }
//   return (
//     <div>
//       <input onChange={f1} type="text" />
//     </div>
//   )
// }

// export default App

// import React from 'react'

// const App = () => {
//   function f1(event)
//   return (
//     <div>
//       <input onInput={f1} type="text" />
//     </div>
//   )
// }

// export default App


// import React from 'react'

// const App = () => {
//   function f1(event){
//     event.preventDefault()
//     console.log("Form submitted successfully....");
    
//   }
//   return (
//     <div>
//       <form onSubmit={f1}>
//         <input type="text" name='' id='' />
//         <button>Submit</button>
//       </form>
//     </div>
//   )
// }

// export default App



import React, { useState } from 'react'

const App = () => {
  let[color,setColor]=useState("green")
  function over(){
    setColor("yellow")
  }
  function out(){
    setColor("crimson")
  }
  let x={
    backgroundColor:color,
    
    padding:"50px",
    width:"350px",
    color:"orange"
  }
  return (
    <div onMouseOver={over} onMouseOut={out}  style={x}>
      <h1>Mouse over & Mouse out</h1>
    </div>
  )
}

export default App