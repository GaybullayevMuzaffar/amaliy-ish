import "./PageNotFound.css";
import { Link } from "react-router-dom"
import notFoundImg from "../../assets/pageNotFoundImg.png";

function PageNoutFound() {
  return (
    <div className='notFound'>
      <img src={notFoundImg} alt="" />
      <h1>Oops! page not found</h1>
      <p>Ut consequat ac tortor eu vehicula. Aenean accumsan purus eros. Maecenas sagittis tortor at metus mollis</p>
      <button>
        <Link className='notFound-link' to="/">Back to Home</Link>
      </button>
    </div>
  )
}

export default PageNoutFound;