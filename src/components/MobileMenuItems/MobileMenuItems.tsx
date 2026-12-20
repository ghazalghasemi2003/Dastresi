import { ChevronDown, ChevronLeft } from "lucide-react";
export interface MobileMenuType{
    menuItem:MenuItemType;
    handleDropDown:(index:string)=>void;
    activedropdown:null|string;
    handleSubmenu:(index:string)=>void;
    activesubmenu:null|string;
}
export interface MenuItemType{
    id:string;
    menuText:string;
    dropDown:{id:string;text:string;subMenu:[]|{id:string;text:string}[]}[]
}
const MobileMenuItems = ({menuItem,handleDropDown,activedropdown,handleSubmenu,activesubmenu}:MobileMenuType) => {
    return ( 
        <div>
            <div className="bg-white flex items-center p-4 justify-between" onClick={()=>handleDropDown(menuItem.id)}>
                <span>{menuItem.menuText}</span>
                <ChevronDown className="w-4"/>
            </div>
            {   activedropdown===menuItem.id && 
                <div className={`bg-gray-100 mr-2 pt-4 pr-4 flex flex-col gap-4`}>
                <a className="flex items-center gap-0.5 w-fit text-gray-400">
                    <span className="text-sm">همه موارد این دسته</span>
                    <ChevronLeft className="w-4"/>
                </a>
                {menuItem.dropDown.map(elem=>{
                    return <div key={elem.id}>
                    {elem.subMenu.length==0
                    ?<a className="p-2 text-sm flex items-center pr-[unset]">{elem.text}</a>
                    :<div>
                        <a className="flex items-center p-2 pr-[unset] gap-1 text-sm"  onClick={()=>handleSubmenu(elem.id)}>
                            <span>{elem.text}</span>
                            <ChevronDown className="w-3.5"/>
                        </a>
                        { activesubmenu===(elem.id) && <div className="pr-4 pt-4 flex flex-col gap-5 relative before:content-[''] before:absolute before:w-0.5 before:bg-red-500 before:top-0 before:right-0 before:h-full before:z-50">
                            <a href="" className="flex items-center gap-0.5 w-fit text-gray-500">
                                <span className="text-sm">همه موارد این دسته</span>
                                <ChevronLeft className="w-3.5"/>
                            </a>
                            <div className="flex flex-col">
                                {elem.subMenu.map(item=>{
                                return <a href="" className="text-xs p-2 pr-[unset]">{item.text}</a>
                            })}
                            </div>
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
 
export default MobileMenuItems;
