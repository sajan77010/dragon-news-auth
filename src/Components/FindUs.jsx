
import {FaFacebook, FaGoogle, FaInstagram,} from "react-icons/fa";
import swimming from "./../assets/swimming.png";

const FindUs = () => {
  return (
    <div>
      <h2 className="font-semibold pt-6 mb-3">Find Us On</h2>
      <div className="join flex join-vertical w-full">
        <button className="btn join-item justify-start">
            <FaFacebook></FaFacebook>Facebook
        </button>
        <button className="btn join-item justify-start">
            <FaGoogle></FaGoogle>Google
        </button>
        <button className="btn join-item justify-start">
            <FaInstagram></FaInstagram>Instagram
        </button>
      </div>

      <div >
        <h2 className="font-semibold pt-6 mb-3">Q Zone</h2>

        <img src={swimming} alt="" />
      </div>
    </div>
  );
};

export default FindUs;
