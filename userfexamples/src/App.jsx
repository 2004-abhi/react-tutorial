// import { useRef } from "react"

// const App = () => {

//   let myRef = useRef(null)

//   function handle(){
//     console.log(myRef);  //It will return one object - {current : input}
//     console.log(myRef.current);   //cureent is an attribute in useRef - Its value is undefined as default. but now we give null and points to input
//     myRef.current.focus()
//   }
//   return (
//     <div>
//       <input ref={myRef} type="text" />    {/*   ref is an attribute */}
//       <button onClick={handle}>Click</button>
//     </div>
//   )
// }
// export default App




// Example 2

// import { useRef, useState } from "react"
// const App = () => {

//   let [count,setCount] = useState(0)
//   let countRef = useRef(0)

//   function handlestate(){
//     setCount(count+1)
//   }

//   function handleref(){
//     countRef.current = countRef.current+1
//     console.log(countRef.current);
    
//   }
//   return (
//     <div>
//       <p>State Count : {count}</p>
//       <button onClick={handlestate}>State Increment</button>

//       <p>Ref Count : {countRef.current}</p>
//       <button onClick={handleref}>Ref Increment</button>
//     </div>
//   )
// }
// export default App


// controlled form

// import React from 'react'
// import { useState } from 'react'
// const App = () => {
//   let [name,setName]=useState("")
//   let [password,setPassword]=useState("")
//   let [email,setEmail]=useState("")
//   let [city,setCity]=useState("")
//   let [feedback,setFeedback]=useState("")
//   function handlename(event){
//     // console.log(event.target); //input
//     // console.log(event.target.value);  //gives value
//   setName(event.target.value)    
    
//   }
//   function handlesubmit(event){
//     event.preventDefault()
//     console.log(name);
//     console.log(password); 
//     console.log(email);
//     console.log(city);
//     console.log(feedback);
    
    
//   }
//   function handlepassword(event){
//     setPassword(event.target.value)
//   }
//   function handleemail(event){
//     setEmail(event.target.value)
//   }
//   function handleselect(event){
//     setCity(event.target.value)
//   }
//   function handletextarea(event){
//     setFeedback(event.target.value)
//   }
//   return (
//     <div>
//       <form onSubmit={handlesubmit}>
//         <label htmlFor="">User Name :</label>
//         <input value={name} onChange={handlename} type="text" />
//         <br /><br />
//         {/* <button>Submit</button> */}

//         <br /><br />

//         <label htmlFor="">Password :</label>
//         <input type="text" value={password} onChange={handlepassword} />
//         <br /><br />
//         {/* <button>Submit</button> */}

//         <br /><br />

//         <label htmlFor="">Email :</label>
//         <input value={email} onChange={handleemail} type="text" />

//         <br /><br />


//         <label htmlFor="">Select City</label>
//         <select name="" id="" value={city} onChange={handleselect}>
//           <option value="">--select--</option>
//           <option value="blr">Bangalore</option>
//           <option value="hyb">Hyderabad</option>
//           <option value="koc">Kochi</option>
//         </select>
//           <br /><br />
//         <label htmlFor="">Feedback</label>
//         <textarea name="" id="" value={feedback} onChange={handletextarea}></textarea>
//          <br /><br />
//          < button>Submit</button>
//       </form>
//     </div>
//   )
// }

// export default App

// ---------------------------------
//controlled form using radio

// import React, { useState } from 'react'

// const App = () => {
//   let [payment,setRadio]=useState("UPI")
//   function handleradio(event){
//     setRadio(event.target.value)
//   }
//   function handlesubmit(event){
//     event.preventDefault()
//     console.log(payment);
    
//   }
//   return (
//     <div>
//       <form onSubmit={handlesubmit}>
//         <label htmlFor="">Payment Method :</label>
//         <input onChange={handleradio} type="radio" name='payment' value="CASH" checked={payment=="CASH"}/>CASH
//         <input onChange={handleradio} type="radio" name='payment' value="CARD" checked={payment=="CARD"}/>CARD
//         <input onChange={handleradio} type="radio" name='payment' value="UPI" checked={payment=="UPI"}/>UPI
//         <br /><br />
//         <button>Submit</button>
//       </form>

//     </div>
//   )
// }

// export default App


// ---------------------------------
// form check box


import React from 'react'

const App = () => {
  return (
    <div>
      <form onSubmit={handlesubmit}>
        <label htmlFor="">Skills</label>
        <input type="checkbox" />
        <input type="checkbox" />
        <input type="checkbox" />
        <input type="checkbox" />
      </form>
    </div>
  )
}

export default App