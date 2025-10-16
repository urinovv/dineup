import React from 'react';
import star from '../assets/icons/star.svg';
import play from '../assets/icons/play.svg';
import chat from '../assets/icons/chat.svg';
import {Link} from 'react-router-dom';
import {useLanguage} from "../context/LanguageContext.jsx";

function FourthBlock({refProp}) {

    const { language, translations } = useLanguage();

    return (
        <section ref={refProp} className="flex flex-col md:flex-row items-center justify-center w-[95%] md:w-[85%] h-auto md:h-screen md:py-0 py-10">
            <div className="flex w-full md:w-1/2 h-[400px] md:h-[85%] rounded-[80px] md:rounded-[100px] bg-guests overflow-hidden">
                <div className={"flex flex-col items-start justify-between w-full h-full p-8 md:p-14 bg-fourth object-cover"}>
                    <div className={"flex flex-row items-center justify-start w-full gap-3"}>
                        <img src={star} loading={"lazy"} decoding={"async"} alt="star"/>
                        <h1 className={"flex text-md md:text-2xl text-start text-gray-half font-inter"}>{translations[language].fourthBlockText1}</h1>
                    </div>
                    <div className={"flex flex-col items-start justify-center w-full gap-3"}>
                        <h1 className={"flex text-gray-half text-3xl md:text-6xl font-semibold font-inter leading-[55px] -tracking-[2.32px]"}>{translations[language].fourthBlockText3}</h1>
                        <p className={"flex text-md md:text-2xl text-start font-inter text-[#faf4e699]"}>{translations[language].fourthBlockText5}</p>
                    </div>
                    <button
                        className={"flex flex-row w-auto px-8 md:px-14 h-[60px] md:h-[100px] backdrop-blur gap-4 items-center justify-center bg-dark-half rounded-full border-[1.5px] border-[#faf4e699]"}>
                        <img src={play} loading={"lazy"} decoding={"async"} alt="play"/>
                        <p className={"flex text-gray-half text-[14px] md:text-[26px]"}>{translations[language].fourthBlockText7}</p>
                    </button>
                </div>
            </div>
            <div className="flex w-full md:w-1/2 h-[400px] md:h-[85%] rounded-[80px] md:rounded-[100px] bg-restaurants overflow-hidden">
                <div className={"flex flex-col items-start justify-between w-full h-full p-8 md:p-14 bg-fourth object-cover"}>
                    <div className={"flex flex-row items-center justify-start w-full gap-3"}>
                        <img src={star} loading={"lazy"} decoding={"async"} alt="star"/>
                        <h1 className={"flex text-md md:text-2xl text-start text-gray-half font-inter"}>{translations[language].fourthBlockText2}</h1>
                    </div>
                    <div className={"flex flex-col items-start justify-center w-full gap-3"}>
                        <h1 className={"flex text-gray-half text-3xl md:text-6xl font-semibold font-inter leading-[55px] -tracking-[2.32px]"}>{translations[language].fourthBlockText4}</h1>
                        <p className={"flex text-md md:text-2xl text-start font-inter text-[#faf4e699]"}>{translations[language].fourthBlockText6}</p>
                    </div>
                    <Link to={"https://t.me/xeoond"}
                          className={"flex flex-row w-auto px-8 md:px-14 h-[60px] md:h-[100px] backdrop-blur gap-4 items-center justify-center bg-dark-half rounded-full border-[1.5px] border-[#faf4e699]"}>
                        <img src={chat} loading={"lazy"} decoding={"async"} alt="play"/>
                        <p className={"flex text-gray-half text-[14px] md:text-[26px]"}>{translations[language].fourthBlockText8}</p>
                    </Link>
                </div>
            </div>
        </section>
    );
}

export default FourthBlock;