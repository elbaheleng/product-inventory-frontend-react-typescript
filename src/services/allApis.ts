import { serverurl } from "./serverurl";
import { commonApi } from "./commonApi";

//add product
export const addProductApi = async(reqBody:object) =>{
    return await commonApi('POST',`${serverurl}/add-product`,reqBody)
}
//get all products
export const getAllProductsApi = async(searchKey?:string) =>{
    return await commonApi('GET',`${serverurl}/get-all-products?search=${searchKey}`)
}
//get a product
export const getAProductApi = async(_id:string) =>{
    return await commonApi('GET',`${serverurl}/get-a-product/${_id}`)
}
//edit a product
export const editAProductApi = async(_id:string,reqBody:object) =>{
    return await commonApi('PUT',`${serverurl}/edit-a-product/${_id}`,reqBody)
}
//delete a product
export const deleteProductApi = async(_id:string) =>{
    return await commonApi('DELETE',`${serverurl}/delete-product/${_id}`)
}