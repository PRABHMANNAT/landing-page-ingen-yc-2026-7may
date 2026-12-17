"use client"
import {useState,useEffect} from "react"
export function CookieSettingsButton(){
 const [value,set]=useState("essential")
 const [message,report]=useState("")
 useEffect(()=>{try{set(localStorage.getItem("ingen.cookie-preferences")||"essential")}catch{}},[])
 return <fieldset><legend>Website analytics are currently off.</legend>{["essential","analytics"].map(key=><button className="btn" key={key} aria-pressed={key===value} onClick={()=>{
 set(key)
 try{localStorage.setItem("ingen.cookie-preferences",key);report("Preference saved.")}catch{report("Storage is unavailable in this browser.")}
 }}>{key==="essential"?"Essential only":"Allow analytics"}</button>)}<p role="status">{message}</p></fieldset>
}
