import img from "./assets/15.jpg";
import { useNavigate } from "react-router-dom";
import Devinfo from "./Devinfo";
import clientpage from "./Clientpage";
import Navbar from "./Navbar";

function Homepage() {
  const navigate = useNavigate();
  return (
    <>
    <Navbar/>
 
      <div className="fp">
        <h1>Get your Website Build Smarter</h1>
        <h2>AI-driven pricing and developer matching for users</h2>
        <div>
          <button onClick={()=> navigate('/clientpage')}>I Need a Website</button>
          <button onClick={()=> navigate('/devinfo')}>I am a Developer</button>
        </div>
      </div>
    </>
  );
}

export default Homepage;