import React from 'react';
import star from '../assets/icons/star.svg';
import { useLanguage } from "../context/LanguageContext.jsx";

function FirstBlock() {

    const { language, translations } = useLanguage();

    return (
        <section className="flex flex-col md:flex-row items-start justify-between w-[95%] md:w-[85%] h-auto py-20 pt-0 md:py-28">
            <div className="flex w-full md:w-[25%] h-auto md:h-full">
                <h1 className={"flex text-[34px] md:text-6xl text-gray-half text-start font-medium leading-[30px] md:leading-[55px] -tracking-[2.32px] font-inter"}>{translations[language].firstBlockText1}</h1>
            </div>
            <div className="flex flex-col items-center md:items-start justify-end md:justify-start w-full md:w-[62%] h-auto md:h-full gap-5 pt-10 md:pt-0 pl-10 md:pl-0">
                <p className={"flex text-[#faf4e699] text-start text-[18px] md:text-2xl font-inter leading-[24px]"}>{translations[language].firstBlockText2}</p>
                <div className={"relative"}>
                    <p className={"flex text-gray-half text-start text-[18px] md:text-2xl font-inter leading-[24px]"}>{translations[language].firstBlockText3}</p>
                    <img src={star} loading={"lazy"} decoding={"async"} alt="star" className={"absolute -left-10 top-2"}/>
                </div>
                <p className={"flex text-[#faf4e699] text-start text-[18px] md:text-2xl font-inter leading-[24px]"}>{translations[language].firstBlockText4}</p>
            </div>
        </section>
    );
}

export default FirstBlock;