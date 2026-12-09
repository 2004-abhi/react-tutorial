// import React from 'react'
// import India from './India'
// const App = () => {
//   let product="Make Up"
//   return (
//     <div>
//       <India data={product}/>
//     </div>
//   )
// }

// export default App

import React from 'react'
import Nav from './shopzone/Nav'
import "/src/App.css"
const App = () => {
  let count = 6;
  return (
    <div>
      <Nav data={count}/>
    </div>
  )
}

export default App