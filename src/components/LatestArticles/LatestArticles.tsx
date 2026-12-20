import { SquareChevronLeft } from "lucide-react";
import image_1 from "../../assets/images/latestArticles/1.jpg"
import image_2 from "../../assets/images/latestArticles/2.jpg"
import image_3 from "../../assets/images/latestArticles/3.jpg"
import image_4 from "../../assets/images/latestArticles/4.jpg"
import image_5 from "../../assets/images/latestArticles/5.jpg"
import image_6 from "../../assets/images/latestArticles/6.jpg"
import image_7 from "../../assets/images/latestArticles/7.jpg"
import image_8 from "../../assets/images/latestArticles/8.jpg"
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import 'swiper/css';
import 'swiper/css/pagination';
import { useState } from "react";
const LatestArticles = () => {
    const latestArticlesData=[
        {
            id:"1",
            image:image_1,
            title:"قطع و وصل شدن شارژر؛ کابل مقصر است یا آداپتور؟"
        },
        {
            id:"2",
            image:image_2,
            title:"عوارض کابل شارژ تقلبی؛ چیزی بیشتر از خراب شدن باتری"
        },
        {
            id:"3",
            image:image_3,
            title:"چند وات شارژر برای آیفون لازم است؟ راهنمای انتخاب"
        },
        {
            id:"4",
            image:image_4,
            title:"HDMI تصویر ندارد؛ عیب‌یابی تصویر و صدا"
        },
        {
            id:"5",
            image:image_5,
            title:"چشمک زدن پاوربانک یعنی چه؟ معنی چراغ‌ها"
        },
        {
            id:"6",
            image:image_6,
            title:"چرا هندزفری بلوتوث وصل نمی‌شود؟ عیب‌یابی سریع"
        },
        {
            id:"7",
            image:image_7,
            title:"نحوه تست اصالت شارژر سامسونگ؛ تشخیص اصل از فیک"
        },
        {
            id:"8",
            image:image_8,
            title:"فلش ۱۲۸ گیگ USB3 یا USB2؟ کدام را بخریم"
        }
    ]
    const [activeArticle,setActiveArticle]=useState<null|string>(null)
    const handleColorBlue=(id:string)=>{
        setActiveArticle(id)
    }
    const handleColorDefault=()=>{
        setActiveArticle(null)
    }
    return ( 
        <section className="max-w-313 mx-auto flex flex-col gap-8 px-4">
            <div className="w-full flex items-center justify-between">
                <span className="font-semibold text-xl">آخرین مقالات</span>
                <SquareChevronLeft className="w-5"/>
            </div>
            <div className="w-full py-8">
                <Swiper
                        spaceBetween={30}
                        slidesPerView={1}
                        breakpoints={
                            {
                                640:{
                                    slidesPerView:3,
                                    spaceBetween:20
                                },
                                1024:{
                                    slidesPerView:4,
                                    spaceBetween:10
                                }
                            }
                        }
                        autoplay={{
                          delay: 2500,
                        }}
                        pagination={{
                          clickable: true,
                        }}
                        modules={[Pagination,Autoplay]}
                        className={`mySwiper h-67! sm:h-52.25! lg:h-58.5! xl:h-63! *:last-of-type:bottom-0! *:last-of-type:z-99!`}
                      >
                        {latestArticlesData.map(article=>{
                            return (
                                <SwiperSlide key={article.id} onMouseEnter={()=>handleColorBlue(article.id)} onMouseLeave={handleColorDefault} className={`bg-white shadow rounded-2xl overflow-hidden h-fit! ${activeArticle==article.id?"text-blue-500":"text-gray-500"}`}>
                                    <a className={`cursor-pointer flex flex-col`}>
                                        <img className=" w-full h-39.5! sm:h-25! lg:h-33.25! rounded-2xl" src={article.image} alt={article.title} />
                                        <div className="bg-white flex items-center justify-center text-xs text-center p-7 sm:p-3 sm:leading-7 md:text-sm md:px-7.4 lg:px-8.5">
                                            {article.title}
                                        </div>
                                    </a>
                                </SwiperSlide>
                            )
                        })}
                </Swiper>
            </div>
        </section>
     );
}
 
export default LatestArticles;