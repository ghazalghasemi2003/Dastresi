import image_1 from "../../assets/images/available/1.jpg"
import image_2 from "../../assets/images/available/2.jpg"
import image_3 from "../../assets/images/available/3.jpg"
import image_4 from "../../assets/images/available/4.jpg"
import image_5 from "../../assets/images/available/5.jpg"
import image_6 from "../../assets/images/available/6.jpg"
import image_7 from "../../assets/images/available/7.jpg"
import image_8 from "../../assets/images/available/8.jpg"
import image_9 from "../../assets/images/available/9.jpg"
import image_10 from "../../assets/images/available/10.jpg"
import image_11 from "../../assets/images/available/11.jpg"
import ProductsBox from "../ProductsBox/ProductsBox";
import ProductsCard from "../ProductsCard/ProductsCard"
import { useState } from "react"

const Available = () => {
    const availableData=[
        {
            id:"1",
            image:image_1,
            sort:"کابل - مبدل - رابط ",
            title:"کابل HDMI به VGA مک دودو مدل Mcdodo CA-7770",
            available:true,
            oldPrice:2945000,
            newPrice:2445000,
            topCircles:[
                {
                    id:"12",
                    color:"bg-black"
                }
            ]
        },
        {
            id:"2",
            image:image_2,
            sort:"هولدر موبایل",
            title:"هولدر وکیوم چرخش 360 درجه مک دودو مدل Mcdodo TB-8420",
            available:true,
            oldPrice:null,
            newPrice:2200000,
            topCircles:[
                {
                    id:"13",
                    color:"bg-black"
                }
            ]
        },
        {
            id:"3",
            image:image_3,
            sort:"گجت هوشمند",
            title:"چراغ قوه شارژی گرین لاین مدل Green Lion GNKYLGTFL9BK",
            available:true,
            oldPrice:null,
            newPrice:1990000,
            topCircles:[
                {
                    id:"14",
                    color:"bg-black"
                }
            ]
        },
        {
            id:"4",
            image:image_4,
            sort:"شارژر فندکی",
            title:"شارژر فندکی 130 واتی با کابل متصل تایپ سی مک دودو مدل Mcdodo CC-8710",
            available:true,
            oldPrice:null,
            newPrice:6500000,
            topCircles:[
                {
                    id:"15",
                    color:"bg-black"
                }
            ]
        },
        {
            id:"5",
            image:image_5,
            sort:"اسپیکر",
            title:"اسپیکر بلوتوثی Palma Pro گرین لاین مدل Green Lion GNPLPWSPKRBK",
            available:true,
            oldPrice:null,
            newPrice:4500000,
            topCircles:[
                {
                    id:"16",
                    color:"bg-black"
                }
            ]
        },
        {
            id:"6",
            image:image_7,
            sort:"هولدر موبایل",
            title:"هولدر خودرو مک دودو مدل Mcdodo CM-8720",
            available:true,
            oldPrice:2900000,
            newPrice:2550000,
            topCircles:[
                {
                    id:"17",
                    color:"bg-white"
                }
            ]
        },
        {
            id:"7",
            image:image_8,
            sort:"هولدر موبایل",
            title:"هولدر مگ سیف GX-72 گرین لاین مدل Green Lion GNGX72CUPHBK",
            available:true,
            oldPrice:null,
            newPrice:3400000,
            topCircles:[
                {
                    id:"18",
                    color:"bg-black"
                }
            ]
        },
        {
            id:"8",
            image:image_9,
            sort:"هولدر موبایل",
            title:"هولدر مگ سیف GX-73 گرین لاین مدل Green Lion GNGX73CUPHBK",
            available:true,
            oldPrice:null,
            newPrice:3400000,
            topCircles:[
                {
                    id:"19",
                    color:"bg-black"
                }
            ]
        },
        {
            id:"9",
            image:image_10,
            sort:"گجت هوشمند",
            title:"بند سنجش ضربان قلب سینه‌ای Cardio Band گرین لاین مدل Green Lion GNBND4CHSTBK",
            available:true,
            oldPrice:null,
            newPrice:9500000,
            topCircles:[
                {
                    id:"20",
                    color:"bg-black"
                }
            ]
        },
        {
            id:"10",
            image:image_11,
            sort:"هاب تایپ سی",
            title:"هاب تایپ سی پاورولوژی 13 کاره مدل Powerology Nexis PWDC4DBBK",
            available:true,
            oldPrice:13500000,
            newPrice:11500000,
            topCircles:[
                {
                    id:"21",
                    color:"bg-black"
                }
            ]
        },
        {
            id:"11",
            image:image_6,
            sort:"گجت هوشمند",
            title:"ماساژور برقی چشم گرین لاین مدل Green Lion GNEYEMSG41WH",
            available:true,
            oldPrice:null,
            newPrice:6700000,
            topCircles:[
                {
                    id:"22",
                    color:"bg-gray-500"
                },
                {
                    id:"23",
                    color:"bg-gray-500"
                },
            ]
        },
    ]
    const [colorChange,setColorChange]=useState<null|string>(null)
    const handleColorChange=(id:string)=>{
        setColorChange(id)
    }
    const handleColorDefault=()=>{
        setColorChange(null)
    }
    return ( 
        <ProductsBox title={"همین الان موجود شد..."}>
            {availableData.map(item=>{
                return <ProductsCard handleMouseEnter={()=>handleColorChange(item.id)} handleMouseLeave={handleColorDefault} key={item.id} productInfo={item} HandleActive={colorChange}/>
            })}
        </ProductsBox>
    );
}
 
export default Available;