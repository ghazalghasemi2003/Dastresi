import image_1 from "../../assets/images/favoriteBrands/1.jpg"
import image_2 from "../../assets/images/favoriteBrands/2.jpg"
import image_3 from "../../assets/images/favoriteBrands/3.jpg"
import image_4 from "../../assets/images/favoriteBrands/4.jpg"
import image_5 from "../../assets/images/favoriteBrands/5.png"
import image_6 from "../../assets/images/favoriteBrands/6.jpg"
import image_7 from "../../assets/images/favoriteBrands/7.jpg"
import SwiperBox from "../SwiperBox/SwiperBox"
const FavoriteBrands = () => {
    const FavoriteBrandsData=[
        {
            id:"1",
            image:image_1,
            title:"ایس فست"
        },
        {
            id:"2",
            image:image_2,
            title:"انکر"
        },
        {
            id:"3",
            image:image_3,
            title:"راوپاور"
        },
        {
            id:"4",
            image:image_4,
            title:"مک دودو"
        },
        {
            id:"5",
            image:image_5,
            title:"سومو"
        },
        {
            id:"6",
            image:image_6,
            title:"کملیون"
        },
        {
            id:"7",
            image:image_7,
            title:"پاورولوژی"
        }
    ]
    return ( 
        <section className="max-w-313 mx-auto flex flex-col gap-6 md:gap-4 py-8">
            <span className="font-semibold text-2xl px-2">محبوب ترین برندها</span>
            <div className="w-full">
                <SwiperBox data={FavoriteBrandsData} hasSlideStyle={true} swiperStyle={true}/>
            </div>
        </section>
     );
}
 
export default FavoriteBrands;