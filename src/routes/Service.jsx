import Hero from "../components/Hero";
import Navbar from "../components/Navbar"
import myImage from "../assets/service.jpg";
import Trip from "../components/Trip";
import Footer from "../components/Footer";

function Service() {
    return (
        <>
            <Navbar />
            <Hero
                cName="hero-rest"
                heroImg={myImage}
                title="Service"
                url="/service"
            />
            <Trip />
            <Footer />
        </>
    )
}

export default Service;