import Hero from "../components/Hero";
import Navbar from "../components/Navbar"
import myImage from "../assets/1.jpg";
import Destination from "../components/Destination";
import Trip from "../components/Trip";
import Footer from "../components/Footer";

function Home() {
    return (
        <>
            <Navbar />
            <Hero
                cName="hero"
                heroImg={myImage}
                title="Your Journey Your Story"
                text="Choose Your Favourite Destination."
                buttontext="Travel Plan"
                url="/"
                btnClass="show"
            />
            <Destination />
            <Trip />
            <Footer />
        </>
    )
}

export default Home;