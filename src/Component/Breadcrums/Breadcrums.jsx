import React from 'react'
import './Breadcrums.css'
import arrow_icon from '../../assets/arrow_icon.png'
function Breadcrums(props) {
    const {product}=props;
  return (
    <div className='bredcrums'>
        Home <img src={arrow_icon} alt="" height='10px' />
         Shop <img src={arrow_icon} height='10px'></img>
        {product.category}<img src={arrow_icon} height='10px'>
        </img>{product.name}
        </div>
  )
}

export default Breadcrums