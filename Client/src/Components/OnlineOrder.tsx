import { useState } from "react";
import type { CartItem} from "../Types";

const OnlineOrder = () => {
     const [ cart, setCart] = useState<CartItem[]>([])
      
    
    // const addToCart = (item: MenuItem) => {
    //   setCart((prev) => {
    //     const exist = prev.find((cartItem) => cartItem.id === item.id);
    
    //     if (exist) {
    //       return prev.map((cartItem) =>
    //         cartItem.id === item.id
    //           ? { ...cartItem, quantity: cartItem.quantity + 1 }
    //           : cartItem
    //       );
    //     }

    //     return [...prev, { ...item, quantity: 1 }];
    //   });
    // };
    
    const increaseQty = (id: string) => {
      setCart((prev) =>
        prev.map((item) =>
          item._id === id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    };
    
    const decreaseQty = (id: string) => {
      setCart((prev) =>
        prev
          .map((item) =>
            item._id === id
              ? { ...item, quantity: item.quantity - 1 }
              : item
          )
          .filter((item) => item.quantity > 0)
      );
    };
    
    const removeItem = (id: string) => {
      setCart((prev) => prev.filter((item) => item._id !== id));
    };
    
    const totalPrice = cart.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
    
  return (
    <div>
         {
cart.length===0?

<p></p>

:

cart.map((item)=>(

<div
key={item._id}
className="flex gap-4 border-b py-2 mx-3"
>

<img
src={item.image}
className="w-15 h-15 rounded-lg object-cover"
/>

<div className="flex-1">

<h3>{item.name}</h3>

<p>{item.price} MMK</p>

<div className="flex gap-2 ">

<button
onClick={()=>decreaseQty(item._id)}
>
-
</button>

<span>{item.quantity}</span>

<button
onClick={()=>increaseQty(item._id)}
>
+
</button>

</div>

</div>

<button
onClick={()=>removeItem(item._id)}
>
🗑️
</button>

</div>

))

}
                   {/* Name input */}
                    <div className="flex ml-10 my-5 gap-6">
                      <div className="">Name:</div>
                      <label className="floating-label">
                          <input type="text" placeholder="Your Name" className="input input-md w-50" />
                          <span>Your Name</span>
                        </label>
                    </div>
                     {/* PhoneNumber input */}
                    <div className="flex ml-10 my-5 gap-6">
                      <div className="">Phone:</div>
                      <label className="floating-label">
                          <input type="text" placeholder="Your Number" className="input input-md w-50" />
                          <span>Your Number</span>
                        </label>
                    </div>
                     {/* Address input */}
                    <div className="flex ml-10 my-5 gap-4">
                      <div className="">Address:</div>
                      <label className="floating-label">
                          <input type="text" placeholder="Your Address" className="input input-md w-50" />
                          <span>Your Address</span>
                        </label>
                    </div>
                    {/* total cost */}
                    <div className="mx-5 py-3 rounded-2xl bg-[#e9f0d8]">
                      {/* first line */}
                      <div className="flex justify-between mx-5 text-gray-600">
                        <p className="">Subtotal</p>
                      <div className="flex gap-2">
                        <p className="">{totalPrice}</p>
                        <p className="">MMK</p>
                      </div>
                      </div>
                      {/* second line */}
                      <div className="flex justify-between mx-5 text-gray-600">
                        <p className="">Discount</p>
                      <div className="flex gap-2">
                        <p className="">-0</p>
                        <p className="">MMK</p>
                      </div>
                      </div>
                       <hr className="border-gray-500 mx-5 my-2"/>
                       {/* Total line */}
                      <div className="flex justify-between mx-5">
                        <p className="font-bold">Total</p>
                      <div className="flex gap-2 font-bold">
                        <p className="">{totalPrice}</p>
                        <p className="">MMK</p>
                      </div>
                      </div>
                    </div>
                    {/* Check button */}
                      <div className="flex btn  bg-[#77855b] mx-5 mt-3">
                        <button className="text-white font-semibold text-xl">Check</button>
                        {/* <img   className="h-5 text-white" src="https://cdn-icons-png.flaticon.com/128/11796/11796764.png" alt="img" /> */}
                      </div>
                      {/* Delivery */}
                      <div className="flex gap-5 mx-5 mt-5 mb-5">
                        {/* delivery */}
                        <div className="flex items-center gap2">
                          <img className="h-8" src="https://cdn-icons-png.flaticon.com/128/9561/9561688.png" alt="img" />
                        <div className="">
                          <p className="text-green-400 font-semibold">Fast delivery</p>
                          <p className="text-gray-600">15-20 min</p>
                        </div>
                        </div>
                        {/* Payment */}
                        <div className="flex items-center gap2">
                          <img className="h-8" src="https://cdn-icons-png.flaticon.com/128/8983/8983163.png" alt="img" />
                        <div className="">
                          <p className="text-green-400 font-semibold">Secure Payment</p>
                          <p className="text-gray-600">100% Sesure</p>
                        </div>
                        </div>
                        {/* delivery */}
                        <div className="flex items-center gap2">
                          <img className="h-8" src="https://cdn-icons-png.flaticon.com/128/1147/1147830.png" alt="img" />
                        <div className="">
                          <p className="text-green-400 font-semibold">Best Quality</p>
                          <p className="text-gray-600">Premium Beans</p>
                        </div>
                        </div>

                      </div>
    </div>
  )
}

export default OnlineOrder