import type React from "react";
import { Autoplay, Navigation } from "swiper/modules";
import {  Swiper, SwiperSlide } from "swiper/react"
interface p{
    data:dataType[],
    hasSlideStyle:boolean,
    swiperStyle:boolean
}
interface dataType{
    id:string,
    image:string,
    title:string
}
const SwiperBox:React.FC<p> = ({data,hasSlideStyle,swiperStyle}) => {
    // console.log("data",data);
    return ( 
       <Swiper
            spaceBetween={30}
            slidesPerView={3}
            breakpoints={
                {
                    1024:{
                        slidesPerView:5
                    },
                    1280:{
                        slidesPerView:6
                    }
                }
            }
            navigation={true}
            autoplay={{
                delay: 2500,
            }}
            pagination={{
                clickable: true,
            }}
            modules={[Autoplay,Navigation]}
            className={`mySwiper rounded-2xl overflow-hidden ${swiperStyle?"px-2! py-4!":null}`}
            >
            {data.map(category=>{
                return <SwiperSlide className={`cursor-pointer ${hasSlideStyle?"rounded-xl shadow-lg bg-white px-8 overflow-hidden":null}`} key={category.id}><a><img src={category.image} alt={category.title} /></a></SwiperSlide>
            })}
            </Swiper> 
     );
}
 
export default SwiperBox;