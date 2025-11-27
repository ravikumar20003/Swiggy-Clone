import { useSelector } from "react-redux"


export default function Checkout(){

    const items = useSelector(state => state.cartslice.items);

    return(
        <>
        {
            items.map((value) => <div className="text-3xl text-center">{value.name}</div>)
        }
        </>
    )
}