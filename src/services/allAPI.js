import axiosConfig from "./axiosConfig";
import { baseUrl } from "./baseUrl";

export const addStudentApi=async(reqBody)=>{
  return  await axiosConfig('post',`${baseUrl}/students`,reqBody)
}
export const getStudentApi=async()=>{
    return await axiosConfig('get',`${baseUrl}/students`,"")
}
export const deleteStudentApi=async(id)=>{
    return await axiosConfig('delete',`${baseUrl}/students/${id}`,{})
}
export const editStudentApi=async(id,reqBody)=>{
    return await axiosConfig('put',`${baseUrl}/students/${id}`,reqBody)
}
