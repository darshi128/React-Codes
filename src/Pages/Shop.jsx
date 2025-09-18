import React from 'react'
import Hero from '../Component/Hero/Hero'
import Popular from '../Component/Popular/Popular'
import Offer from '../Component/Offers/Offer'
import NewCollection from '../Component/NewCollections/NewCollection'
import NewsaLetter from '../Component/NewsLetter/NewsaLetter'

function Shop() {
  return (
    <div>
      <Hero></Hero>
      <Popular></Popular>
      <Offer></Offer>
      <NewCollection></NewCollection>
      <NewsaLetter></NewsaLetter>
    
    </div>
  )
}

export default Shop