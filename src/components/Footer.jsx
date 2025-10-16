import React from 'react';
import xeond from '../assets/icons/xeond.svg';
import telegram from '../assets/icons/telegram.svg';
import instagram from '../assets/icons/Instagram.svg';
import {Link} from "react-router-dom";

function Footer() {
    return (
        <footer className="flex flex-col md:flex-row w-[95%] md:w-[85%] h-auto bg-footer rounded-[60px] md:rounded-[100px] mt-10 md:mt-20 mb-5 md:mb-10 overflow-hidden">
            <div className="flex flex-col md:flex-row items-center justify-between w-full px-10 pt-8 md:p-16 bg-fourth">
                <div className="flex flex-col md:flex-row items-center gap-10">
                    <img src={xeond} loading={"lazy"} decoding={"async"} draggable={"false"} alt="xeond"/>
                    <div className="flex flex-col items-center md:items-start justify-between h-full gap-10">
                        <span className={"flex text-[#1967F2] uppercase text-xl md:text-2xl leading-normal box-border font-semibold font-inter"}>designed & developed by</span>
                        <div className="flex flex-col items-center md:items-start justify-start h-auto">
                            <span className={"flex text-[#1967F2] uppercase text-4xl md:text-6xl box-border font-semibold font-unbounded"}>XEOND©</span>
                            <span className={"flex text-[#1967f280] uppercase text-4xl md:text-6xl box-border font-semibold font-unbounded"}>2025</span>
                        </div>
                    </div>
                </div>
                <div className={"flex flex-col md:flex-row items-center gap-3 md:gap-10 py-10 md:py-0 md:w-auto w-full"}>
                    <Link to={"https://t.me/Xe0nd"} target={"_blank"} className={"flex flex-col items-start justify-between w-full md:w-[250px] h-[180px] md:h-[250px] border-[3.5px] border-[#faf4e633] rounded-[50px] p-6 py-8"}>
                        <h1 className={"flex text-3xl md:text-4xl text-gray-half font-semibold font-inter"}>Telegram</h1>
                        <img src={telegram} loading={"lazy"} decoding={"async"} alt="telegram" draggable={false} className={"flex w-[40px] md:w-[60px] h-[40px] md:h-[60px]"}/>
                    </Link>
                    <Link to={"https://www.instagram.com/xeond/?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw%3D%3D#"} target={"_blank"} className={"flex flex-col items-start justify-between w-full md:w-[250px] h-[180px] md:h-[250px] border-[3.5px] border-[#faf4e633] rounded-[50px] p-6 py-8"}>
                        <h1 className={"flex text-3xl md:text-4xl text-gray-half font-semibold font-inter"}>Instagram</h1>
                        <img src={instagram} loading={"lazy"} decoding={"async"} alt="instagram" draggable={false} className={"flex w-[40px] md:w-[60px] h-[40px] md:h-[60px]"}/>
                    </Link>
                </div>
            </div>
        </footer>
    );
}

export default Footer;