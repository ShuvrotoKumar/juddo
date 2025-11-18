import Hero from "../components/Hero";
import Services from "../components/Services";
import TopDestinations from "../components/TopDestinations";
import Booking from "../components/Booking";
import Testimonials from "../components/Testimonials";
import Brands from "../components/Brands";
import Newsletter from "../components/Newsletter";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <TopDestinations />
      <Booking />
      <Testimonials />
      <Brands />
      <Newsletter />
    </>
  );
}
