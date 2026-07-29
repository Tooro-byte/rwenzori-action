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
      <section id="home">
        <Hero />
      </section>

      <section id="about">
        <About />
      </section>

      <section id="activities">
        <Activities />
      </section>

      <section id="programs">
        <ProgramsSlider />
      </section>

      <section id="impact">
        <ImpactStats />
      </section>

      <section id="membership">
        <Membership />
      </section>

      <section id="partners">
        <Partners />
      </section>

      <section id="donate">
        <Donors />
      </section>

      <section id="volunteer">
        <Volunteer />
      </section>
    </>
  );
}