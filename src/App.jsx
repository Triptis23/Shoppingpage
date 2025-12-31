
import './App.css'
import Cart from './Component/Cart/Cart'
import Checkout from './Component/Checkout/Checkout'
import { createBrowserRouter, RouterProvider} from "react-router-dom";

const router = createBrowserRouter(
  [
    {
      path:"/",
      element: <Cart />
    },
    {
      path:"/checkout",
      element: <Checkout />
    }
  ]
);
function App() {
  

  return (
    <>
    <Cart/>
     {/* <RouterProvider router={router} /> */}
     
    </>
  )
}

export default App
