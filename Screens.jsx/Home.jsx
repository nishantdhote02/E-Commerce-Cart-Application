import React, { useContext } from 'react'
import { MyStore } from '../src/Mycontext';
import Product from './Product';

const Home = () => {
    let {product}=useContext(MyStore);
  return (
    <div className='flex flex-wrap gap-6'>
       {
        product.map((elem)=>{
            return <Product key={elem.id} elem={elem}/>
        })
       }
    </div>
  )
}

export default Home