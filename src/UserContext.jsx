import { createContext,useContext } from "react";

let mycontext=createContext();

export default function useContext(){

    let watch={
        cname:"titan",
        price:5000
    };

    return <mycontext.Provider value={watch}>
        <fun/>
    </mycontext.Provider>
}