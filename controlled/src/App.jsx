// import React, { useState } from "react";

// function Validation() {
//   const [formdata, setFormdata] = useState({
//     name: "",
//     password: "",
//     email: "",
//     mobile: ""
//   });
//   let [error,setError]=useState()
  

//   const handlechange = (e) => {
//     setFormdata({
//       ...formdata,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handlesubmit = (e) => {
//     e.preventDefault();
//     console.log(formdata);
//     alert("Form Submitted Successfully");
//   };

//   function Validation(){
//     let newErrors={}
//     if (formdata.name===""){
//       newErrors.name="Please enter your name"
//     }
//     if(formdata.password.length<6){
//       newErrors.password="Password must be greater than 6 characters"
//     }
//     if (formdata.email===""){
//       newErrors.email="Please Enter your Mail Id"
//     }
//     if(!/^[0-9]{}10&/.test(formdata.mobile)){
//       newErrors.mobile="Mobile number must be 10 digits"
//     }
//     setError(newErrors)
//     return Object.keys(newErrors).length
//   }

//   function handlesubmit(event){
//     event.preventDefault()
//     if(Validation()){
//       alert("Form submitted successfully")
//       console.log(formdata);
//       setFormdata({
//         name:"",
//         password:"",
//         email:"",
//         mobile:""
//       })
      
//     }
//   }

//   return (
//     <>
//       <form onSubmit={handlesubmit}>
//         <label htmlFor="name">Name:</label>
//         <input
//           name="name"
//           value={formdata.name}
//           onChange={handlechange}
//           type="text"
//         />
//         <br /><br />

//         <label htmlFor="password">Password:</label>
//         <input
//           name="password"
//           value={formdata.password}
//           onChange={handlechange}
//           type="password"
//         />
//         <br /><br />

//         <label htmlFor="email">Email:</label>
//         <input
//           name="email"
//           value={formdata.email}
//           onChange={handlechange}
//           type="email"
//         />
//         <br /><br />

//         <label htmlFor="mobile">Mobile:</label>
//         <input
//           name="mobile"
//           value={formdata.mobile}
//           onChange={handlechange}
//           type="text"
//         />
//         <br /><br />

//         <button type="submit">Submit</button>
//       </form>
//     </>
//   );
// }

// export default Validation;






// ----------------------------------
import React, { useState } from 'react'

const Validation = () => {
    let [formdata, setFormdata] = useState({
        name: "",
        password: "",
        email: "",
        mobile: ""
    })

    let [errors, setErrors] = useState({})

    function handlechange(event) {
        let { name, value } = event.target

        setFormdata({
            ...formdata,
            [name]: value
        })
    }

    function validateform() {
        let newErrors = {}

        if (formdata.name === "") {
            newErrors.name = "Please Enter Your Name"
        }

        if (formdata.password.length < 6) {
            newErrors.password = "Password must be greater than 6 characters"
        }

        if (formdata.email === "") {
            newErrors.email = "Please Enter Your Mail Id"
        }

        if (!/^[0-9]{10}$/.test(formdata.mobile)) {
            newErrors.mobile = "Mobile number must be 10 digits"
        }

        setErrors(newErrors)

        return Object.keys(newErrors).length === 0
    }

    function handlesubmit(event) {
        event.preventDefault()

        if (validateform()) {
            console.log(formdata)
            alert("Form Submitted Successfully")
        }
    }

    return (
        <>
            <form onSubmit={handlesubmit}>
                <label htmlFor="">Name:</label>
                <input
                    name="name"
                    value={formdata.name}
                    onChange={handlechange}
                    type="text"
                />
                <p>{errors.name}</p>
                <br />

                <label htmlFor="">Password:</label>
                <input
                    name="password"
                    value={formdata.password}
                    onChange={handlechange}
                    type="text"
                />
                <p>{errors.password}</p>
                <br />

                <label htmlFor="">Email:</label>
                <input
                    name="email"
                    value={formdata.email}
                    onChange={handlechange}
                    type="text"
                />
                <p>{errors.email}</p>
                <br />

                <label htmlFor="">Mobile:</label>
                <input
                    name="mobile"
                    value={formdata.mobile}
                    onChange={handlechange}
                    type="text"
                />
                <p>{errors.mobile}</p>
                <br />

                <button type="submit">Submit</button>
            </form>
        </>
    )
}

export default Validation