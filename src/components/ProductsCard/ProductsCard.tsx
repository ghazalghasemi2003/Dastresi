import type React from "react";

interface dataType{
    productInfo: obj,
    handleMouseEnter:()=>void,
    handleMouseLeave:()=>void,
    HandleActive:string|null
}
interface obj{
    id:string,
    image:string,
    sort:string,
    title:string,
    available:boolean,
    oldPrice:number|null,
    newPrice:number,
    topCircles:{id:string,color:string}[]
}
const ProductsCard:React.FC<dataType> = ({productInfo,handleMouseEnter,handleMouseLeave,HandleActive}) => {
    
    return ( 
        <div onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave} className="relative flex flex-col items-center justify-center gap-2 cursor-pointer">
            <img className="w-full" src={productInfo.image} alt="" />
            <div className="flex flex-col gap-2 items-center justify-center w-full">
                <span className="hidden md:block text-xs">{productInfo.sort}</span>
                <h3 className={`text-sm line-clamp-2 text-center w-full lg:min-h-10! bg-white ${HandleActive===productInfo.id?"text-blue-500":"text-grayy-500"}`}>{productInfo.title}</h3>
                {productInfo.available
                    ?<div className="flex flex-col items-center gap-2 bg-white w-full md:items-end md:px-2">
                        {productInfo.oldPrice!==null
                            ?<div className="text-sm h-4.75 relative w-fit brfore:content-[''] before:absolute before:h-px before:w-full before:bg-black before:top-1/2">{productInfo.oldPrice.toLocaleString()}</div>
                            :<div className="p-2.5"></div>
                        }
                        <div className="flex items-center justify-center gap-1">
                            <span className="text-lg text-blue-700 font-semibold">{productInfo.newPrice.toLocaleString()}</span>
                            <span className="text-xs text-gray-500">تومان</span>
                        </div>
                    </div>
                    :<div className="bg-red-100 text-red-500 border-t-0.5 border-red-500 text-sm w-full flex items-center justify-center p-4.25">ناموجود</div>
                }
            </div>
            <div className="hidden md:flex flex-col gap-2 absolute left-4 top-4 h-fit!">
                {productInfo.topCircles.map(circle=>{
                    return <div key={circle.id} className={`rounded-full w-3! h-3! shadow-lg ${circle.color}`}></div>
                })}
            </div>
        </div>
     );
}
 
export default ProductsCard;
