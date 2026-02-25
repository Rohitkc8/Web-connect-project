import { useState,useEffect } from "react";
import Navbar from "./Navbar";
function Devinfo() {
  return (
    <>
    <Navbar/>
 <div class="developer-form">
  <h1>Enter Details</h1>

    <label for="name">Enter your name:</label>
  <input
    type="text"
    id="name"
    name="name"
    placeholder="Your full name"
  />

  <label for="experience">Experience (in years):</label>
  <input
    type="number"
    id="experience"
    name="experience"
    placeholder="e.g. 2"
  />
  <label for="Skill">Skills:</label>
  <input
    type="text"
    id="skill"
    name="skill"
    placeholder="Enter a skills"
  />

  <label for="github">GitHub Profile Link:</label>
  <input
    type="url"
    id="github"
    name="github"
    placeholder="https://github.com/username"
  />

  <label for="availability">Availability:</label>
  <select id="availability" name="availability">
    <option value="">Select availability</option>
    <option value="full-time">Full Time</option>
    <option value="part-time">Part Time</option>
    <option value="freelance">Freelance</option>
  </select>

  <button type="submit">Submit</button>
</div>
</>

  );
} 

export default Devinfo;