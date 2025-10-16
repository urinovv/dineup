import React from 'react';
import Logo from "../assets/icons/Logo.svg";
import foodIcons from "../mock-data/FoodIcons";
import {useLanguage} from "../context/LanguageContext.jsx";

function ThirdBlock({ refProp }) {

    const { language, translations } = useLanguage();

    const randomIndex = Math.floor(Math.random() * foodIcons.length);
    const selectedIcon = foodIcons[randomIndex];
    const selectedIcon2 = foodIcons[randomIndex + 1];

    const thirdBlockMain = [
        {
            id: 1,
            icon: '📱',
            title: `${translations[language].thirdBlockText2}`,
            text: `${translations[language].thirdBlockText7}`
        },
        {
            id: 2,
            icon: '⏱️',
            title: `${translations[language].thirdBlockText3}`,
            text: `${translations[language].thirdBlockText8}`
        },
        {
            id: 3,
            icon: '📍',
            title: `${translations[language].thirdBlockText4}`,
            text: `${translations[language].thirdBlockText9}`
        },
        {
            id: 4,
            icon: '🍴',
            title: `${translations[language].thirdBlockText5}`,
            text: `${translations[language].thirdBlockText10}`
        },
        {
            id: 5,
            icon: '💬',
            title: `${translations[language].thirdBlockText6}`,
            text: `${translations[language].thirdBlockText11}`
        },
    ]

    return (
        <section ref={refProp} className="flex flex-col items-center justify-evenly w-[95%] md:w-[85%] h-auto md:h-[100vh] pb-12 md:pb-32 md:pt-32 pt-0 gap-0 md:gap-10">
            <div className="flex flex-row items-center justify-between w-full">
                <h1 className={"flex text-4xl md:text-6xl font-medium leading-none md:leading-[55px] -tracking-[2.32px] font-inter text-gray-half w-[50%] md:w-[30%] text-start"}>{translations[language].thirdBlockText1}</h1>
                <div className={"hidden md:flex flex-row"}>
                    <div className={"flex w-[100px] h-[100px] p-7 bg-dark-half rounded-full items-center justify-center text-5xl"}>{selectedIcon}</div>
                    <div className={"flex w-[100px] h-[100px] p-7 bg-dark-half rounded-full items-center justify-center text-5xl"}>{selectedIcon2}</div>
                    <div className={"flex w-[100px] h-[100px] p-7 bg-dark-half rounded-full items-center justify-center"}>
                        <img src={Logo} alt="logo" loading="lazy" decoding={"async"} />
                    </div>
                </div>
            </div>

            <div className="flex md:flex-row md:flex-nowrap flex-wrap justify-center lg:justify-between w-full h-auto lg:py-0 py-10 lg:gap-0 gap-2">
                {thirdBlockMain.map((item) => (
                    <div key={item.id} className={"flex flex-row items-start justify-start lg:w-full w-2/5"}>
                        <div className={"flex flex-col items-center justify-start w-full md:w-auto h-auto gap-2"}>
                            <div className={"flex w-[120px] md:w-[165px] h-[120px] md:h-[165px] p-7 rounded-full items-center bg-radialGr justify-center text-4xl md:text-6xl border-[5px] border-[#1C1918]"}>
                                {item.icon}
                            </div>
                            <h1 className={"flex items-center justify-center text-gray-half px-8 md:p-4 bg-dark-half text-[16px] md:text-2xl rounded-full font-inter font-semibold w-full md:w-auto h-[100px]"}>{item.title}</h1>
                            <p className={"flex items-center justify-center text-[#faf4e680] text-[14px] md:text-xl"}>{item.text}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default ThirdBlock;