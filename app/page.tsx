import { Slider } from "@mui/material";
import Facilities from "./components/Facilities";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Rooms from "./components/Rooms";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
    <Navbar />
    <Hero />
    <Facilities />
    <Rooms />
    <Testimonials />
    <Footer />
    </>
  )
}
