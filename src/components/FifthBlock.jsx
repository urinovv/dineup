import React from 'react';
import star from '../assets/icons/star.svg';
import googlePlay from '../assets/images/Google.svg';
import appStore from '../assets/images/app_store.svg';
import {useLanguage} from "../context/LanguageContext.jsx";

function FifthBlock() {

    const { language, translations } = useLanguage();

    return (
        <section className={"flex flex-col md:flex-row items-start justify-between w-[95%] md:w-[85%] h-auto md:h-[75vh] md:h-[60vh] pt-12 pb-24"}>
            <h1 className={"flex text-4xl md:text-6xl text-gray-half font-medium leading-none md:leading-[55px] -tracking-[2.32px] text-start w-1/2 md:w-[25%] font-inter"}>{translations[language].fifthBlockText1}</h1>
            <div className={"flex flex-col items-start justify-start gap-5 w-full md:w-[60%] h-full md:pl-0 pl-10 md:pt-0 pt-5"}>
                <div className={"flex flex-row items-center justify-start relative"}>
                    <img src={star} loading={"lazy"} decoding={"async"} alt="" className={"absolute tranform -translate-x-10 translate-y-0"}/>
                    <p className={"flex text-xl md:text-2xl font-inter text-gray-half text-start"}>{translations[language].fifthBlockText2}.</p>
                </div>
                <p className={"flex text-[18px] md:text-2xl font-inter text-[#faf4e699] text-start leading-none"}>{translations[language].fifthBlockText3}</p>
                <p className={"flex text-[18px] md:text-2xl font-inter text-gray-half text-start"}>{translations[language].fifthBlockText4}</p>
                <div className={"flex flex-row items-center justify-start gap-2"}>
                    <button className={"flex outline-none"} title={"Coming Soon"}>
                        <img src={googlePlay} loading={"lazy"} decoding={"async"} draggable={"false"} alt="google"/>
                    </button>
                    <button className={"flex outline-none"} title={"Coming Soon"}>
                        <img src={appStore} loading={"lazy"} decoding={"async"} draggable={"false"} alt="appstore"/>
                    </button>
                </div>
            </div>
        </section>
    );
}

export default FifthBlock;