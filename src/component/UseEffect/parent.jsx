import React, {  useEffect, useState } from 'react'

const Parent = () => { 
const [data , setData] =  useState("Adarsh")
const [dataT , setDataT] =  useState("Adarsh")
 const dataset =(e)=> setData(e.target.value)
const datasett =(e)=> setDataT(e.target.value)
 useEffect(()=>{
   const Timer= setInterval(()=>{
    console.log("set interval ")
},2000)

return ()=>{
   clearInterval(Timer)
}

 } ,[ ]) 

//   har ak baar chale ge jasie hi mera  data 
//  JO KISI *000DATA PE DEPENEND
//  JO AK BAAR CHALTE H 
//  CLEAR FUCNTION 


  return (
    <>
    <input type="text"  name={data} value={data}    onChange={dataset}  />
   <p>hey  kaise ho  {data} </p>
    <input type="text" name={dataT} value={dataT}    onChange={datasett} />
   <p>hey  kie chal raha h DATA T {dataT}  </p>

    </>
  )
}


export default Parent