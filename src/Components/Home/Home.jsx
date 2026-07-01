import "./Home.css";
import { PiBowlFood } from "react-icons/pi";
import { IoIosArrowForward } from "react-icons/io";
import homeImg from "../../assets/homeImg.png";

function Home() {
  return (
    <div className='home'>
      <div className="home-left">
        <h1 className='home-title'>
          Good Food Choices are good investments.
        </h1>
        <p className='home-subtitle'>
          Lorem ipsum dolor sit amet consectetur. Urna eu amet laoreet nisl. Amet pellentesque quam lobortis metus et. Consequat at mauris lacus sed blandit purus proin. Nunc lacus vivamus tortor bibendum est habitant ut mattis vivamus.
        </p>
        <div className="home-buttons">
          <button className='home-btn1'>Order Now <PiBowlFood /></button>
          <button className='home-btn2'>Order Now <IoIosArrowForward /></button>
        </div>
      </div>

      <div className="home-right">
        <img src={homeImg} alt="" />
      </div>
    </div>
  )
}

export default Home;