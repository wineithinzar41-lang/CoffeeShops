import { Routes, Route } from 'react-router-dom'
import Landing from './Page/Landing'
import Products from './Page/Products'
import Error from './Page/Error'
import Mylayout from './LayOut/Mylayout'
import Order from './Page/Order'
import Admin from './Page/Admin'



const App = () => {
  return (
    
            <Routes>
             
               <Route index element={<Landing/>}/>
               {/* <Route path='products' element={<Products/>}/> */}
               <Route path='/products' element={<Mylayout/>}>
               <Route  index element={<Products/>}/>
               {/* <Route  path='premiun' element={<Premiun/>}/> */}
               </Route>
               <Route  path='/admin' element={<Admin/>}/>
               <Route  path='/order' element={<Order/>}/>

                
             {/* Error */}
             <Route path='*' element={<Error/>}/>
            </Routes>
    
  )
}

export default App