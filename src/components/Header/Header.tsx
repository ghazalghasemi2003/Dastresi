import { Menu, Search, ShoppingCart, User } from "lucide-react";
import dastresiLogo from "../../assets/images/logo.png"
import { useState } from "react";
import MobileMenuItems from "../MobileMenuItems/MobileMenuItems";
import DesktopMenuItems from "../DesktopMenuItems/DesktopMenuItems";
const Header = () => {
    const mobileTopMenu = [
        {
            id:"1",
            text:"خانه"
        },
        {
            id:"2",
            text:"درباره ما"
        },
        {
            id:"3",
            text:"تماس با ما"
        },
        {
            id:"4",
            text:"بلاگ"
        }
    ]
    const desktopTopMenu = [
        {
            id:"1",
            text:"باشگاه مشتریان"
        },
        {
            id:"2",
            text:"بلاگ"
        },
        {
            id:"3",
            text:"ارتباط ما"
        },
        {
            id:"4",
            text:"درباره ما"
        }
    ]
    const menuData = [
        {
            id:"1",
            menuText:"لوازم جانبی موبایل و کامپیوتر",
            dropDown:[
                {
                    id:"8",
                    text:"ماوس و کیبورد و پدموس",
                    subMenu:[]
                },
                {
                    id:"9",
                    text:"کابل شارژ",
                    subMenu:[
                        {
                            id:"21",
                            text:"کابل شارژ  میکرو یو اس بی"
                        },
                        {
                            id:"22",
                            text:"کابل شارژ تایپ سی"
                        },
                        {
                            id:"23",
                            text:"کابل شارژ لایتنینگ"
                        },
                        {
                            id:"24",
                            text:"کابل شارژ دو سر تایپ سی"
                        },
                        {
                            id:"25",
                            text:"کابل شارژ تایپ سی به لایتنینگ"
                        },
                        {
                            id:"26",
                            text:"کابل شارژ سه کاره"
                        },
                        {
                            id:"27",
                            text:"کابل شارژ سامسونگ"
                        },
                        {
                            id:"28",
                            text:"کابل شارژ آیفون"
                        }
                    ]
                },
                {
                    id:"10",
                    text:"آداپتور شارژر",
                    subMenu:[
                        {
                            id:"29",
                            text:"شارژر وایرلس"
                        },
                        {
                            id:"30",
                            text:"شارژر دیواری"
                        },
                        {
                            id:"31",
                            text:"شارژر رومیزی"
                        },
                        {
                            id:"32",
                            text:"شارژر فندکی"
                        },
                        {
                            id:"33",
                            text:"شارژر سامسونگ"
                        },
                        {
                            id:"34",
                            text:"شارژر آیفون"
                        }
                    ]
                },
                {
                    id:"11",
                    text:"پاوربانک",
                    subMenu:[
                        {
                            id:"35",
                            text:"جامپ استارتر و پمپ باد"
                        }
                    ]
                },
                {
                    id:"12",
                    text:"هندزفری و هدفون",
                    subMenu:[
                        {
                            id:"36",
                            text:"هندزفری سیمی"
                        },
                        {
                            id:"37",
                            text:"هدفون بلوتوثی"
                        },
                        {
                            id:"38",
                            text:"هندزفری بلوتوثی"
                        },
                        {
                            id:"39",
                            text:"هندزفری بلوتوثی دورگردنی"
                        }
                    ]
                },
                {
                    id:"13",
                    text:"اسپیکر",
                    subMenu:[]
                },
                {
                    id:"14",
                    text:"تجهیزات ذخیره سازی",
                    subMenu:[
                        {
                            id:"40",
                            text:"فلش مموری"
                        },
                        {
                            id:"41",
                            text:"کارت حافظه"
                        },
                        {
                            id:"42",
                            text:"هارد اکسترنال"
                        }
                    ]
                },
                {
                    id:"15",
                    text:"هولدر موبایل",
                    subMenu:[]
                },
                {
                    id:"16",
                    text:"دسته بازی و خنک کننده موبایل",
                    subMenu:[]
                },
                {
                    id:"17",
                    text:"سه راهی برق",
                    subMenu:[]
                },
                {
                    id:"18",
                    text:"دانگل انتقال تصویر",
                    subMenu:[]
                },
                {
                    id:"19",
                    text:"هاب تایپ سی",
                    subMenu:[]
                },
                {
                    id:"20",
                    text:"قاب و گلس",
                    subMenu:[]
                }
            ]
        },
        {
            id:"2",
            menuText:"کابل - مبدل - رابط ",
            dropDown:[
                {
                    id:"43",
                    text:"کابل HDMI",
                    subMenu:[]
                },
                {
                    id:"44",
                    text:"کابل پرینتر",
                    subMenu:[]
                },
                {
                    id:"45",
                    text:"گیرنده بلوتوث صدا",
                    subMenu:[]
                },
                {
                    id:"46",
                    text:"تبدیل صدا و AUX",
                    subMenu:[]
                },
                {
                    id:"47",
                    text:"تبدیل سوکت شارژر",
                    subMenu:[]
                },
                {
                    id:"48",
                    text:"مبدل تصویر HDMI و VGA",
                    subMenu:[]
                },
                {
                    id:"49",
                    text:"کابل AUX",
                    subMenu:[]
                },
                {
                    id:"50",
                    text:"کابل 2 به 1 صدا",
                    subMenu:[]
                },
                {
                    id:"51",
                    text:"کابل اپتیکال",
                    subMenu:[]
                },
                {
                    id:"52",
                    text:"کابل OTG",
                    subMenu:[]
                }
            ]
        },
        {
            id:"3",
            menuText:"لوازم تولید محتوا",
            dropDown:[
                {
                    id:"53",
                    text:"میکروفون",
                    subMenu:[]
                },
                {
                    id:"54",
                    text:"رینگ لایت",
                    subMenu:[]
                },
                {
                    id:"55",
                    text:"سه پایه نور",
                    subMenu:[]
                }
            ]
        },
        {
            id:"4",
            menuText:"لوازم شبکه",
            dropDown:[
                {
                    id:"56",
                    text:"مودم",
                    subMenu:[]
                },
                {
                    id:"57",
                    text:"هاب شبکه",
                    subMenu:[]
                },
                {
                    id:"58",
                    text:"مودم همراه",
                    subMenu:[]
                },
                {
                    id:"59",
                    text:"دانگل وای فای",
                    subMenu:[]
                },
                {
                    id:"60",
                    text:"روتر",
                    subMenu:[]
                }
            ]
        },
        {
            id:"5",
            menuText:"کنسول بازی و لوازم جانبی",
            dropDown:[
                {
                    id:"61",
                    text:"کیف کنسول بازی",
                    subMenu:[]
                },
                {
                    id:"62",
                    text:"هدفون گیمینگ",
                    subMenu:[]
                },
                {
                    id:"63",
                    text:"موس و کیبورد",
                    subMenu:[]
                },
                {
                    id:"64",
                    text:"دسته بازی",
                    subMenu:[]
                },
                {
                    id:"65",
                    text:"شارژر دسته بازی",
                    subMenu:[]
                }
            ]
        },
        {
            id:"6",
            menuText:"لوازم خانگی و شخصی",
            dropDown:[
                {
                    id:"66",
                    text:"گجت هوشمند",
                    subMenu:[]
                },
                {
                    id:"67",
                    text:"ماشین اصلاح سر و صورت",
                    subMenu:[]
                },
                {
                    id:"68",
                    text:"باتری و شارژر",
                    subMenu:[
                        {
                            id:"74",
                            text:"باتری آلکالاین"
                        },
                        {
                            id:"75",
                            text:"باتری ساده"
                        },
                        {
                            id:"76",
                            text:"باتری شارژری"
                        },
                        {
                            id:"77",
                            text:"شارژر باتری"
                        },
                        {
                            id:"78",
                            text:"باتری سکه ای"
                        }
                    ]
                },
                {
                    id:"69",
                    text:"اندروید باکس و گیرنده دیجیتال",
                    subMenu:[]
                },
                {
                    id:"70",
                    text:"مچ بند و ساعت هوشمند",
                    subMenu:[]
                },
                {
                    id:"71",
                    text:"ابزار",
                    subMenu:[
                        {
                            id:"79",
                            text:"چرخ دستی"
                        },
                        {
                            id:"80",
                            text:"کاتر"
                        },
                        {
                            id:"81",
                            text:"متر"
                        },
                        {
                            id:"82",
                            text:"پیچ گشتی"
                        }
                    ]
                },
                {
                    id:"72",
                    text:"محصولات کمبو",
                    subMenu:[]
                },
                {
                    id:"73",
                    text:"اف ام پلیر",
                    subMenu:[]
                }
            ]
        },
        {
            id:"7",
            menuText:"برند‌ها",
            dropDown:[
                {
                    id:"83",
                    text:"هایلو | Haylou",
                    subMenu:[]
                },
                {
                    id:"84",
                    text:"دای هارد | Die Hard",
                    subMenu:[]
                },
                {
                    id:"85",
                    text:"اسکال کندی | SkullCandy",
                    subMenu:[]
                },
                {
                    id:"86",
                    text:"اپل | Apple",
                    subMenu:[]
                },
                {
                    id:"87",
                    text:"کملیون | Camelion",
                    subMenu:[]
                },
                {
                    id:"88",
                    text:"کلومن پلاس | Koluman Plus",
                    subMenu:[]
                },
                {
                    id:"89",
                    text:"یسیدو | yesido",
                    subMenu:[]
                },
                {
                    id:"90",
                    text:"نزتک | Naztech",
                    subMenu:[]
                },
                {
                    id:"91",
                    text:"پرووان | ProOne",
                    subMenu:[]
                },
                {
                    id:"92",
                    text:"ال دی نیو | Ldnio",
                    subMenu:[]
                },
                {
                    id:"93",
                    text:"دوراسل | Duracell",
                    subMenu:[]
                },
                {
                    id:"94",
                    text:"سومو | Somo",
                    subMenu:[]
                },
                {
                    id:"95",
                    text:"بیسوس | Baseus",
                    subMenu:[]
                },
                {
                    id:"96",
                    text:"بویا | Boya",
                    subMenu:[]
                },
                {
                    id:"97",
                    text:"مک دودو | Mcdodo",
                    subMenu:[]
                },
                {
                    id:"98",
                    text:"پاورولوژی | Powerology",
                    subMenu:[]
                },
                {
                    id:"99",
                    text:"راوپاور | Ravpower",
                    subMenu:[]
                },
                {
                    id:"100",
                    text:"آکی | Aukey",
                    subMenu:[]
                },
                {
                    id:"101",
                    text:"انکر | Anker",
                    subMenu:[]
                },
                {
                    id:"102",
                    text:"آینوبن | inoben",
                    subMenu:[]
                },
                {
                    id:"103",
                    text:"مومکس | Momax",
                    subMenu:[]
                },
                {
                    id:"104",
                    text:"وسترن دیجیتال | Western Digital",
                    subMenu:[]
                },
                {
                    id:"105",
                    text:"شیائومی | Xiaomi",
                    subMenu:[]
                },
                {
                    id:"106",
                    text:"پاناسونیک | panasonic",
                    subMenu:[]
                },
                {
                    id:"107",
                    text:"نیکین | Neekin",
                    subMenu:[]
                },
                {
                    id:"108",
                    text:"پایونیر | pioneer",
                    subMenu:[]
                },
                {
                    id:"109",
                    text:"جی پی | GP",
                    subMenu:[]
                },
                {
                    id:"110",
                    text:"ای فورتک | A4teck",
                    subMenu:[]
                },
                {
                    id:"111",
                    text:"وان مور | 1more",
                    subMenu:[]
                },
                {
                    id:"112",
                    text:"مکسل | Maxell",
                    subMenu:[]
                }
            ]
        }
    ]
    const [activeDropdown,setActiveDropdown]=useState<null|string>(null)
    const handleDropdownClick=(index:string)=>{
        setActiveDropdown((prev)=>prev===index?null:index)
    }
    const [activeSubmenu,setActiveSubmenu]=useState<null|string>(null)
    const handleSubmenuClick=(index:string)=>{
        setActiveSubmenu((prev)=>prev===index?null:index)
    }
    const [isSlidemenuVisible,setSlidemenuVisible]=useState(false)
    const handleSlidemenuShow=()=>{
        setSlidemenuVisible(true)
    }
    const handleSlidemenuHidden=()=>{
        setSlidemenuVisible(false)
    }
    // **********************************************************8
    // const [desktopDropdown,setDesktopDropdown]=useState(false)
    // const handleDesktopDropDownShow=()=>{
    //     setDesktopDropdown(true)
    // }
    // const handleDesktopDropDownHide=()=>{
    //     setDesktopDropdown(false)
    // }
    const [activeDesktopDropdown,setActiveDesktopDropdown]=useState<null|string>(null)
    const handleDesktopDropDownShow=(index:string)=>{
        setActiveDesktopDropdown(index)
    }
    const handleDesktopDropDownHide=()=>{
        setActiveDesktopDropdown(null)
    }
    const [avtiveDesktopSubMenu,setActiveDesktopSubMenu]=useState<null|string>(null)
    const handleDesktopSubMenuShow=(index:string)=>{
        setActiveDesktopSubMenu(index)
    }
    const handleDesktopSubMenuHide=()=>{
        setActiveDesktopSubMenu(null)
    }
    return ( 
        <header className="shadow">
            {/* start of mobile header */}
            <div className="bg-gray-100 shadow py-4 px-3 flex items-center justify-center lg:hidden">
                <div className="w-full flex items-center justify-between lg:hidden">
                <div className="flex items-center gap-4">
                    <div onClick={handleSlidemenuShow}>
                        <Menu/>
                        <div className={`bg-white h-screen w-75 fixed z-5 top-0 flex flex-col items-center py-8 gap-4 ${isSlidemenuVisible?"right-0":"-right-full"}`}>
                            <a className="w-38 h-20"><img src={dastresiLogo} alt="" /></a>
                            <div className="bg-white w-full border-t border-b border-[#e2e8f0]">
                                <nav className="px-4">
                                    <ul className="flex items-center justify-between text-xs">
                                        {mobileTopMenu.map(elem=>{
                                            return <a key={elem.id} className="p-3 text-gray-400">{elem.text}</a>
                                        })}
                                    </ul>
                                </nav>
                            </div>
                            <div className="h-77 w-full overflow-auto">
                                {menuData.map(menuItem=>{
                                    return <MobileMenuItems key={menuItem.id} menuItem={menuItem} handleDropDown={handleDropdownClick} activedropdown={activeDropdown} handleSubmenu={handleSubmenuClick} activesubmenu={activeSubmenu}/>
                                })}
                            </div>
                            <div className="w-full px-4 mt-8"><button className="bg-blue-950 text-white p-3 rounded-xl shadow
                             w-full text-sm">ورود به باشگاه مشتریان</button></div>
                        </div>
                    </div>
                    <a href="" className="w-15">
                        <img src={dastresiLogo} alt="لوگو دسترسی" />
                    </a>
                </div>
                <div className="flex items-center gap-6 *:text-gray-600">
                    <button>
                        <Search className="w-5"/>
                    </button>
                    <button>
                        <User className="w-5"/>
                    </button>
                    <button className=" relative">
                        <ShoppingCart className="w-5"/>
                        <span className="bg-red-400 flex items-center justify-center p-2.5 rounded-full absolute -top-3 -right-3 w-4 h-4 text-white shadow">0</span>
                    </button>
                </div>
            </div>
            </div>
            {/* end of mobile header */}
            {/* start of desktop header */}
            <div className="pt-4 px-4 hidden lg:flex flex-col gap-1 max-w-321 mx-auto">
                <div className="flex w-full items-center justify-between">
                    <div className="flex items-center gap-8">
                    <a><img className="w-25" src={dastresiLogo} alt="" /></a>
                    <nav className="text-sm text-gray-400">
                        <ul className="flex items-center gap-7">
                            {desktopTopMenu.map(elem=>{
                                return <li key={elem.id}>{elem.text}</li>
                            })}
                        </ul>
                    </nav>
                    </div>
                    <div className="flex items-center self-stretch gap-4 *:h-full">
                    <button className="bg-gray-200 rounded-xl relative px-2.5 shadow">
                        <ShoppingCart color="#FE5F55" className="w-5"/>
                        <span className="bg-red-400 flex items-center justify-center p-2.5 rounded-full absolute -top-3 -right-3 w-4 h-4 text-white shadow">0</span>
                    </button>
                    <button className="bg-blue-800 text-white rounded-xl text-sm px-2.5">ورود و ثبت نام</button>
                    </div>
                </div>
                <nav className="flex items-center justify-between">
                    <div className="relative text-xs py-2 self-stretch flex items-center justify-center after:content-[''] after:absolute after:w-full after:h-1 after:bg-red-400 after:bottom-0">
                        <span className="text-red-400">خانه</span>
                    </div>
                    {menuData.map((menuItem,index)=>{
                        return <DesktopMenuItems key={menuItem.id} menuItem={menuItem} handleDropDownShow={handleDesktopDropDownShow} handleDropDownHide={handleDesktopDropDownHide} dropDown={activeDesktopDropdown} isTwoLast={index>=menuData.length-2} isLast={index==menuData.length-1} handleSubMenuShow={handleDesktopSubMenuShow} handleSubMenuHide={handleDesktopSubMenuHide} subMenu={avtiveDesktopSubMenu}/>
                    })}
                </nav>
            </div>
            {/* end of desktop header */}
            <div className={`bg-black/20 h-screen w-screen top-0 left-0 fixed lg:hidden ${isSlidemenuVisible?"block":"hidden"}`} onClick={handleSlidemenuHidden}></div>
        </header>
     );
}
 
export default Header;