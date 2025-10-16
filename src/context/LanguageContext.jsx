import React, {createContext, useContext, useState, useEffect} from "react";

const LanguageContext = createContext();

export const LanguageProvider = ({children}) => {
    const [language, setLanguage] = useState("uz");

    useEffect(() => {
        const savedLang = localStorage.getItem("language");
        if (savedLang) setLanguage(savedLang);
    }, []);

    useEffect(() => {
        localStorage.setItem("language", language);
    }, [language]);

    const translations = {
        uz: {
            language: "RU",
            siteName: "DineUp",
            why: "Nega biz",
            restaurant: "Restoranlar uchun",
            heroText1: "Tez kunda Toshkentda",
            heroText2: "Bir necha soniya ichida stolni bron qiling.",
            heroText3: "Sevimli restoraningizda stolni bron qilishning zamonaviy usuli",
            heroText4: "Demo videoni tomosha qiling",
            firstBlockText1: "Bu qanday ilova?",
            firstBlockText2: "Biz cheksiz qo'ng'iroqlar qilish, xabarlar yuborish va bronni tasdiqlashni kutish qanchalik charchaganligini bilamiz. DineUp bir necha marta bosish orqali stolni bron qilishni tez, qulay va stresssiz qilish uchun yaratilgan.",
            firstBlockText3: "Restoranga borish taksiga buyurtma berish yoki oziq-ovqat yetkazib berish kabi oson va yoqimli bo'lishi kerak.",
            firstBlockText4: "DineUp - bu kechki ovqat siz stolga o'tirishdan oldin boshlanadi.",
            secondBlockText1: "U qanday ishlaydi?",
            secondBlockText2: "faqat 3 qadam",
            secondBlockText3: "Ilovani oching",
            secondBlockText4: "Restoran va vaqtni tanlang",
            secondBlockText5: "Bandlovingizni tasdiqlang",
            thirdBlockText1: "Nima uchun DineUp",
            thirdBlockText2: "Hammasi bitta ilovada",
            thirdBlockText3: "Tezkor bron qilish",
            thirdBlockText4: "Faqat eng dolzarb",
            thirdBlockText5: "Hamma narsaga sabab",
            thirdBlockText6: "Bildirishnomalar va eslatmalar",
            thirdBlockText7: "Qidiruvdan tasdiqlashgacha",
            thirdBlockText8: "Va keraksiz aloqasiz",
            thirdBlockText9: "Joriy ma'lumotlar va bepul slotlar",
            thirdBlockText10: "Tushlik, kechki ovqat, tadbirlar uchun javob...",
            thirdBlockText11: "Biz sizni barcha bronlash holatlari haqida xabardor..",
            fourthBlockText1: "Ilova AppStore va Google Play do'konlarida mavjud bo'ladi",
            fourthBlockText2: "Biz sizni barcha kerakli narsalar bilan bog'laymiz!!)",
            fourthBlockText3: "Mehmonlar uchun",
            fourthBlockText4: "Restoranlar uchun",
            fourthBlockText5: "O'zingiz yoqtirgan joylardan tezda stollarni bron qiling - qulay va keraksiz shovqinsiz.",
            fourthBlockText6: "Tasdiqlangan bronlarni oling, bortga chiqishni boshqaring va jarayonni avtomatlashtiring.",
            fourthBlockText7: "Demo videoni tomosha qiling",
            fourthBlockText8: "Hamkorlik uchun murojaat qiling",
            fifthBlockText1: "Stolingizni bron qiling",
            fifthBlockText2: "DineUp-ga qo'shiling va qulaylikning yangi darajasini kashf eting.",
            fifthBlockText3: "Jadvallarni qo'ng'iroqlar, yozishmalar va keraksiz shov-shuvlarsiz bron qiling - tez, qulay va bir necha marta bosish. Hech qanday oldindan aytib bo'lmaydigan narsa - faqat aniq tasdiqlash va hozirgi paytdan zavqlanish.",
            fifthBlockText4: "Tez orada platformalarda",
            sixthBlockText: "Skrinshotlar",
        },
        ru: {
            language: "EN",
            siteName: "DineUp",
            why: "Почему мы",
            restaurant: "Ресторанам",
            heroText1: "Скоро доступно в Ташкенте",
            heroText2: "Забронируйте столик за секунды.",
            heroText3: "Cовременный способ забронировать столик в любимом ресторане",
            heroText4: "Посмотреть демо-видео",
            firstBlockText1: "Что это вообще за приложение?",
            firstBlockText2: "Мы знаем, как утомляют бесконечные звонки, переписки и ожидание подтверждения брони. DineUp создан для того, чтобы быстро, удобно и без лишнего стресса бронировать столик в пару кликов.",
            firstBlockText3: "Поход в ресторан должен быть таким же простым и приятным, как заказ такси или доставки еды.",
            firstBlockText4: "DineUp — это когда ужин начинается ещё до того, как вы сели за стол.",
            secondBlockText1: "Как это работает?",
            secondBlockText2: "всего 3 шага",
            secondBlockText3: "Откройте приложение",
            secondBlockText4: "Выберите ресторан и время",
            secondBlockText5: "Подтвердите бронирование",
            thirdBlockText1: "Почему выбирают DineUp",
            thirdBlockText2: "Всё в одном приложении",
            thirdBlockText3: "Мгновенное бронирование",
            thirdBlockText4: "Только самое актуальное",
            thirdBlockText5: "Повод для всего",
            thirdBlockText6: "Уведомления и напоминания",
            thirdBlockText7: "От поиска до подтверждения",
            thirdBlockText8: "И без лишней коммуникации",
            thirdBlockText9: "Актуальные данные и свободные слоты",
            thirdBlockText10: "Подходит для обедов, ужинов, мероприятий",
            thirdBlockText11: "Мы уведомим вас о всех статусах брони",
            fourthBlockText1: "Приложение будет доступно в AppStore и Google Play Store",
            fourthBlockText2: "Мы подключим вам всё что нужно!)",
            fourthBlockText3: "Гостям",
            fourthBlockText4: "Ресторанам",
            fourthBlockText5: "Быстро бронируйте столики в любимых местах — удобно и без лишней суеты.",
            fourthBlockText6: "Получайте подтверждённые брони, управляйте посадкой и автоматизируйте процесс.",
            fourthBlockText7: "Посмотреть демо-видео",
            fourthBlockText8: "Связаться для сотрудничества",
            fifthBlockText1: "Забронируйте свой столик",
            fifthBlockText2: "Присоединяйтесь к DineUp и откройте для себя новый уровень комфорта.",
            fifthBlockText3: "Бронируйте столики без звонков, переписок и лишней суеты — быстро, удобно и в пару кликов. Никаких непредсказуемостей — только чёткое подтверждение и удовольствие от момента.",
            fifthBlockText4: "Скоро доступно на площадках",
            sixthBlockText: "Скриншоты",
        },
        en: {
            language: "UZ",
            siteName: "DineUp",
            why: "Why us",
            restaurant: "For restaurants",
            heroText1: "Soon in Tashkent",
            heroText2: "Book a table in seconds.",
            heroText3: "A modern way to book a table at your favorite restaurant",
            heroText4: "Watch the demo video",
            firstBlockText1: "What kind of app is this?",
            firstBlockText2: "We know how tiring it is to make endless calls, send messages, and wait for a reservation confirmation. DineUp is designed to make booking a table quick, easy, and stress-free with just a few clicks.",
            firstBlockText3: "Going to a restaurant should be as easy and enjoyable as ordering a taxi or getting food delivered.",
            firstBlockText4: "DineUp is a dinner that starts before you even sit down at the table.",
            secondBlockText1: "How it works?",
            secondBlockText2: "only 3 steps",
            secondBlockText3: "Open the app",
            secondBlockText4: "Choose a restaurant and time",
            secondBlockText5: "Confirm your reservation.",
            thirdBlockText1: "Why DineUp",
            thirdBlockText2: "All in one app",
            thirdBlockText3: "Instant booking",
            thirdBlockText4: "Only the most relevant",
            thirdBlockText5: "The reason for everything",
            thirdBlockText6: "Notifications and reminders",
            thirdBlockText7: "From search to approval",
            thirdBlockText8: "And without unnecessary contact",
            thirdBlockText9: "Current information and free slots",
            thirdBlockText10: "Suitable for lunch, dinner, events...",
            thirdBlockText11: "We will keep you informed about all booking statuses..",
            fourthBlockText1: "The application will be available on the AppStore and Google Play stores",
            fourthBlockText2: "We will connect you with everything you need!!)",
            fourthBlockText3: "For guests",
            fourthBlockText4: "For restaurants",
            fourthBlockText5: "Quickly book tables at your favorite places - conveniently and without unnecessary fuss.",
            fourthBlockText6: "Get confirmed bookings, manage boarding, and automate the process.",
            fourthBlockText7: "Watch the demo video",
            fourthBlockText8: "Apply for cooperation",
            fifthBlockText1: "Reserve your table",
            fifthBlockText2: "Join DineUp and discover a new level of convenience.",
            fifthBlockText3: "Book tables without calls, correspondence and unnecessary fuss - quickly, conveniently and in just a few clicks. No unpredictable things - just clear confirmation and enjoying the moment.",
            fifthBlockText4: "Coming soon on platforms",
            sixthBlockText: "Screenshots",
        }
    };

    const toggleLanguage = () => {
        setLanguage((prev) => {
            if (prev === "uz") return "ru";
            if (prev === "ru") return "en";
            return "uz";
        });
    };

    return (
        <LanguageContext.Provider value={{language, toggleLanguage, translations}}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => useContext(LanguageContext);
