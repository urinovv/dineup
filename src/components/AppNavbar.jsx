import React from 'react';
import { useLanguage } from "../context/LanguageContext.jsx";
import Logo from '../assets/icons/Logo.svg';
import foodIcons from '../mock-data/FoodIcons';

function AppNavbar({ onScrollClick, scrollToFourth }) {

    const { language, toggleLanguage, translations } = useLanguage();

    const randomIndex = Math.floor(Math.random() * foodIcons.length);
    const selectedIcon = foodIcons[randomIndex];
    const selectedIcon2 = foodIcons[randomIndex + 1];

    return (
        <nav className="flex flex-row items-center justify-between py-2 md:py-5 w-full lg:w-[85%]" role="navigation">
            {/* LEFT SIDE */}
            <div className="flex flex-row items-center">
                <div className="flex w-[75px] md:w-[100px] h-[75px] md:h-[100px] p-5 md:p-7 bg-dark-half rounded-full">
                    <img src={Logo} alt="logo" loading="lazy" decoding="async" />
                </div>

                {/* SITE NAME – Hidden on small screens */}
                <div className="hidden lg:flex justify-center items-center w-[250px] h-[100px] bg-dark-half rounded-full text-[52px] text-gray-half leading-[100px] -tracking-[2.4px] font-inter font-normal">
                    {translations[language].siteName}
                </div>

                {/* FOOD ICONS */}
                <div className="flex items-center justify-center w-[60px] md:w-[100px] h-[60px] md:h-[100px] p-7 bg-dark-half rounded-full text-3xl md:text-5xl">
                    {selectedIcon}
                </div>
                <div className="flex items-center justify-center w-[60px] md:w-[100px] h-[60px] md:h-[100px] p-7 bg-dark-half rounded-full text-3xl md:text-5xl">
                    {selectedIcon2}
                </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="flex flex-row items-center justify-center">
                {/* NAV MENU – Hidden on small screens */}
                <ul className="hidden lg:flex flex-row items-center justify-between w-auto h-[100px] px-12 py-10 bg-dark-half rounded-full gap-14">
                    <li
                        onClick={onScrollClick}
                        className="flex text-gray-half text-start w-auto text-2xl leading-[1.5] tracking-letter-spacing cursor-pointer font-inter"
                    >
                        {translations[language].why}
                    </li>
                    <li
                        onClick={scrollToFourth}
                        className="flex text-gray-half text-start w-auto text-2xl leading-[1.5] tracking-letter-spacing cursor-pointer font-inter"
                    >
                        {translations[language].restaurant}
                    </li>
                </ul>

                {/* LANGUAGE BUTTON – Always visible */}
                <button
                    onClick={toggleLanguage}
                    className="flex text-gray-half items-center justify-center text-center text-xl p-7 bg-dark-half rounded-full w-[75px] md:w-[100px] h-[75px] md:h-[100px] cursor-pointer"
                >
                    {translations[language].language}
                </button>
            </div>
        </nav>
    );
}

export default AppNavbar;
