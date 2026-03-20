import React from 'react'
import {Link} from 'react-router-dom'
import paris from '../assets/paris.avif'
import maldives from '../assets/maldives.avif'
import dubai from '../assets/dubai.webp'
import rome from '../assets/rome.jpg'
import bali from '../assets/bali.jpg'
import london from '../assets/london.webp'
import kerala from '../assets/kerala.jpg'
import singapore from '../assets/singapore.jpg'
import tokyo from '../assets/tokyo.webp'
import goa from '../assets/goa.jpg'
import newyork from '../assets/newyork.webp'
import kashmir from '../assets/kashmir.jpg'
import switzerland from '../assets/switzerland.jpg'
import ooty from '../assets/ooty.webp'
import srilanka from '../assets/srilanka.jpg'
import munnar from '../assets/munnar.jpg'
import lakshadweep from '../assets/lakshadweep.jpg'
import australia from '../assets/australia.jpg'
import thailand from '../assets/thailand.avif'
import africa from '../assets/africa.jpg'
import malaysia from '../assets/malaysia.jpg'

function DiscoverTrip() {
  const packages = [
  {
    id: 1,
    name: "Paris",
    image: paris,
    description: "Explore the city of lights.",
    price: "₹1,20,000",
    days:"6 Days 5 Nights"
  },
  {
    id: 2,
    name: "Maldives",
    image: maldives,
    description: "Relax on crystal clear beaches.",
    price: "₹95,000",
    days:"4 Days 3 Nights"
  },
  {
    id: 3,
    name: "Dubai",
    image: dubai,
    description: "Experience the future in the desert.",
    price: "₹50,000",
    days:"5 Days 4 Nights"
  },
  {
    id: 4,
    name: "Rome",
    image: rome,
    description: "Walk through history, one step at a time.",
    price: "₹200,000",
    days:"7 Days 6 Nights"
  },
  {
    id: 5,
    name: "Bali",
    image: bali,
    description: "Find your soul in paradise.",
    price: "₹60,000",
    days:"5 Days 4 Nights"
  },
  {
    id: 6,
    name: "London",
    image: london,
    description: "Timeless charm meets modern life.",
    price: "₹110,000",
    days:"7 Days 6 Nights"
  },
  {
    id: 7,
    name: "Kerala",
    image: kerala,
    description: "God's Own Country awaits you.",
    price: "₹35,000",
    days:"6 Days 5 Nights"
  },
  {
    id: 8,
    name: "Singapore",
    image: singapore,
    description: "A perfect blend of nature and innovation.",
    price: "₹70,000",
    days:"6 Days 5 Nights"
  },
  {
    id: 9,
    name: "Tokyo",
    image: tokyo,
    description: "Tradition meets tomorrow.",
    price: "₹150,000",
    days:"5 Days 4 Nights"
  },
  {
    id: 10,
    name: "Goa",
    image: goa,
    description: "Sun, sand, and endless vibes.",
    price: "₹25,000",
    days:"4 Days 3 Nights"
  },
{
    id: 11,
    name: "Newyork City",
    image: newyork,
    description: "The city that never sleeps.",
    price: "₹230,000",
    days:"8 Days 7 Nights"
  },
{
    id: 12,
    name: "Kashmir",
    image: kashmir,
    description: "Paradise on Earth.",
    price: "₹55,000",
    days:"4 Days 5 Nights"
  },
{
    id: 13,
    name: "Switzerland",
    image: switzerland,
    description: "Heaven on Earth for nature lovers.",
    price: "₹300,000",
    days:"9 Days 8 Nights"
  },
 {
    id: 14,
    name: "Ooty",
    image: ooty,
    description: "Breathe in the misty magic.",
    price: "₹20,000",
    days:"4 Days 3 Nights"
  },
  {
    id: 15,
    name: "Srilanka",
    image: srilanka,
    description: "The Pearl of the Indian Ocean.",
    price: "₹60,000",
    days:"6 Days 5 Nights"
  }, 
{
    id: 16,
    name: "Munnar",
    image: munnar,
    description: "Green hills, endless peace.",
    price: "₹20,000",
    days:"3 Days 2 Nights"
  }, 
{
    id: 17,
    name: "Lakshadweep",
    image: lakshadweep,
    description: "Where the Ocean Whispers Peace.",
    price: "₹45,000",
    days:"5 Days 4 Nights"
  }, 
{
    id: 18,
    name: "Australia",
    image: australia,
    description: "Where Adventure Meets the Wild.",
    price: "₹350,000",
    days:"9 Days 8 Nights"
  },
{
    id: 19,
    name: "Thailand",
    image: thailand,
    description: "Where Smiles Meet Paradise.",
    price: "₹100,000",
    days:"6 Days 5 Nights"
  },
{
    id: 20,
    name: "South Africa",
    image: africa,
    description: "Discover the Soul of South Africa.",
    price: "₹170,000",
    days:"7 Days 6 Nights"
  },
{
    id: 21,
    name: "Malaysia",
    image: malaysia,
    description: "Experience Asia in One Destination.",
    price: "₹45,000",
    days:"5 Days 6 Nights"
  }


];
  return (
    <div>
      <div className="d-flex flex-wrap mt-5 px-5" style={{gap:"20px" }}>
      {packages.map((pkg) => (
        <div key={pkg.id} className="card" style={{color:"rgb(47,106,127)"}}>
          <img src={pkg.image} alt={pkg.name} />
          <h2 className='mt-3'>{pkg.name}</h2>
          <p>{pkg.description}</p>
          <div className='d-flex justify-content-between px-2'>
            <p>{pkg.days}</p>
          <p>{pkg.price} / head</p>
          </div>

          <Link to='/book' state={{ package: pkg }} className="book-btn booklink">
            Book Now
          </Link>
        </div>
      ))}
    </div>
    </div>
  )
}

export default DiscoverTrip
