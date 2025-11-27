

export default function DineCard({RestData}){


    return(
       <div className="max-w-sm flex-none">

        <a target="_blank" href={RestData?.cta?.link}>
  <div className="relative">
    <img
      className="w-80 h-52 object-cover"
      src={
        "https://media-assets.swiggy.com/swiggy/image/upload/" +
        RestData?.info?.mediaFiles?.[0]?.url
      }
      alt={RestData?.info?.name || "Restaurant Image"}
    />

    {/* Gradient background behind text */}
    <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-black to-transparent z-10"></div>

    {/* Text on top of gradient */}
    <p className="absolute bottom-2 left-2 text-xl font-bold text-white z-20">
      {RestData?.info?.name}
    </p>
    <p className="absolute bottom-2 right-2 font-bold text-xl text-white z-20">
      {RestData?.info?.rating?.value}
    </p>
  </div>
  </a>
</div>

    )
}