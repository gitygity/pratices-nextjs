import { useEffect, useState } from "react"

export const useDebounce=(phrase:string,delay:number)=>{
const [debouncedValue,setDebouncedValue]=useState(phrase)

    useEffect(()=>{
        let timer=setTimeout(()=>{
            setDebouncedValue(phrase)
        },delay)

        return ()=> clearTimeout(timer)
    },[delay,phrase])


    return debouncedValue

}