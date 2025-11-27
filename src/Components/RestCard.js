import { Link } from "react-router"

export default function RestCard({restInfo}){

    return(
        <Link to={"/city/delhi/" + restInfo?.info?.id}>
        <div className="max-w-[280px] mb-2 transform transition duration-200 hover:scale-95">
        <img className="w-70 h-45 object-cover rounded-xl" src={"https://media-assets.swiggy.com/swiggy/image/upload/" + restInfo.info.cloudinaryImageId}></img>
        <div className="w-[95%] mx-auto mt-3">
        <div className="font-bold text-lg line-clamp-1 overflow-hidden">{restInfo?.info?.name}</div>
        <div className="flex items-center gap-2">
        <div className="inline-flex items-center justify-center bg-green-800 h-5 rounded-full p-1">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="white"
        viewBox="0 0 24 24"
        stroke="none"
        className="w-3 h-3"
      >
        <path d="M12 .587l3.668 7.568L24 9.75l-6 5.857L19.335 24 12 19.897 4.665 24 6 15.607 0 9.75l8.332-1.595z" />
      </svg>
    </div>
        <span className="text-lg">{restInfo?.info?.avgRating}</span>
        <span className="text-lg font-semibold">{restInfo?.info?.sla?.slaString}</span>
        </div>

        <div className="text-gray-500 line-clamp-1">{restInfo?.info?.cuisines.join(", ")}</div>
        </div>
        </div>
        </Link>
    )
}