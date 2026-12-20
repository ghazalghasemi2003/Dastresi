import image_1 from "../../assets/images/topSales/1.jpg"
import image_2 from "../../assets/images/topSales/2.jpg"
import image_3 from "../../assets/images/topSales/2.jpg"
import image_4 from "../../assets/images/topSales/3.jpg"
import image_5 from "../../assets/images/topSales/4.jpg"
import image_6 from "../../assets/images/topSales/5.jpg"
import image_7 from "../../assets/images/topSales/6.jpg"
import image_8 from "../../assets/images/topSales/7.jpg"
import image_9 from "../../assets/images/topSales/8.jpg"
import image_10 from "../../assets/images/topSales/9.jpg"
import image_11 from "../../assets/images/topSales/10.jpg"
import { useState } from "react"
import ProductsBox from "../ProductsBox/ProductsBox"
import ProductsCard from "../ProductsCard/ProductsCard"
const TopSales = () => {
    const topSalesData=[
        {
            id:"1",
            image:image_1,
            sort:"کابل شارژ  تایپ سی به لایتنینگ",
            title:"کابل شارژ تایپ سی به لایتنینگ 36 واتی 1.2 متری قطع کن دار مک دودو مدل Mcdodo CA-0870",
            available:true,
            oldPrice:null,
            newPrice:1750000,
            topCircles:[
                {
                    id:"11",
                    color:"bg-black"
                }
            ]
        },
        {
            id:"2",
            image:image_2,
            sort:"باتری شارژی",
            title:"باتری نیم قلمی قابل شارژ تسکو مدل Tsco TBL 10",
            available:true,
            oldPrice:null,
            newPrice:950000,
            topCircles:[
                {
                    id:"12",
                    color:"bg-pink-600"
                }
            ]
        },
        {
            id:"3",
            image:image_3,
            sort:"باتری شارژی",
            title:"باتری نیم قلمی قابل شارژ تسکو مدل Tsco TBL 20",
            available:true,
            oldPrice:null,
            newPrice:950000,
            topCircles:[
                {
                    id:"13",
                    color:"bg-pink-600"
                }
            ]
        },
        {
            id:"4",
            image:image_4,
            sort:"لوازم جانبی موبایل و کامپیوتر",
            title:"شارژر دیواری راوپاور 20 واتی گان5 مدل Ravpower RP-PC1055",
            available:true,
            oldPrice:2050000,
            newPrice:1550000,
            topCircles:[
                {
                    id:"14",
                    color:"bg-white"
                }
            ]
        },
        {
            id:"5",
            image:image_5,
            sort:"گجت هوشمند",
            title:"پمپ باد گرین INFLATOR مدل Green Lion GNTYIRNFBK",
            available:true,
            oldPrice:5770000,
            newPrice:4990000,
            topCircles:[
                {
                    id:"15",
                    color:"bg-black"
                }
            ]
        },
        {
            id:"6",
            image:image_6,
            sort:"شارژر دیواری",
            title:"شارژر دیواری 67 واتی گان با کابل تایپ سی مک دودو مدل Macdodo CH-410",
            available:true,
            oldPrice:5931000,
            newPrice:5695000,
            topCircles:[
                {
                    id:"16",
                    color:"bg-black"
                },
                {
                    id:"17",
                    color:"bg-white"
                }
            ]
        },
        {
            id:"7",
            image:image_7,
            sort:"شارژر دیواری",
            title:"شارژر دیواری 25 وات هادرون مدل Hadron C1011",
            available:true,
            oldPrice:2100000,
            newPrice:2070000,
            topCircles:[
                {
                    id:"18",
                    color:"bg-black"
                },
                {
                    id:"19",
                    color:"bg-black"
                }
            ]
        },
        {
            id:"8",
            image:image_8,
            sort:"باتری آلکالاین",
            title:"باتری نیم قلم 10 تایی شیائومی مدل Xiaomi ZI7",
            available:true,
            oldPrice:null,
            newPrice:1200000,
            topCircles:[
                {
                    id:"20",
                    color:"bg-blue-600"
                }
            ]
        },
        {
            id:"9",
            image:image_9,
            sort:"باتری آلکالاین",
            title:"باتری قلمی 10تایی شیائومی مدل Xiaomi ZI5",
            available:true,
            oldPrice:null,
            newPrice:1200000,
            topCircles:[
                {
                    id:"21",
                    color:"bg-blue-600"
                }
            ]
        },
        {
            id:"10",
            image:image_10,
            sort:"ماوس و کیبورد و پدموس",
            title:"کیبورد بلوتوثی مافی مدل Mofii Phoenix",
            available:true,
            oldPrice:3190000,
            newPrice:2990000,
            topCircles:[
                {
                    id:"22",
                    color:"bg-black"
                }
            ]
        },
        {
            id:"11",
            image:image_11,
            sort:"هندزفری بلوتوثی",
            title:"هندزفری بلوتوثی ورزشی القایی پاورولوژی مدل Powerology Pwlau008",
            available:false,
            oldPrice:null,
            newPrice:100000,
            topCircles:[
                {
                    id:"23",
                    color:"bg-black"
                }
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
        <ProductsBox title={"پرفروش‌ترین محصولات"}>
            {topSalesData.map(item=>{
                return <ProductsCard handleMouseEnter={()=>handleColorChange(item.id)} handleMouseLeave={handleColorDefault} key={item.id} productInfo={item} HandleActive={colorChange}/>
            })}
        </ProductsBox>
     );
}
 
export default TopSales;