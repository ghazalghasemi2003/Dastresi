import { Swiper, SwiperSlide } from "swiper/react"
import image_1 from "../../assets/images/first-banner/1.png"
import image_2 from "../../assets/images/first-banner/2.jpg"
import image_3 from "../../assets/images/first-banner/3.jpg"
import image_4 from "../../assets/images/first-banner/4.jpg"
import image_5 from "../../assets/images/first-banner/5.jpg"
import { Autoplay, EffectFade, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/pagination';
const Banner = () => {
    const bannerData=[
        {
            id:"1",
            image:image_1
        },
        {
            id:"2",
            image:image_2
        },
        {
            id:"3",
            image:image_3
        },
        {
            id:"4",
            image:image_4
        },
        {
            id:"5",
            image:image_5
        }
    ]
    return ( <section className="max-w-313 mx-auto flex items-center justify-center p-8">
        <Swiper
        spaceBetween={30}
        effect={'fade'}
        autoplay={{
          delay: 2500,
        }}
        pagination={{
          clickable: true,
        }}
        modules={[EffectFade, Pagination,Autoplay]}
        className="mySwiper rounded-2xl overflow-hidden"
      >
        {bannerData.map(banner=>{
            return (
                <SwiperSlide key={banner.id} className="h-39.5! sm:h-75.25! md:h-92! lg:h-110!">
                    <a className="cursor-pointer"><img className="h-full w-full" src={banner.image} alt="" /></a>
                </SwiperSlide>
            )
        })}
      </Swiper>
    </section> );
}
 
export default Banner;