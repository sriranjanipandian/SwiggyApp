import React from "react";
import Header from "./components/Header";
import Body from "./components/Body";
//App Layout


const AppLayout = () => {
  return(
    <div className ="app">
      <Header/>
      <Body/>
    </div>
  )
}


export  {AppLayout};