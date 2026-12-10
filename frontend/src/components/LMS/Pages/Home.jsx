import React from 'react'
import Navbar from '../components/Navbar.jsx'
import Bannar from '../components/bannar.jsx'
import HomeCourses from '../components/HomeCourses.jsx'
import Testimonial from '../components/Testimonial.jsx'


const Home = () => {
  return (
    <div>
      <Navbar />
      <Bannar />
      <HomeCourses />
      <Testimonial />
    </div>
  )
}

export default Home
