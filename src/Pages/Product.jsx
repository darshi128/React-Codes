import React, { useContext } from 'react'
import { ShopContext } from '../Component/Context/ShopContext'
import { useParams } from 'react-router-dom'
import Breadcrums from '../Component/Breadcrums/Breadcrums';
import ProductDisplay from '../Component/ProductDisplay/ProductDisplay';
import Discription from '../Component/Discription/Discription';
import RelatedProducts from '../Component/RelatedProducts/RelatedProducts';

function Product(){
  const {all_product}=useContext(ShopContext)
  const {productId}= useParams();
  const product = all_product.find((e)=>e.id==productId);
  return (
    <>
    <Breadcrums product={product}></Breadcrums>
    <ProductDisplay product={product}></ProductDisplay>
    <Discription></Discription>
    <RelatedProducts></RelatedProducts>
    </>
  )
}

export default  Product