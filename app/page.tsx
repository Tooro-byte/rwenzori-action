import Hero from "./sections/Hero";
import About from "./sections/About";
import Activities from "./sections/Activities";
import ProgramsSlider from "./sections/ProgramsSlider";
import ImpactStats from "./sections/ImpactStats";
import Membership from "./sections/Membership";
import Partners from "./sections/Partners";
import Donors from "./sections/Donors";
import Volunteer from "./sections/Volunteer";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Activities />
      <ProgramsSlider />
      <ImpactStats />
      <Membership />
      <Partners />
      <Donors />
      <Volunteer />
    </>
  );
}