import './App.css';
import AppNavbar from "./components/AppNavbar.jsx";
import HeroSection from "./components/HeroSection.jsx";
import FirstBlock from "./components/FirstBlock.jsx";
import SecondBlock from "./components/SecondBlock.jsx";
import ThirdBlock from "./components/ThirdBlock.jsx";
import {useRef} from "react";
import FourthBlock from "./components/FourthBlock.jsx";
import FifthBlock from "./components/FifthBlock.jsx";
import SixthBlock from "./components/SixthBlock.jsx";
import Footer from "./components/Footer.jsx";

function App() {

    const sectionRef = useRef(null);
    const fourthRef = useRef(null);

    const scrollToSection = () => {
        sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    const scrollToFourth = () => {
        fourthRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    return (
        <div className="App flex flex-col items-center justify-center">
            <AppNavbar onScrollClick={scrollToSection} scrollToFourth={scrollToFourth} />
            <HeroSection />
            <FirstBlock />
            <SecondBlock />
            <ThirdBlock refProp={sectionRef} />
            <FourthBlock refProp={fourthRef} />
            <FifthBlock />
            <SixthBlock />
            <Footer />
        </div>
    );
}

export default App;
