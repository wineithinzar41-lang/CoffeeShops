
import { useState, useEffect } from 'react'
import Navbar from '../Components/Navbar'
import { useNavigate } from 'react-router-dom';
import { api } from '../api';

const Products = () => {
  const navigate = useNavigate();
  const [count, setCount] = useState(1);
  const [errorAlert, setErrorAlert] = useState("");
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    api.get("/products")
      .then(res => setProducts(res.data))
      .catch(err => console.error("Failed to fetch products:", err));
  }, []);

  const addToBasketByName = (name: string, quantity: number = 1) => {
    const dbProduct = products.find(p => p.name.toLowerCase().trim() === name.toLowerCase().trim());
    if (!dbProduct) {
      alert(`"${name}" is not available in the store database yet. Please run DB Seeder or add it in Admin panel.`);
      return;
    }
    
    const saved = localStorage.getItem("cart");
    const cart: any[] = saved ? JSON.parse(saved) : [];
    
    const existIdx = cart.findIndex(item => item._id === dbProduct._id);
    if (existIdx > -1) {
      cart[existIdx].quantity += quantity;
    } else {
      cart.push({ ...dbProduct, quantity });
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(`${dbProduct.name} added to your basket!`);
  };

  const increaseCount = () => {
    if (count < 10 ) {
        setCount(count + 1)
      
    }else{
        setErrorAlert("You can't increase more than 10")
    }
  }

   const decreaseCount = () => {
    if (count > 1 ) {
        setCount(count - 1)
      
    }else{
        setErrorAlert("You can't decrease less than 1")
    }
  }
 
  return (
    <div className='w-full container mx-auto   '>
      <Navbar/>
       {/* first two side */}
        <div className="flex justify-between  mt-25  container mx-auto  text-center items-center ">
          <p className='font-bold text-sm md:text-2xl ml-4 text-amber-900'>FEATURED PRODUCT</p>
          <div className="flex justify-center mr-3 text-center items-center gap-3 md:btn-lg btn-sm btn  rounded-4xl hover:cursor">
            <img className='h-5' src="https://cdn-icons-png.flaticon.com/128/10760/10760660.png" alt="img" />
            <div className="">BEST SELLER</div>
          </div>
        </div>
       {/* second two side image and star */}
        <div className="md:grid grid-cols-12  container mx-auto">
          {/* <img className='object-cover h-108 col-span-6  w-full shadow-2xl' src="/maga.jpg" alt="img" /> */}
           
          <div className="relative  flex col-span-6 justify-center items-center object-cover h-105   w-full">

  {/* Glow */}
  <div className="absolute w-80 h-80 bg-green-400/20 blur-3xl rounded-full animate-pulse"></div>

  {/* Floating Leaves */}
  <img
    // src="data:image/webp;base64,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"
    src="/magooo-removebg-preview (1).png"
    className="absolute left-10 top-20 w-34 animate-leaf"
    alt=""
  />

  <img
    src="data:image/webp;base64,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"
    className="absolute right-16 bottom-20 w-12 animate-leaf-delay"
    alt=""
  />

  {/* Matcha Particles */}
  <div className="particle particle1"></div>
  <div className="particle particle2"></div>
  <div className="particle particle3"></div>

  {/* Shadow */}
  <div className="shadow-ellipse"></div>

  {/* Main Cup */}
  <img
    src="/22-removebg-preview.png"
    alt="Green Tea"
    className="md:w-full md:h-135 w-50 h-50 relative z-10 animate-cup"
  />
  </div>


          {/* right side */}
          <div className=" p-5  col-span-6 flex flex-col w-full gap-3">
             <div className="text-3xl font-semibold text-emerald-700">Ice Matcha</div>
             <div className="flex text-center items-center gap-4">
              <img className='h-12' src="https://cdn-icons-png.flaticon.com/128/11906/11906616.png" alt="img" />
              <p className=''>4.9</p>
              <p className=''>(230 reviews)</p>
             </div>
             <p className=''>You can't by happiness, but you can buy green tea, and that's pretty close.</p>
             <p className="">My blood type is practically green tea at this point. </p>
             <p className=''>Leaf me alone with my tea.🍃🤪</p>
             <p className="">$8.99</p>
             {/* Add to card */}
             <div className="flex items-center gap-3 text-center">
              <div onClick={
                () => {
                  decreaseCount()
                }
              } className="btn">-</div>
              <div className="">{count}</div>
              <div onClick={
                () => {
                  increaseCount()
                }
              } className="btn">+</div>
              <div onClick={() => addToBasketByName("Matcha Dream", count)} className="btn bg-amber-700 cursor-pointer">Add to Basket</div>
              <img className='h-5' src="https://cdn-icons-png.flaticon.com/128/1077/1077035.png" alt="img" />
             </div>
             <div className="pt-3 font-semibold text-red-500">{errorAlert}</div>
          </div>
          
          

       

        </div>
            {/* Best Salar */}
          <div className='flex container p-4  md:gap-15 md:pt-7 mx-auto justify-between '>
            <p className="text-amber-800 font-semibold">BEST SELLERS</p>
            <div className="flex items-center hover:-translate-1 transition-all  text-center gap-4">
              <p onClick={
                () => {
                  navigate("/order")
                }
              } className="text-amber-800 cursor-pointer font-semibold">View all</p>
              <img
              onClick={
                () => {
                  navigate("/order")
                }
              }
              className='h-5  text-amber-900 cursor-pointer'  src="https://cdn-icons-png.flaticon.com/128/15492/15492776.png" alt="img" />
            </div>
          </div>
              {/* Best seller card */}
              <div className="grid grid-cols-12 container mx-auto  gap-1 ml-2 md:gap-5">
                {/* card 1 */}
                <div className="border hover:-translate-1 transition-all border-white md:w-70 md:col-span-3 col-span-6  rounded-2xl shadow-2xl">
                  <img className='h-50 w-70 object-cover  rounded-2xl' src="https://th.bing.com/th/id/OIP.J4o65Qht_Qi0DjR3q4RLsQHaEJ?w=333&h=187&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" alt="img" />
                  <p className="text-lg pl-4 font-semibold">Cappuccino</p>
                  <div className="flex text-center items-center pl-4 gap-4">
              <img className='h-12' src="https://cdn-icons-png.flaticon.com/128/11906/11906616.png" alt="img" />
              <p className=''>4.9</p>
              
             </div>
             <div className="flex justify-between mx-5 mb-4">
                <p className="font-bold">$7.49</p>
                <div onClick={() => addToBasketByName("Cappuccino")} className='btn bg-amber-800 btn-sm rounded-4xl text-white font-bold cursor-pointer'>+</div>
              </div>
                </div>

                {/* card 2 */}
                <div className="border hover:-translate-1 transition-all border-white md:w-70 md:col-span-3 col-span-6 rounded-2xl shadow-2xl">
                  <img className='h-50 w-70 object-cover  rounded-2xl' src="https://th.bing.com/th/id/OIP.ALuLTmLnVUt8sXQdmgiocQHaDt?w=350&h=175&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" alt="img" />
                  <p className="text-lg pl-4 font-semibold">Americano</p>
                  <div className="flex text-center items-center pl-4 gap-4">
              <img className='h-12' src="https://cdn-icons-png.flaticon.com/128/11906/11906616.png" alt="img" />
              <p className=''>4.6</p>
              
             </div>
             <div className="flex justify-between mx-5 mb-4">
                <p className="font-bold">$6.49</p>
                <div onClick={() => addToBasketByName("Americano")} className='btn bg-amber-800 btn-sm rounded-4xl text-white font-bold cursor-pointer'>+</div>
              </div>
                </div>

                {/* card 3 */}
                <div className="border hover:-translate-1 transition-all border-white md:w-70 md:col-span-3 col-span-6  rounded-2xl shadow-2xl">
                  <img className='h-50 w-70 object-cover  rounded-2xl' src="https://th.bing.com/th/id/OIP.qrVM4Qvud7UfURstoDKO-wHaEO?w=321&h=183&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" alt="img" />
                  <p className="text-lg pl-4 font-semibold">Mocha</p>
                  <div className="flex text-center items-center pl-4 gap-4">
              <img className='h-12' src="https://cdn-icons-png.flaticon.com/128/11906/11906616.png" alt="img" />
              <p className=''>4.7</p>
              
             </div>
             <div className="flex justify-between mx-5 mb-4">
                <p className="font-bold">$7.99</p>
                <div onClick={() => addToBasketByName("Mocha")} className='btn bg-amber-800 btn-sm rounded-4xl text-white font-bold cursor-pointer'>+</div>
              </div>
                </div>

                {/* card 4 */}
                <div className="border hover:-translate-1 transition-all border-white md:w-70 md:col-span-3 col-span-6  rounded-2xl shadow-2xl">
                  <img className='h-50 w-70 object-cover  rounded-2xl' src="https://th.bing.com/th/id/OIP.rHKPvgeIyehqG4apDXjExwHaJo?w=208&h=271&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3https://th.bing.com/th/id/OIP.rHKPvgeIyehqG4apDXjExwHaJo?w=208&h=271&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" alt="img" />
                  <p className="text-lg pl-4 font-semibold">Latte</p>
                  <div className="flex text-center items-center pl-4 gap-4">
              <img className='h-12' src="https://cdn-icons-png.flaticon.com/128/11906/11906616.png" alt="img" />
              <p className=''>4.9</p>
              
             </div>
             <div className="flex justify-between mx-5 mb-4">
                <p className="font-bold">$8.49</p>
                <div onClick={() => addToBasketByName("Latte")} className='btn bg-amber-800 btn-sm rounded-4xl text-white font-bold cursor-pointer'>+</div>
              </div>
                </div>
                
              </div>

            {/* this weak */}
                  <div className='flex container p-4  gap-15 pt-7 mx-auto justify-between '>
            <p className="text-amber-800 font-semibold">TRENDING THIS WEEK</p>
            <div className="flex items-center text-center hover:-translate-1 transition-all hover:cursor gap-4">
              <p
              onClick={
                () => {
                  navigate("/order")
                }
              }
              className="text-amber-800  cursor-pointer font-semibold">View all</p>
              <img
              onClick={
                () => {
                  navigate("/order")
                }
              }
              className='h-5 text-amber-900 cursor-pointer' src="https://cdn-icons-png.flaticon.com/128/15492/15492776.png" alt="img" />
            </div>
          </div>
           {/* card small caegories */}
           <div className="grid grid-cols-12 gap-2 container mx-auto">
            {/* card1 */}
            <div onClick={() => addToBasketByName("Cold Brew")} className="flex border hover:-translate-1 transition-all md:w-63 rounded-2xl col-span-6 md:col-span-3 shadow-2xl border-white cursor-pointer">
              <img className='h-20 p-2' src="https://th.bing.com/th/id/OIP.W4NEL7yowcdS7W1u56OWDAHaFj?w=186&h=140&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" alt="img" />
               <div className="flex flex-col p-1">
                <p className='text-md font-bold'>Salted Caramel Cold Brew</p>
                <p className="p-1 text-amber-800">$7.99</p>
               </div>
            </div>
              {/* card2 */}
            <div onClick={() => addToBasketByName("Hazelnut Latte")} className="flex border hover:-translate-1 transition-all md:w-55 rounded-2xl col-span-6 md:col-span-3 shadow-2xl border-white cursor-pointer">
              <img className='h-20 p-2' src="https://tse4.mm.bing.net/th/id/OIP.y5GBI3Gl9y3G9lBKF4CMFwHaFE?pid=ImgDet&w=60&h=60&c=7&dpr=1.3&rs=1&o=7&rm=3" alt="img" />
               <div className="flex flex-col p-1">
                <p className='text-md font-bold'>Hazelnut Latte</p>
                <p className="p-1 text-amber-800">$8.49</p>
               </div>
            </div>
              {/* card3 */}
            <div onClick={() => addToBasketByName("Iced Americano")} className="flex border hover:-translate-1 transition-all md:w-63 rounded-2xl col-span-6 md:col-span-3 shadow-2xl border-white cursor-pointer">
              <img className='h-20 p-2' src="https://th.bing.com/th/id/OIP.ALuLTmLnVUt8sXQdmgiocQHaDt?w=278&h=175&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" alt="img" />
               <div className="flex flex-col p-1">
                <p className='text-md font-bold'>Ice Americano</p>
                <p className="p-1 text-amber-800">$6.99</p>
               </div>
            </div>
              {/* card4 */}
            <div onClick={() => addToBasketByName("Matcha Latte")} className="flex border hover:-translate-1 transition-all md:w-63 rounded-2xl col-span-6 md:col-span-3 shadow-2xl border-white cursor-pointer">
              <img className='h-20 p-2' src="https://th.bing.com/th/id/OIP.JEKQdmcGDJIcjogMJy17UgHaE8?w=280&h=187&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" alt="img" />
               <div className="flex flex-col p-1">
                <p className='text-md font-bold'>Matcha Latte</p>
                <p className="p-1 text-amber-800">$7.49</p>
               </div>
            </div>


           </div>

             {/* GET 20% */}
              <div className="border-0 h-40 w-full  mx-auto mb-1 ">
                
                 <div
                        className="hero object-cover  "
                        style={{
                          backgroundImage:
                            "url(/20%.jpg)",
                        }}
>
                        <div className="hero-overlay"></div>
                             <div className="hero-content text-neutral-content text-center">
                               <div className="max-w-md">
                                 <h1 className="mb-5 text-sm text-amber-900 font-bold">SPECIAL OFFER</h1>
                                 <p className=" text-3xl font-bold">
                                  Get 20% Off 
                                 </p>
                                 <p className="mb-5 text-3xl font-bold   ">
                                  On Your First Order
                                 </p>
                                 <button onClick={
                                  () => {
                                    navigate("/order")
                                  }
                                 } className="btn btn-[#97a98b] ">Order Now</button>
                               </div>
                        </div>
                      </div>
                   
              </div>

     
                
             

    </div>
  )
}

export default Products