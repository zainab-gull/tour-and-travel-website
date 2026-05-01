import Hero from "../components/Hero";
import Navbar from "../components/Navbar"
import myImage from "../assets/2.jpg";
import AboutUs from "../components/AboutUs";
import Footer from "../components/Footer";

function About() {
    return (
        <>
            <Navbar />
            <Hero
                cName="hero-rest"
                heroImg={myImage}
                title="About"
                url="/about"
            />
            <AboutUs />
            <Footer />
        </>
    )
}

export default About;