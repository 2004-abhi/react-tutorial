// import React, { useRef } from 'react'

// const App = () => {
//   let nameRef = useRef(null)
//   let emailRef = useRef(null)
//   let passwordRef = useRef(null)
//   let selectRef = useRef(null)

//   function handlesubmit(event) {
//     event.preventDefault()

//     console.log("User Name:", nameRef.current.value)
//     console.log("Email:", emailRef.current.value)
//     console.log("Password:", passwordRef.current.value)
//     console.log("Choose city:",selectRef.current.value);
    
//   }

//   return (
//     <div>
//       <form onSubmit={handlesubmit}>
//         <label>User Name</label>
//         <input ref={nameRef} type="text" />
//         <br /><br />

//         <label>Email</label>
//         <input ref={emailRef} type="email" />
//         <br /><br />

//         <label>Password</label>
//         <input ref={passwordRef} type="password" />
//         <br /><br />

//         <label htmlFor="">Choose City</label>
//         <select name="" id="" ref={selectRef} >
//           <option value="HYD">Hyderabad</option>
//           <option value="KOC">Kochi</option>
//           <option value="CHN">Chennai</option>
//         </select>

//         <button type="submit">Submit</button>
//       </form>
//     </div>
//   )
// }

// export default App

// import React from 'react'
// import { FaInstagram } from "react-icons/fa";
// import { IoLogoWhatsapp } from "react-icons/io5";
// import { HiOutlineMail } from "react-icons/hi";
// const App = () => {
//   return (
//     <div>
//       <h1 style={{display:"flex",alignItems:"center",justifyContent:"center",gap:"10px"}}>Welcome To instagram <FaInstagram style={{color:"crimson",fontSize:"25px"}} /></h1>
//       <h1 style={{display:"flex",alignItems:"center",justifyContent:"center",gap:"10px"}}>Welcome To Whatsapp <IoLogoWhatsapp style={{color:"green",fontSize:"25px"}} /></h1>
//       <h1 style={{display:"flex",alignItems:"center",justifyContent:"center",gap:"10px"}}>Sign in To Email <HiOutlineMail style={{color:"red",fontSize:"25px"}} /></h1>
//     </div>
//   )
// }
// export default App