import img from "./assets/15.jpg";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  return (
    <header className="home">
      <div className="logo">
        <img src={img} id="im" alt="Logo" />
        <h1 className="top">Web-Connect</h1>
      </div>

      <nav className="but">
        <button onClick={() => navigate("/")}>HOME</button>
        <button onClick={() => navigate("/about")}>ABOUT</button>
        <button onClick={() => navigate("/login")}>LOGIN</button>
      </nav>
    </header>
  );
}

export default Navbar;
