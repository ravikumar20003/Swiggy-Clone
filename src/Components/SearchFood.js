import { useState, useEffect } from "react";
import { useParams } from "react-router"


export default function SearchFood(){

    const [food, setFood] = useState("");

    const[RestData,setRestData] = useState([])

    const {id} = useParams();


    useEffect(()=>{
        
                async function fetchData() {
        
                    const proxyServer = "https://cors-anywhere.herokuapp.com/";
                    const swiggyApi = `https://www.swiggy.com/mapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=28.6542&lng=77.2373&restaurantId=${id}`;
                    const response = await fetch(proxyServer+swiggyApi)
                    const data = await response.json();
                    const tempData = data?.data?.cards[5]?.groupedCard?.cardGroupMap?.REGULAR?.cards;
                    const filterData = tempData.filter((item) => 'title' in item?.card?.card); 
                    console.log(filterData)
                    setRestData(filterData);
                }


            fetchData();
            },[])


    return(
        <div className="w-[80%] mx-auto mt-20">
            <input className="w-full  pl-6 py-4 bg-gray-300 rounded-2xl border text-2xl" onChange={(e)=>setFood(e.target.value)} placeholder="Search here"></input>
        </div>
    )
}