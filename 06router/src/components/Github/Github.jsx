import React, { useEffect, useState } from "react";
import { useLoaderData } from "react-router-dom";

function Github(){
    /*const [deta,setData] = useState([])
    useEffect(() => {
      fetch('https://api.github.com/user/hiteshchoudhary')
      .then(response => response.json())
      .then(date => {
        console.log(data);
        setData(data)
      })  
    }, [])*/
    
    const data = useLoaderData()
    return(
        <div className="text-center m-4 bg-gray-500 p-4 text-3xl">Github followers: {data.followers}
        <img src={data.avatar_url} alt="Git picture" width={300}/>
        </div>
    )
}

export default Github

export const githubInfoLoader = async () => {
    const response = await fetch ('https://api.github.com/user/hiteshchoudhary')
    return response.json()
}