import { ChevronDown, ChevronLeft } from "lucide-react";
export interface DesktopMenuType{
    menuItem:MenuItemType;
    handleDropDownShow:(index:string)=>void;
    handleDropDownHide:()=>void;
    dropDown:string|null;
    handleSubMenuShow:(index:string)=>void;
    handleSubMenuHide:()=>void;
    subMenu:string|null;
    isTwoLast:boolean;
    isLast:boolean;
}
export interface MenuItemType{
    id:string;
    menuText:string;
    dropDown:{id:string;text:string;subMenu:[]|{id:string;text:string}[]}[]
}
const DesktopMenuItems = ({menuItem,handleDropDownShow,handleDropDownHide,dropDown,handleSubMenuShow,handleSubMenuHide,subMenu,isTwoLast,isLast}:DesktopMenuType) => {
    return ( 
        <div className="relative text-gray-600 text-xs last-of-type:*:pl-[unset] last-of-type:*:pr-3 last-of-type:*:left-0 nth-of-type-[7]:*:left-0" 
        onMouseEnter={()=>handleDropDownShow(menuItem.id)} onMouseLeave={handleDropDownHide}>
            <div className="flex items-center gap-2 text-xs py-2 pl-3">
                <span>{menuItem.menuText}</span>
                <ChevronDown className="w-4"/>
            </div>
            {dropDown===menuItem.id && <div data-button className={`absolute z-10 bg-white shadow ${isTwoLast?"left-0":"right-0"} ${isLast?"pr-[unset]! w-314 h-48 flex flex-col flex-wrap gap-x-px bg-gray-300!":"w-70 pt-2"}`}>
                {menuItem.dropDown.map(elem=>{
                    return <div key={elem.id} className="bg-white **:data-item:hover:bg-gray-100 **:data-item:hover:text-blue-500">
                        {elem.subMenu.length==0
                            ?<a data-item className="p-2 text-xs flex items-center">{elem.text}</a>
                            :<div  className="relative" onMouseEnter={()=>handleSubMenuShow(elem.id)} onMouseLeave={handleSubMenuHide}>
                                <a data-item className="flex items-center p-2 justify-between text-xs">
                                    <span>{elem.text}</span>
                                    <ChevronLeft className="w-3.5"/>
                                </a>
                                {subMenu===elem.id && <div className={`absolute bg-white top-0 flex flex-col w-60 shadow ${isTwoLast?"left-full":"right-full"} ${subMenu?"block":"hidden"}`}>
                                    {elem.subMenu.map(item=>{
                                        return <a data-item className="p-2">{item.text}</a>
                                    })}
                                </div>}
                            </div>
                        }
                    </div>
                })}
            </div>
            }
        </div>
     );
}
 
export default DesktopMenuItems;
