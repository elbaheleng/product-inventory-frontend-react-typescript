import axios from "axios";

export const commonApi = async(httpmethod : string, url:string, reqBody?:object, reqHeader?:object) =>{
    const reqConfig= {
        method:httpmethod ,
        url,
        data:reqBody,
        headers:reqHeader
    }
    return await axios(reqConfig).then((res)=>{
        return res
    }).catch((err)=>{
        return err
    })
}