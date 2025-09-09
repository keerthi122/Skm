import React from 'react'
import './skm.css';
import dzire from '../assets/dzire.png'
import innova from '../assets/innova.png'
import indica from '../assets/indica.png'

function About() {
  return (
    <>
    <div className='about'>
    <p>At SRM Tours and Travels, we are proud to be recognized as one of the best taxi services in Hosur, dedicated to providing safe, comfortable, and affordable travel solutions. Whether you are heading to the airport, planning an outstation trip, or simply need a car for a few hours within the city, we provide a wide variety of well-maintained vehicles to suit every requirement and budget. <br /><br />

Our services are designed to make every journey stress-free. From short city rides to long-distance trips, our professional drivers ensure punctuality, safety, and courteous service at all times. For those who prefer to use their own car, we also provide highly reliable acting duty drivers in Hosur, available anytime. <br /><br />

With our 24/7 taxi service in Hosur, you never have to worry about time. Day or night, we are always ready to serve you with quick booking, transparent pricing, and a hassle-free travel experience. <br /><br />

At SRM Tours and Travels, customer satisfaction is our top priority. Our growing reputation as a trusted cab service in Hosur comes from our focus on comfort, reliability, and affordability. Whether it’s a family trip, business travel, airport transfer, or emergency ride, you can count on us to take you to your destination with complete peace of mind. <br /><br />

Choose SRM Tours and Travels – Hosur’s most reliable taxi and travel service, where every ride is not just a trip, but a smooth and memorable journey.</p>
   </div>
   <h1></h1>
   <div className='dzire'>
    <img src={dzire} alt="" />
    <h1>SEDAN</h1>
   </div>
   <div className='innova'>
    <img src={innova} alt="" />
    <h1>XUV</h1>
   </div>
   <div className='indica'>
    <img src={indica} alt="" />
    <h1>HATCHBACK</h1>
   </div>
    </>
  )
}

export default About
