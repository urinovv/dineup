import React, {useRef, useState} from 'react';
import screen1 from '../assets/images/screen_1.svg';
import screen2 from '../assets/images/screen_2.svg';
import screen3 from '../assets/images/screen_3.svg';
import screen4 from '../assets/images/screen_4.svg';
import screen5 from '../assets/images/screen_5.svg';
import screen6 from '../assets/images/screen_6.svg';
import {useLanguage} from "../context/LanguageContext.jsx";

function SixthBlock() {

    const { language, translations } = useLanguage();

    const scrollRef = useRef(null);
    const [isDragging, setIsDragging] = useState(false);
    const [startX, setStartX] = useState(0);
    const [scrollLeft, setScrollLeft] = useState(0);

    const handleMouseDown = (e) => {
        setIsDragging(true);
        setStartX(e.pageX - scrollRef.current.offsetLeft);
        setScrollLeft(scrollRef.current.scrollLeft);
        scrollRef.current.classList.add("cursor-grabbing");
    };

    const handleMouseLeave = () => {
        setIsDragging(false);
        scrollRef.current.classList.remove("cursor-grabbing");
    };

    const handleMouseUp = () => {
        setIsDragging(false);
        scrollRef.current.classList.remove("cursor-grabbing");
    };

    const handleMouseMove = (e) => {
        if (!isDragging) return;
        e.preventDefault();
        const x = e.pageX - scrollRef.current.offsetLeft;
        const walk = (x - startX) * 1.2;
        scrollRef.current.scrollLeft = scrollLeft - walk;
    };

    const screens = [
        {id: 1, img: screen1},
        {id: 2, img: screen2},
        {id: 3, img: screen3},
        {id: 4, img: screen4},
        {id: 5, img: screen5},
        {id: 6, img: screen6},
    ];

    return (
        <section
            className="flex flex-col items-center justify-around w-[95%] md:w-[85%] h-auto md:h-[120vh] rounded-[60px] md:rounded-[110px] border-[5px] border-[#1c1918] px-8 py-14 md:p-14 gap-8 md:gap-4">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between w-full">
                <h1 className={"flex text-4xl md:text-6xl font-inter leading-[55px] -tracking-[2.32px] font-normal text-gray-half"}>{translations[language].sixthBlockText}</h1>
                <h1 className={"flex text-4xl md:text-6xl font-inter leading-none md:leading-[55px] -tracking-[2.32px] font-normal text-[#faf4e680]"}>v0.1</h1>
            </div>

            <div
                ref={scrollRef}
                onMouseDown={handleMouseDown}
                onMouseLeave={handleMouseLeave}
                onMouseUp={handleMouseUp}
                onMouseMove={handleMouseMove}
                className="flex flex-row items-center justify-between w-full overflow-x-scroll select-none cursor-grab scrollbar-hide">
                {screens.map((screen) => (
                    <div key={screen.id}
                         className="flex flex-row items-center justify-start flex-shrink-0 w-auto snap-center">
                        <img src={screen.img}
                             loading={"lazy"}
                             decoding={"async"}
                             draggable={false}
                             alt="screen1"
                             className={"outline-none flex-shrink-0 object-cover w-[250px] md:w-[300px] h-[500px] md:h-[600px]"}/>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default SixthBlock;