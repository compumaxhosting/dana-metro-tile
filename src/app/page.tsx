import About from "@/components/home-page-components/About";
import HomeIntro from "@/components/home-page-components/HomeIntro";
import BreadCrumb from "@/components/layout/BreadCrumb";
import Disciplines from "@/components/home-page-components/Disciplines";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import Hero from "@/components/home-page-components/Hero";
import PortfolioHome from "@/components/home-page-components/PortfolioHome";
import WhyChooseMetro from "@/components/home-page-components/WhyChooseMetro";
import ServiceAreasHome from "@/components/home-page-components/ServiceAreasHome";
import Testimonial from "@/components/home-page-components/Testimonial";
import FaqHome from "@/components/home-page-components/FaqHome";
import Topbar from "@/components/layout/Topbar";
import Blogs from "@/components/home-page-components/BlogsHome";
import BlogsHome from "@/components/home-page-components/BlogsHome";
import MobileContactEasy from "@/components/layout/MobileContactEasy";
import { IoPlayBackOutline } from "react-icons/io5";
import BackToTopButton from "@/components/layout/BackToTopButton";

export default function Home() {
  return (
    <>
    <Topbar/>
    <Header />
    <Hero />
    <HomeIntro />
    <About />
    <Disciplines />
    <PortfolioHome />
    <WhyChooseMetro />
    <ServiceAreasHome />
    <Testimonial />
    <FaqHome />
    <BlogsHome />
    <BreadCrumb
      animateOnScroll
  label="BEGIN"
  title="Shape your next"
  highlight="room."
  primaryButton={{
    text: "BOOK A CONSULTATION",
    href: "/contact",
  }}
  secondaryButton={{
    text: "SEE THE WORK",
    href: "/gallery",
  }}
/>
<MobileContactEasy />
<BackToTopButton />
    <Footer/>
    </>
  );
}
