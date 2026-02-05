import React, { useContext } from 'react'
import { MyStore } from '../src/Mycontext';
import { useParams } from 'react-router';

const Productdetail = () => {
   const {product} = useContext(MyStore);
   let {id}=useParams();
 
  const singleProduct = product.find(
    (item) => item.id == id
  )

  if (!singleProduct) {
    return <p className="text-center mt-10">Product not found</p>
  }  

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-500">
        <div className="bg-white p-6 rounded-xl shadow w-96 flex flex-col gap-1">
          <h1 className='text-xl font-bold self-center'>Product Detail</h1>
        <img
          src={singleProduct?.image}
          className="w-full h-48 object-cover rounded"
        />
        <h1 className="text-2xl font-bold mt-4">BrandName:{singleProduct?.name}</h1>
        <p className="text-green-600 text-xl mt-2">Price:{singleProduct?.price}</p>
        
        <p className="mt-2 text-gray-700 font-medium">Desc=>{singleProduct?.description}</p>
      </div>
    </div>
  )
}

export default Productdetail