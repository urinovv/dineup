import React from 'react';
import heroImg from '../assets/icons/hero-img.svg';
import star from '../assets/icons/star.svg';
import play from '../assets/icons/play.svg';
import {useLanguage} from "../context/LanguageContext.jsx";

function HeroSection() {

    const {language, translations} = useLanguage();

    return (
        <section className={"hero flex flex-col md:flex-row items-center justify-start md:justify-center md:w-[85%] w-[95%] h-auto md:h-[90vh] pb-24 md:pb-0"}>
            <div className={"hero-top flex md:hidden w-full md:w-1/2 h-[400px] md:min-h-full rounded-[70px] overflow-hidden relative"} style={{
                backgroundImage: `url(${heroImg})`,
                backgroundRepeat: "no-repeat",
                backgroundPosition: "center",
                backgroundSize: "cover"
            }}/>
            <div
                className={"hero-desc flex flex-col items-center justify-between w-full md:w-1/2 h-[380px] md:min-h-full rounded-[50px] md:rounded-[100px] overflow-hidden bg-toBottom text-white shadow-[0_0_40px_rgba(0,0,0,0.6)]"}>
                <div
                    className={"flex flex-col items-start md:items-center justify-between w-full h-full backdrop-blur-[200px] bg-transparent p-[20px] md:p-[50px]"}>
                    <div className={"flex flex-row w-full gap-3"}>
                        <img src={star} loading={"lazy"} decoding={"async"} alt="star" className={"w-8 h-8"}/>
                        <p className={"flex text-[18px] md:text-[26px] text-gray-half"}>{translations[language].heroText1}</p>
                    </div>
                    <div className={"flex flex-col w-full"}>
                        <h1 className={"flex text-3xl md:text-6xl text-start font-medium -leading-10 md:leading-[55px] -tracking-[2.32px] font-inter text-gray-half mb-5"}>{translations[language].heroText2}</h1>
                        <p className={"flex font-normal md:text-2xl text-[18px] md:leading-[1.5] leading-2 text-start font-inter"}
                           style={{color: "rgba(250, 244, 230, .6)"}}>{translations[language].heroText3}</p>
                    </div>
                    <button
                        className={"flex flex-row w-full px-7 md:px-14 text-start h-[60px] md:h-[100px] backdrop-blur gap-4 items-center justify-center bg-dark-half rounded-full"}>
                        <img src={play} loading={"lazy"} decoding={"async"} alt="play"/>
                        <p className={"flex text-gray-half text-[16px] md:text-[26px] leading-none -tracking-[0.9px]"}>{translations[language].heroText4}</p>
                    </button>
                </div>
            </div>
            <div className={"hero-bottom hidden md:flex w-full md:w-1/2 h-1/2 md:min-h-full rounded-[100px] overflow-hidden relative"} style={{
                backgroundImage: `url(${heroImg})`,
                backgroundRepeat: "no-repeat",
                backgroundPosition: "center",
                backgroundSize: "cover"
            }}/>
        </section>
    );
}

export default HeroSection;