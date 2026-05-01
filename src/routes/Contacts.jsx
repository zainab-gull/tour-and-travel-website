import Hero from "../components/Hero";
import Navbar from "../components/Navbar"
import myImage from "../assets/3.jpg";
import ConatactForm from "../components/ContactForm";
import Footer from "../components/Footer";

function Contacts() {
    return (
        <>
            <Navbar />
            <Hero
                cName="hero-rest"
                heroImg={myImage}
                title="Contacts"
                url="/contacts"
            />
            <ConatactForm />
            <Footer />
        </>
    )
}

export default Contacts;