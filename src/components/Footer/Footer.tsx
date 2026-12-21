import { ChevronUp, Clock, MapPin, Phone } from "lucide-react";
import dastresiLogo from "../../assets/images/logo.png"
import instagram from "../../assets/images/instagram.png"
import enamad from "../../assets/images/enamad.png"
import { useState } from "react";
const Footer = () => {
    const contactBarData =[
        {
            id:"1",
            icon:<Phone/>,
            text:"021-33902646"
        },
        {
            id:"2",
            icon:<Clock/>,
            text:"شنبه تا چهارشنبه از ساعت 10 صبح الی ساعت 18 پنجشنبه ها از 10 صبح الی ساعت 16"
        },
        {
            id:"3",
            icon:<MapPin/>,
            text:"تهران - میدان امام خمینی - پاساژ لباف - همکف - پلاک 3 - فروشگاه بدیع"
        }
    ]
    const navigationData=[
        {
            id:"1",
            text:"باشگاه مشتریان"
        },
        {
            id:"2",
            text:"سوالات متداول"
        },
        {
            id:"3",
            text:"بلاگ"
        },
        {
            id:"4",
            text:"شرایط و قوانین"
        },
        {
            id:"5",
            text:"ارتباط ما"
        },
        {
            id:"6",
            text:"درباره ما"
        }
    ]
    const [linkColorChange,setLinkColorChange]=useState<string|null>(null)
    const handleLinkColorBlue=(id:string)=>{
        setLinkColorChange(id)
    }
    const handleLinkColorDefault=()=>{
        setLinkColorChange(null)
    }
    const scrollToTop=()=>{
        window.scrollTo({
            top:0,
            behavior:"smooth"
        })
    }
    return ( 
        <footer className="flex flex-col">
            <div className="bg-[#e2e8f0] w-full">
                <div className="w-full max-w-313 mx-auto p-6 flex flex-col xl:flex-row xl:justify-between gap-4 text-sm">
                    {contactBarData.map(elem=>{
                        return <div key={elem.id} className="flex items-center gap-3 leading-7 *:first-of-type:*:w-5">
                            <span className="">{elem.icon}</span>
                            <span>{elem.text}</span>
                        </div>
                    })}
                    <a onClick={scrollToTop} className="hidden xl:flex items-center gap-4 rounded-xl shadow text-xs p-2 bg-white cursor-pointer">
                        <span>برو بالا</span>
                        <span><ChevronUp width={18}/></span>
                    </a>
                </div>
            </div>
            <div className="w-full">
                <div className="w-full max-w-313 mx-auto p-4 flex flex-col lg:flex-row gap-4 lg:*:w-fit">
                    <div className="flex flex-col justify-center gap-6 items-center">
                        <img className="w-50 lg:w-80" src={dastresiLogo} alt="dastresi logo" />
                        <div className="flex items-center gap-4 text-sm">
                            با ما در ارتباط باشید:
                            <a className="cursor-pointer"><img src={instagram} alt="instagram" /></a>
                        </div>
                    </div>
                    <div className="flex flex-col gap-4">
                        <span className="font-semibold text-xl">فروشگاه اینترنتی دسترسی</span>
                        <p className="text-justify leading-7">
فروشگاه دسترسی فعالیت خود را از سال 1389 به صورت فروش فیزیکی کالا در حوزه لوازم جانبی کامپیوتر و موبایل در تهران شروع کرد و از سال 1398 از طریق پیج اینستاگرام وارد فروش آنلاین شد و به خاطر ارائه کالای اصلی و مشاوره های دقیق در بازه بسیار کوتاهی توانست اعتماد بسیاری از مشتریانش را جلب کند و سرانجام در سال 1399 فروش از طریق سایت را هم به فعالیت های خود اضافه کرد تا اینکه بتواند با بررسی دقیق کالاها انتخاب صحیح شما را به ارمغان آورد. و امروز دسترسی فعالیت خود را در زمینه آداپتور موبایل، کابل شارژ، پاوربانک، ساعت هوشمند، هندزفری و هدست، لوازم گیمینگ، باتری و شارژر، لوازم شبکه، تجهیزات ذخیره سازی، گیرنده دیجیتال و هزاران گجت جذاب ادامه میدهد.</p>
                    </div>
                    <div className="flex flex-col gap-4 lg:w-60!">
                        <span className="font-semibold text-xl">دسترسی سریع</span>
                        <div className="flex flex-col gap-3 w-fit text-sm">
                            {navigationData.map(link=>{
                                return <a onMouseEnter={()=>handleLinkColorBlue(link.id)} onMouseLeave={handleLinkColorDefault} key={link.id} className={`cursor-pointer ${linkColorChange==link.id?"text-blue-500":"text-gray-500"}`}>{link.text}</a>
                            })}
                        </div>
                    </div>
                    <div className="flex items-center justify-center">
                        <a className="cursor-pointer"><img className="w-30 lg:w-50" src={enamad} alt="اینماد" /></a>
                    </div>
                </div>
            </div>
            <div className="bg-blue-700 w-full">
                <div className="w-full max-w-313 mx-auto flex items-center justify-center text-white p-3 text-center text-sm">تمامی حقوق این سایت محفوظ و متعلق به فروشگاه اینترنتی دسترسی می‌باشد.</div>
            </div>
        </footer>
     );
}
 
export default Footer;