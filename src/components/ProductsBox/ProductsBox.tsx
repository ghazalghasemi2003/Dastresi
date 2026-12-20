import { SquareChevronLeft } from "lucide-react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import type React from "react";
// import { useState } from "react";
interface type{
    title:string,
    children:React.ReactElement[]
}
const ProductsBox:React.FC<type> = ({title,children}) => {
    // console.log("children",children);
    
   
    return ( 
        <section className="max-w-313 rounded-2xl mx-auto flex flex-col gap-6 bg-[#e2e8f0] mt-4 py-5 px-4 md:px-13 md:py-8 md:gap-8">
            <div className="flex items-center justify-between text-gray-500">
                <span className="text-2xl font-semibold">{title}</span>
                <a href="" className="flex items-center gap-4 cursor-pointer">
                    <span className="hidden md:block">مشاهده همه محصولات</span>
                    <SquareChevronLeft size={19}/>
                </a>
            </div>
            <div className="*:h-full **:h-full">
                <Swiper
                    slidesPerView={2}
                    breakpoints={
                    {
                        640:{
                        slidesPerView:3
                        },
                        1024:{
                            slidesPerView:4
                        }
                    }
                    }
                    spaceBetween={15}
                    autoplay={{
                        delay: 2500,
                        disableOnInteraction: false,
                    }}
                    navigation={true}
                    modules={[Autoplay, Pagination, Navigation]}
                    className="mySwiper relative h-75 *:h-full!"
                >
                    {children.map((elem,index)=>{
                        return <SwiperSlide key={index} className="rounded-2xl overflow-hidden shadow items-stretch bg-white h-full!">{elem}</SwiperSlide>
                    })}
                </Swiper>
            </div>
        </section>
     );
}
 
export default ProductsBox;