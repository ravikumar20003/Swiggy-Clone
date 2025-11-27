import { useState,useEffect } from "react";
import { useParams } from "react-router";
import MenuCard from "./MenuCard";
import { Link } from "react-router";

export default function RestaurantMeanu(){

    const [RestData, setRestData] = useState([]);
    const [selected, setSelected] = useState(null);


    let {id} = useParams();
    // console.log(id);

    useEffect(()=>{
    
            async function fetchData() {
    
                const proxyServer = "https://cors-anywhere.herokuapp.com/";
                const swiggyApi = `https://www.swiggy.com/mapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=28.6542&lng=77.2373&restaurantId=${id}`;
                const response = await fetch(proxyServer+swiggyApi)
                const data = await response.json();
                const tempData = data?.data?.cards[5]?.groupedCard?.cardGroupMap?.REGULAR?.cards;
                const filterData = tempData.filter((item) => 'title' in item?.card?.card);
    
                setRestData(filterData);
            }
    
            fetchData();
        },[])
    

        // console.log(RestData);

    return(
        <div>

            <div className="w-[80%] mx-auto mt-10 mb-10">
                <Link to={`/city/delhi/${id}/search`}>
                <p className="w-full text-center py-4 text-2xl rounded-4xl bg-gray-200 ">Search for Dishes</p>
                </Link>
            </div>

            <div className="w-[80%] mx-auto mt-10 mb-10">
                <button className={`text-2xl py-2 px-8 border mr-4 rounded-2xl ${selected==='veg'? "bg-green-600" : "bg-gray-300"} `} onClick={()=>setSelected(selected==='veg'?null:'veg')}>Veg</button>
                <button className={`text-2xl py-2 px-4 border rounded-2xl ${selected==='nonveg'? "bg-red-500" : "bg-gray-300"}`} onClick={()=>setSelected(selected==='nonveg'?null:'nonveg')}>Non Veg</button>
            </div>

        <div className="w-[80%] mx-auto mt-20">
            {
                RestData?.map((menuItems) => <MenuCard key={menuItems?.card?.card?.title} menuItems={menuItems?.card?.card} foodSelected={selected}></MenuCard>)
            }
            
        </div>
        </div>
    )
}