import React from 'react';
import firstStep from '../assets/images/step_1.svg';
import secondStep from '../assets/images/step_2.svg';
import thirdStep from '../assets/images/step_3.svg';
import {useLanguage} from "../context/LanguageContext.jsx";

function SecondBlock() {

    const {language, translations} = useLanguage();

    return (
        <section
            className={"flex w-[95%] md:w-[85%] h-auto md:h-[80vh] bg-toBottom border-[5px] rounded-[60px] md:rounded-[110px] border-[#1c1918] overflow-hidden md:mb-0 mb-40"}>
            <div
                className="flex flex-col items-center justify-center w-full h-full px-[20px] md:px-[60px] pt-[50px] pb-[40px] md:py-[50px] gap-4 md:gap-14 bg-blur object-cover">
                <div className={"flex flex-col md:flex-row items-start md:items-center justify-center md:justify-between w-full"}>
                    <h1 className={"flex text-[38px] text-start md:text-6xl leading-none md:leading-[55px] -tracking-[2.32px] font-medium font-inter text-gray-half"}>{translations[language].secondBlockText1}</h1>
                    <h1 className={"flex text-[34px] md:text-6xl leading-none md:leading-[55px] -tracking-[2.32px] font-medium font-inter text-[#faf4e680]"}>{translations[language].secondBlockText2}</h1>
                </div>
                <div className="flex flex-col md:flex-row items-center justify-center w-full gap-6">
                    <div className={"flex flex-col items-center justify-between gap-4 md:gap-6 md:w-auto w-full"}>
                        <img src={firstStep} loading={"lazy"} draggable={"false"} decoding={"async"} alt="step"
                             className={"w-full md:w-90"}/>
                        <p className={"text-2xl text-gray-half"}>{translations[language].secondBlockText3}</p>
                    </div>
                    <div className={"flex flex-col items-center justify-between gap-4 md:gap-6 md:w-auto w-full"}>
                        <img src={secondStep} loading={"lazy"} draggable={"false"} decoding={"async"} alt="step" className={"w-full md:w-90"}/>
                        <p className={"text-2xl text-gray-half"}>{translations[language].secondBlockText4}</p>
                    </div>
                    <div className={"flex flex-col items-center justify-between gap-4 md:gap-6 md:w-auto w-full"}>
                        <img src={thirdStep} loading={"lazy"} draggable={"false"} decoding={"async"} alt="step" className={"w-full md:w-90"}/>
                        <p className={"text-2xl text-gray-half"}>{translations[language].secondBlockText5}</p>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default SecondBlock;