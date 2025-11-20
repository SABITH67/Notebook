import { useState } from "react";


import img3 from "./assets/Screenshot 2025-10-09 134716.png";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import NoteBook from "./components/NoteBook";
import Client from "./components/Client";
import Month from "./components/Month";

function App() {
  return (
    <div className="font-sans">
      {/* 🌐 NAVBAR */}
      <div className="bg-gray-300">

        <Navbar />
        {/* HERO SECTION */}

      </div>
      <Hero/>

      {/* 🏷️ CATEGORIES */}
     <Categories/>

      {/* 💎 WHY OUR NOTEBOOKS */}
      <NoteBook/>
      {/* 💬 CLIENT REVIEWS */}
      <Client/>

      {/* 🏆 PRODUCT OF THE MONTH */}
      <Month/>
    </div>
  );
}

export default App;
