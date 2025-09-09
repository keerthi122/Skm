import React, { useState } from 'react'
import './skm.css';

function Contact() {
    const [name , setName ]= useState("")
    const [number , setNumber]= useState()
  return (
    <>
    <div className='Contact'><br />
    <input type="text" placeholder='ENTER  NAME' value={name} onChange={(e) => setName(e.target.value)}  /> <br /> <br />
    <input type="text" placeholder='ENTER PHONE NUMBER' value={number} onChange={(e) => setNumber(e.target.value)}/> <br /> <br />
    <button>SUBMIT</button>

    <div className='Contact1'>
        <h1>CONTACT US</h1>
        <p><b>PHONE:9380079072 EMAIL: skmtourshosur@gmail.com</b></p>
        <h3>ADDRESS : LAL, MOOKANDAPALLI HOSUR - 635126</h3>
    </div><br />
    </div>
    </>
  )
}

export default Contact
