import React from 'react'
import { useNavigate } from 'react-router-dom'

const About = () => {
    let navigate1= useNavigate()
    let navigate2= useNavigate()
    function f1(){
        navigate1("/contact")
    }
    function f2(){
        navigate2("/")
    }
  return (
    <div>
        <h1>Welcome to About Page</h1>
        <button onClick={f1}>Go to Contact</button>
        <button onClick={f2}>Go to Home</button>
    </div>
  )
}

export default About