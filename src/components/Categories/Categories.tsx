import image_1 from "../../assets/images/categories/battery1.png"
import image_2 from "../../assets/images/categories/gaming2.png"
import image_3 from "../../assets/images/categories/cable3.png"
import image_4 from "../../assets/images/categories/adapto4.png"
import image_5 from "../../assets/images/categories/powerbank5.png"
import image_6 from "../../assets/images/categories/handsfree6.png"
import image_7 from "../../assets/images/categories/HolderNegahdarande7.png"
import image_8 from "../../assets/images/categories/mobadelRabet8.png"
// import { Swiper, SwiperSlide } from "swiper/react"
// import { Autoplay, Navigation} from "swiper/modules"
import 'swiper/css';
import 'swiper/css/navigation';
import SwiperBox from "../SwiperBox/SwiperBox"
const Categories = () => {
    const categoriesData=[
        {
            id:"1",
            image:image_1,
            title:"باتری"
        },
        {
            id:"2",
            image:image_2,
            title:"لوازم گیمینگ"
        },
        {
            id:"3",
            image:image_3,
            title:"کابل شارژ"
        },
        {
            id:"4",
            image:image_4,
            title:"آداپتور و شارژر"
        },
        {
            id:"5",
            image:image_5,
            title:"پاوربانک و لوازم"
        },
        {
            id:"6",
            image:image_6,
            title:"هندزفری و هدست"
        },
        {
            id:"7",
            image:image_7,
            title:"هولدر و نگهدارنده"
        },
        {
            id:"8",
            image:image_8,
            title:"مبدل و رابط"
        }
    ]
    return ( 
        <section className="max-w-313 mx-auto flex flex-col items-center gap-2 md:gap-4 py-12">
            <span className="font-semibold text-2xl">دسته‌بندی‌های منتخب</span>
            {/* start mobile size section */}
            <div className="w-full grid grid-cols-2 md:hidden">
                {categoriesData.filter(category=>Number(category.id)<7)
                .map(category=>{
                    return <a key={category.id} className="p-2 flex items-center justify-center"><img src={category.image} alt={category.title} /></a>
                })
                }
            </div>
            {/* end mobile size section */}
            {/* start desktop size section */}
            <div className="w-full hidden md:block">
                {/* <Swiper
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
                className="mySwiper rounded-2xl overflow-hidden"
                >
                {categoriesData.map(category=>{
                    return <SwiperSlide><a><img src={category.image} alt={category.title} /></a></SwiperSlide>
                })}
                </Swiper> */}
                <SwiperBox data={categoriesData} hasSlideStyle={false} swiperStyle={false}/>
            </div>
            {/* end desktop size section */}
        </section>
     );
}
 
export default Categories;