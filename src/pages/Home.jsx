import React from 'react'
import video from '../assets/homevideo.mp4'
import { Link } from 'react-router-dom'

function Home() {
  return (
    <section className='home'>
      <div className='overlay'></div>
      <video autoPlay loop muted src={video} type="homevideo/mp4" style={{width:"100%" , height:"100%" , objectFit:"cover"}}></video>
      <div className='content'>
        <p className='fw-bold'>Escape. <span className='ms-2'>Explore. </span> <span className='ms-2'>Experience</span></p>
        <p className='fs-1 fw-bold'>Your perfect trip begins with us</p>
        <div className='mt-5'>
        <Link to="/discover" className='homelink fw-bold '>Discover Trip</Link>
        </div>
      </div>
    </section>
  )
}

export default Home