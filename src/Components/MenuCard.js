import { useState } from "react"
import RestInfo from "./RestInfo"

export default function MenuCard({menuItems,foodSelected}){
// console.log(menuItems)
// console.log("First item data:", menuItems?.card);

const [isopen, setIsopen] = useState(true);

if("categories" in menuItems){
    return(
        <div className="w-full">
            <p className="text-2xl font-bold">{menuItems?.title}</p>
            {
                menuItems?.categories?.map((items) => <MenuCard key={items?.title} menuItems={items} foodSelected={foodSelected}></MenuCard>)
            }
        </div>
    )
}

if(!isopen){
    return(
    <div className="w-full">
        <div className="flex justify-between w-full">
        <p className="text-3xl font-bold mb-4">{menuItems?.title}</p>
        <button className="text-5xl mr-20" onClick={()=>setIsopen(!isopen)}>{isopen?'^':'⌄'}</button>
        </div>
        <div className="h-5 bg-gray-200 mt-2 mb-2"></div>
    </div>
    )
}

    
if(foodSelected == 'veg'){
    return(
        <div className="w-full">
            <div className="flex justify-between w-full">
        <p className="text-3xl font-bold mb-4">{menuItems?.title}</p>
        <button className="text-5xl mr-20" onClick={()=>setIsopen(!isopen)}>{isopen?'^':'⌄'}</button>
        </div>
            {
                menuItems?.itemCards?.filter((food) => "isVeg" in food?.card?.info).map((items) => <RestInfo key={items?.card?.info?.id} restData={items?.card?.info}></RestInfo>)
            }

        <div className="h-5 bg-gray-200 mt-2 mb-2"></div>

        </div>
    )
}

if(foodSelected == 'nonveg'){
    return(
        <div className="w-full">
            <div className="flex justify-between w-full">
        <p className="text-3xl font-bold mb-4">{menuItems?.title}</p>
        <button className="text-5xl mr-20" onClick={()=>setIsopen(!isopen)}>{isopen?'^':'⌄'}</button>
        </div>
            {
                menuItems?.itemCards?.filter((food) => !("isVeg" in food?.card?.info)).map((items) => <RestInfo key={items?.card?.info?.id} restData={items?.card?.info}></RestInfo>)
            }

        <div className="h-5 bg-gray-200 mt-2 mb-2"></div>

        </div>
    )
}



    return(
        
        <div className="w-full">
            <div className="flex justify-between w-full">
        <p className="text-3xl font-bold mb-4">{menuItems?.title}</p>
        <button className="text-5xl mr-20" onClick={()=>setIsopen(!isopen)}>{isopen?'^':'⌄'}</button>
        </div>
            {
                menuItems?.itemCards?.map((items) => <RestInfo key={items?.card?.info?.id} restData={items?.card?.info}></RestInfo>)
            }

        <div className="h-5 bg-gray-200 mt-2 mb-2"></div>

        </div>

    )
} 