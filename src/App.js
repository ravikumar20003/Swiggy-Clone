import React from "react";
import ReactDom from "react-dom/client";
import Restaurant from "./Components/Restaurant";
import Home from "./Components/Home";
import { BrowserRouter, Routes, Route } from "react-router";
import RestaurantMeanu from "./Components/RestaurantMeanu";
import SearchFood from "./Components/SearchFood";
import SecondaryHome from "./Components/SecondaryHome";
import { store } from "./Stored/Store";
import { Provider } from "react-redux";
import Checkout from "./Components/Checkout";

function App(){
    

return(

    <>
    <Provider store={store}>
    <BrowserRouter >
    <Routes>
        <Route path="/" element={<Home></Home>}></Route>
        <Route element={<SecondaryHome></SecondaryHome>}>
        <Route path="/restaurant" element={<Restaurant></Restaurant>}></Route>
        <Route path="/city/delhi/:id" element={<RestaurantMeanu></RestaurantMeanu>}></Route>
        <Route path="/city/delhi/:id/search" element={<SearchFood></SearchFood>}></Route>
        </Route>
        <Route path="/Checkout" element={<Checkout></Checkout>}></Route>
    </Routes>
    </BrowserRouter>
    </Provider>
    </>
   )
   
}


ReactDom.createRoot(document.getElementById("root")).render(<App/>)
