import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App



// function App() {
//   const [isChecked, setisChecked] = useState(false)
//   const handleChange = (e) => {
//     setisChecked(e.target.checked);
//   };

//   return (
//     <div>
//       {console.log(isChecked)}
//       <input type ="checkbox"
//       checked = {isChecked}
//       onChange = {handleChange}
//       />
//       <label>Agree to terms</label>
//       <h2>Result : {isChecked ? "check" :"Not check"}</h2>
//     </div>
//   )  
// }

// export default App;

//------------------------------------------------------------------------------------------------


//  import React, { useState} from 'react';

// function App() {
//   // Initial state with multiple fields
//   const [formData, setFormData] = useState({
//     firstName: '',
//     lastName: '',
//     email: ''
//   });

//   // Handle change function to update state for each input field
//   const handleChange = (e) => {
//     // console.log(e);
    
//     const { name, value } = e.target;
//     setFormData({
//       ...formData, // firstName: 'neha',lastName: 'arora', email: 'neha@gmail.com'
//       [name]: value // Update the specific field dynamically
//     });
//   };

//   // Handle submit (for demonstration purposes)
//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log(formData);
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       <label>
//         First Name:
//         <input
//           type="text"
//           name="firstName"
//           value={formData.firstName}
//           onChange={handleChange}
//         />
//       </label>
//       <br />
//       <label>
//         Last Name:
//         <input
//           type="text"
//           name="lastName"
//           value={formData.lastName}
//           onChange={handleChange}
//         />
//       </label>
//       <br />
//       <label>
//         Email:
//         <input
//           type="email"
//           name="email"
//           value={formData.email}
//           onChange={handleChange}
//         />
//       </label>
//       <br />
//       <button type="Reset">Reset</button>
//       {/* <button type="Submit">Submit</button> */}

//     </form>
//   );
// }

// export default App;
