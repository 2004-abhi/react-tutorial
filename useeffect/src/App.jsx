// import React,{useEffect,useState} from 'react'

// const App = () => {
//   let[count,setcount]=useState(0)
//     useEffect(()=>{
//       console.log("useeffect executed");
      
//     },[count])
//     function handlechange(){
//       setcount(count+1)
//     }
//   return (
//     <div><p>Count:{count}</p>
//         <button onClick={handlechange} >Increment</button>
//     </div>
//   )
// }
// export default App

//------------------------------------------------------------------------------------------

// import React, { useEffect, useState } from 'react'

// const App = () => {
//   let[count,setCount]=useState(0)
//   useEffect(()=>{
//     console.log("useEffect executed");
//   }, [count])

//   function handlechange() {
//         setCount(count + 1);
//     }
  
//   return (
//     <div>
//         <p>Count: {count}</p>
//         <button onClick={handlechange}>Increment</button>
//     </div>
//   )
// }

// export default App

//-----------------------------------------------------------------------------------------

// import React, { useEffect, useState } from 'react';

// const App = () => {
//     let [value, setvalue] = useState([]);

//     useEffect(() => {
//         let promise1 = fetch("https://fakestoreapi.com/users");

//         promise1.then((response) => {
//             let promise2 = response.json();

//             promise2.then((data) => {
//                 console.log(data);
//                 setvalue(data);
//             });
//         })
//         .catch((error) => {
//             console.log(error);
//         });
//     }, []);

//     return (
//         <div>
//             <h2>Calling an Api</h2>
//             {value.map((ele)=>{
//               console.log(ele);
//               return(
//                 <div>
//                   <p>Username:{ele.username}</p>
//                   <p>Password: {ele.password}</p>
//                   <p>Email: {ele.email}</p>
//                   <hr />
//                 </div>
//               )
//             })}
            
//         </div>
//     );
// };

// export default App;


//------------------------------------------
import React, { useEffect } from 'react'

const App = () => {
  useEffect(()=>{
    document.title="Rima"
  },[])
  return (
    <div>
      <p>Changing Document Title using useEffect</p>
    </div>
  )
}

export default App