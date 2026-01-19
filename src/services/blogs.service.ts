
import { env } from "@/env"

// {next:{revalidate:10} mixed between static and dynamic
const API_URL=env.API_URL
interface GetBlogsParams{
    isFeatured?:boolean,
    search?:string
}
interface OptionsParams{
    cache?:RequestCache,
    revalidate?:number
    
}
export const blogsServices={
    getBolgesPost:async(params?:GetBlogsParams,options?:OptionsParams)=>{
        try {
            const url=new URL(`${API_URL}/posts`)
            // console.log("first url",url.toString())
            // console.log("second",Object.entries(params))
            
           
            // 
           if(params){
                Object.entries(params).forEach(([key,value])=>{
                    if(value !== undefined && value !== null && value!==""){
                        url.searchParams.append(key,value)
                    }

             })
             }
             console.log(url)
             const config:RequestInit={}
             if(options?.cache){
                config.cache=options.cache
             }
             if(options?.revalidate){
                config.next={revalidate:options.revalidate}
             }
            const res= await fetch(url.toString(),config)
            const data= await res.json()
            return{data:data,error:null}
        }
         catch (error) {
            return {data:null,error:{message:"something went wronges"}}
        }
    }
}