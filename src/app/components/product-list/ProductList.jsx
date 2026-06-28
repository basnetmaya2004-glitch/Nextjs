"use client"
import React from 'react'
import { ProductCard } from '../common/ProductCard';

export default function ProductList({data}){
    let [product,setproduct]=useState(data)
  return (
    <div>
        <div className='max-w-[1320px] mx-auto'>
<div className="grid grid-cols-4 gap-4">
          {product.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>

        </div>

    </div>
  )
}
