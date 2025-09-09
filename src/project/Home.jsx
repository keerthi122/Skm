import React from 'react'
import './skm.css';
import tour from '../assets/tour.png'
import { useNavigate } from "react-router-dom";
import About from './About';
import Airport from '../assets/Airport.jpg'
import cabs from '../assets/cabs.jpg'
import hour from '../assets/hour.jpg'
import driver from '../assets/driver.jpg'

function Skm() {
  const navi = useNavigate()
  return (
    <>
    {/* <div> 
      <marquee behavior="" direction="right">“Your Journey, Our Responsibility – 24/7 Service in Hosur”</marquee>
    </div> */}
   <h2> <b>“At SKM Tour and Travels, we provide affordable and comfortable taxi services in Hosur. <br /> From business ation rides, our 24/7 availability ensures a stress-free journey.”</b></h2>
  <div  className='pics4'>
    <h1>OUR SERVICES </h1>
  <div className='Airport'>
    <img src={Airport} alt=""style={{width:"300px", height : "250px" }} /> <br /><br />
    <p><b>AIR PORT PICKUP AND DROP</b></p>
    <button onClick={() => navi("/contact")}>BOOK NOW</button><br /><br />
  </div>
  <div className='Cabs'>
     <img src={cabs} alt=""style={{width:"300px", height : "250px" }} /><br /><br />
     <p><b>FROM BUSINESS TRIPS TO FAMILY TRIPS</b></p>
     <button onClick={() => navi("/contact")}>BOOK NOW</button><br /><br />
  </div>
  <div className='hour'>
    <img src={hour} alt="" style={{width:"300px", height : "250px"}}/><br /><br />
    <p><b>HOURLY TRAVEL PACKAGES</b></p>
    <button onClick={() => navi("/contact")}>BOOK NOW</button><br /><br />
  </div>
   <div className='driver'>
    <img src={driver} alt="" style={{width:"300px", height : "270px" }}/><br /><br />
    <p><b>EXPERIENCED ACTING DUTY DRIVERS</b></p>
    <button onClick={() => navi("/contact")}>BOOK NOW</button><br /><br />
  </div>
  </div> <hr />
  <div className='Home'>
      <ul>
        <li><b>AIRPORT PICKUP AND DROP</b></li>
        <p>(From Hosur to Kempegowda International Airport Bengaluru)</p>
        <li><b>OUTSTATION SERVICES</b></li>
        <p>(Outstation cab services from Hosur to any destination of your choice)</p>
        <li><b>HOURLY TRAVEL PACKAGES</b></li>
        <p>(Travel with flexible hourly packages)</p>
        <li><b>ACTING DUTY DRIVERS</b></li>
        <p>(Book trusted duty drivers whenever you need one)</p>
      </ul>
    </div>
   <button onClick={() => navi("/contact")}>CALL US</button><br /><br />

</>
  )
}
export default Skm
