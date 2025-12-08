import React from "react"
const data = {
    name: "mino",
    img:"https://cdn-imgix.headout.com/media/images/c9db3cea62133b6a6bb70597326b4a34-388-dubai-img-worlds-of-adventure-tickets-01.jpg?auto=format&w=1222.3999999999999&h=687.6&q=90&ar=16%3A9&crop=faces&fit=crop",
    list:["a for apple","b for ball","c for cat"],
    button:"click me"

}
export default function Execrise(){

    const handleclick=()=>{
        alert("button clicked");
    }

    return(
        <>
        <div>
            <h1>{data.name}</h1>
            <img src={data.img} alt="image"/>
            <ul>
                {data.list.map((item,index)=>{
                    return <li key={index}>{item}</li>
                })}
            </ul>
            <button onClick={handleclick}>{data.button}</button>
        </div>
        </>
    )
}