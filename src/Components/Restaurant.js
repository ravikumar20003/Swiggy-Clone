import { useEffect, useState } from "react";
import RestCard from "./RestCard";
import Shimmer from "./Shimmer";


export default function Restaurant(){

    const [RestData, setRestData] = useState([]);

    useEffect(()=>{

        async function fetchData() {

            const proxyServer = "https://cors-anywhere.herokuapp.com/";
            const swiggyApi = "https://www.swiggy.com/dapi/restaurants/list/v5?lat=28.6542&lng=77.2373&is-seo-homepage-enabled=true"
            const response = await fetch(proxyServer+swiggyApi)
            const data = await response.json();

            setRestData(data?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
        }

        fetchData();
    },[])

    // console.log(RestData);

    //shimmer Effect
    if(!RestData || RestData.length === 0){
        return <Shimmer></Shimmer>
    }


    return(
        <div className="flex flex-wrap w-[80%] mx-auto mt-20 gap-5">
            {
                RestData.map((restInfo) => <RestCard key={restInfo?.info?.id} restInfo={restInfo}></RestCard>)
            }
        </div>
    )
}