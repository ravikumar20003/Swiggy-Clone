

export default function GroceryCard({groceryData}){

    return(
        <div className="flex-none">
        <a href={groceryData?.action?.link}>
            <img className="w-40 h-50 mt-10 " src={"https://media-assets.swiggy.com/swiggy/image/upload/" + groceryData?.imageId}></img>
        </a> 
        
            <h1 className="text-center">{groceryData?.action?.text}</h1>
       
        </div>
    )
}