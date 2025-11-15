//import Navbar from "../components/Navbar";
//import Hero from "../components/Hero";

import Navbar from "./component/Navbar";
import Hero from "./component/hero";

export default function Home() {
  return (
    <div className="bg-[#020617] w-full min-h-screen m-0 p-0 overflow-x-hidden">
      <Navbar />
      <Hero />
    </div>
  );
}
