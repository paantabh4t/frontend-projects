import { useEffect,useState } from "react";

function useCurrencyInfo(currency){
    const [data, setData] = useState({})
    useEffect(() => {
        fetch(`https://v6.exchangerate-api.com/v6/6294db06571d512114192a56/latest/${currency}`)
        .then((response) => response.json())
        .then((response) => setData(response[currency]))
        console.log(data);
    }, [currency])
    console.log(data);
    return data

}

export default useCurrencyInfo;