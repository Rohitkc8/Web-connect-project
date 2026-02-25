import Navbar from "./Navbar";

function Clientpage(){
    return(
        <>
        <Navbar/>
         <div className="client-form">
        <h1>Client Requirements</h1>

        <input type="text" placeholder="Your Name" />
        <input type="email" placeholder="Email Address" />

        <label>Website Purpose</label>
        <select>
          <option value="">Select</option>
          <option>Business</option>
          <option>Personal</option>
          <option>Portfolio</option>
          <option>Startup</option>
        </select>

        <label>Website Type</label>
        <select>
          <option value="">Select</option>
          <option>Static Website</option>
          <option>Dynamic Website</option>
          <option>E-commerce</option>
          <option>Portfolio</option>
        </select>

        <input type="number" placeholder="Number of Pages" />

        <input type="text" placeholder="Required Features (login, payment, etc.)" />

        <input type="number" placeholder="Expected Budget (₹)" />

        <input type="number" placeholder="Delivery Time (days)" />

        <button>Submit</button>
      </div>
    </>
  );
}

export default Clientpage;