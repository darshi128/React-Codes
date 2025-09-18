// import CounterParent from "./Components"
import Shoping from "./ShopingCart/Shoping"


function App() {
  

  return (
    <>
    <h1>hello React</h1>
      {/* <CounterParent></CounterParent> */}
      <Shoping></Shoping>
    </>
  );
}

import { BrowserRouter, Route,Routes} from "react-router-dom"
import Navbar from "./Component/Navbar";
import Shop from "./Pages/Shop";
import ShopCategory from"./Pages/ShopCategory"
import Cart from"./Pages/Cart"
import Product from"./Pages/Product";
import LoginSignUp from"./Pages/LoginSignUp"
import men_banner from './assets/banner.jpg'
import women_banner from './assets/women_banner.avif'
import kids_banner from './assets/kids_banner.jpg'
import Footer from './Component/Footer/Footer'
function App() {
  return (
    <BrowserRouter>
    <Navbar></Navbar>
    <Routes>
      <Route path='/' element={<Shop/>}></Route>
      <Route path='/mens' element={<ShopCategory category="men" banner={men_banner} />}></Route>
      <Route path='/womens' element={<ShopCategory category="women" banner={women_banner} />}></Route>
      <Route path='/kids' element={<ShopCategory category="kid" banner={kids_banner}/>}></Route>
      <Route path="/product" element={<Product/>}></Route>
      <Route path="/product/:productId" element={<Product/>}></Route>
      <Route path="/login" element={<LoginSignUp/>}></Route>
      <Route path="/cart" element={<Cart/>}></Route>
    </Routes>
    <Footer></Footer>
    </BrowserRouter>

  )
}

export default App;
