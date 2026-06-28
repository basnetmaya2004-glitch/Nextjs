import { getProductDetails } from '@/api-services/productApi';
import ProductDetailsData from '@/app/components/product-list/productDetail';
import React from 'react'
import { notFound } from 'next/navigation';

export let metadata={};
export default async function ProductDetails({params}){
let {pid}=await params

let data=await getProductDetails(pid);

metadata.title = data.title;
metadata.description = data.description;

//onsole.log(data);
//if(!data){
  //  notFound()
//}
  return (
    <div>
           
<ProductDetailsData data={data}/>
    </div>
  )
}
