import "./About.css";
import { IoIosArrowForward } from "react-icons/io";

function About() {
  return (
    <div className='about'>
      <h2 className='about-title'>About us</h2>
      <p className='about-subtitle'>Home <IoIosArrowForward /> About</p>
    </div>
  )
}

export default About;