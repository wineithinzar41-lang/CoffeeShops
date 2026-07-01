import { useEffect, useState } from 'react';
import Navbar from '../Components/Navbar';
import { type CartItem, type MenuFetch } from '../Types';
import { useNavigate } from 'react-router-dom';
import { api } from '../api';
import axios from 'axios';

const Order = () => {
  const [orderType, setOrderType] = useState('online');
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const [products, setProducts] = useState<MenuFetch[]>([]);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');

  useEffect(() => {
    // Fetch products from backend via centralized api client
    api
      .get('/products')
      .then((res) => {
        console.log('Backend Product Data ->', res.data);
        setProducts(res.data);
      })
      .catch((error) => {
        console.error('Fetch products error:', error);
      });
  }, []);

  const handleLogin = async () => {
    try {
      const res = await api.post('/auth/login', {
        username,
        password,
      });

      console.log('Login successful:', res.data);
      navigate('/admin');
    } catch (err) {
      console.error('Login failed:', err);
      if (axios.isAxiosError(err) && err.response) {
        alert(err.response.data.message);
      } else {
        alert('An error occurred during login.');
      }
    }
  };

  const addToCart = (item: MenuFetch) => {
    setCart((prev) => {
      const exist = prev.find((cartItem) => cartItem._id === item._id);

      if (exist) {
        return prev.map((cartItem) =>
          cartItem._id === item._id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem,
        );
      }

      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const increaseQty = (id: string) => {
    setCart((prev) =>
      prev.map((item) =>
        item._id === id ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  };

  const decreaseQty = (id: string) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item._id === id ? { ...item, quantity: item.quantity - 1 } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const removeItem = (id: string) => {
    setCart((prev) => prev.filter((item) => item._id !== id));
  };

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const handleCheck = async () => {
    if (cart.length === 0) {
      alert('Your basket is empty.');
      return;
    }
    if (!customerName) {
      alert('Please enter your name or table number.');
      return;
    }
    if (orderType === 'online' && (!customerPhone || !customerAddress)) {
      alert('Please enter your phone number and address for delivery.');
      return;
    }

    try {
      const orderData = {
        items: cart.map((item) => ({
          product: item._id,
          quantity: item.quantity,
        })),
        customerDetails: {
          name: customerName,
          // Backend requires phone and address. If on-shop, send placeholder values.
          phone: orderType === 'on-shop' ? 'N/A' : customerPhone,
          address: orderType === 'on-shop' ? 'On-Shop Order' : customerAddress,
        },
      };

      const res = await api.post('/orders', orderData);

      console.log('Order placed successfully:', res.data);
      alert('Order placed successfully!');
      setCart([]);
      setCustomerName('');
      setCustomerPhone('');
      setCustomerAddress('');
    } catch (err) {
      console.error('Order error:', err);
      if (axios.isAxiosError(err) && err.response) {
        alert('Failed to place order: ' + err.response.data.message);
      } else {
        alert('Failed to place order.');
      }
    }
  };

  return (
    <div className='overflow-x-hidden'>
      <Navbar />
      {/* Order your coffee */}
      <div className='border-0 h-40 pt-20  mb-1 '>
        <div
          className='hero object-cover   '
          style={{
            backgroundImage: 'url(/coffeepage.jpg)',
          }}
        >
          {' '}
          <div className='flex flex-col gap-3 pt-10'>
            <div className='md:text-3xl text-xl font-bold lg:mr-300 md:mr-174'>
              Order Your Coffee
            </div>
            <div className='md:text-xl  text-gray-600'>
              Choose your favorite coffee and place your
            </div>
            <div className='md:text-xl  text-gray-600 pb-6'>
              order.We'll brew happiness for you.
            </div>
            <div className='hidden md:block'>
              <div className='flex md:gap-3 items-center md:py-10 py-5 text-sm '>
                <img
                  className='md:h-8 h-5'
                  src='https://cdn-icons-png.flaticon.com/128/65/65555.png'
                  alt='img'
                />
                <p className=''>1. Choose Items</p>
                <hr className='md:w-30 w-10 font-semibold ' />
                <img
                  className='md:h-8 h-5'
                  src='https://cdn-icons-png.flaticon.com/128/14831/14831599.png'
                  alt='img'
                />
                <p className=''>2. Delivery Details </p>
                <hr className='md:w-30 font-semibold ' />
                <img
                  className='md:h-8 h-5'
                  src='https://cdn-icons-png.flaticon.com/128/9966/9966619.png'
                  alt='img'
                />
                <hr className='md:w-30 font-semibold ' />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className='md:flex'>
        {/* Two side pages menu and order */}
        <div className='pt-26 lg:pt-64 flex-1 min-w-0'>
          {/* detail and menu */}
          <div className='w-[45%]  hidden'>
            {/* <div className="flex gap-3 ml-3">
                        <div
                        onClick={() => {
                          setActiveCategory("all")
                        }}
                        className="btn hover:bg-[#5c2935] hover:text-white">All Detail</div>
                        <div
                         onClick={() => {
                          setActiveCategory("coffee")
                        }}
                        className="btn hover:bg-[#5c2935] hover:text-white">Coffee </div>
                        <div 
                         onClick={() => {
                          setActiveCategor("IceCoffee")
                        }}
                        className="btn hover:bg-[#5c2935] hover:text-white">Ice Coffee </div>
                        <div 
                         onClick={() => {
                          setTea("TeaMatcha")
                        }}
                        className="btn hover:bg-[#5c2935] hover:text-white">Tea&Matcha</div>
                        <div 
                         onClick={() => {
                          setCake("Cake")
                        }}
                        className="btn hover:bg-[#5c2935] hover:text-white">Cake</div>
                        <div
                         onClick={() => {
                          setActiveCategory("all")
                        }}
                        className="btn hover:bg-[#5c2935] hover:text-white">Refreshers</div>
                </div> */}
          </div>
          {/* menu */}
          <div className='  overflow-y-auto h-100 md:h-200 mt-10 ml-5'>
            {/* FetchData */}
            <div className=' hover:-translate-1 transition-all  pl-10 py-3 text-2xl font-bold text-[#7cb083]'>
              Menu Categories
            </div>

            <div className=' grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 p-2 shadow-2xs  w-full max-w-5xl'>
              {products?.map((item) => (
                <div
                  key={item._id}
                  className='cursor-pointer hover:-translate-1 transition-all gap-3 p-2 shadow-2xs'
                >
                  <img
                    className='md:w-26 w-15 h-15 md:h-26 object-cover rounded-xl w-full'
                    src={item.image}
                    alt='img'
                  />
                  <div className=''>
                    <p className='md:text-lg font-semibold'>{item.name}</p>
                    <p className='text-gray-500'></p>
                    <p className='text-amber-700 font-semibold'>
                      {item.price} MMK
                    </p>
                  </div>
                  <div className=''>
                    <div
                      onClick={() => addToCart(item)}
                      className='btn ml-10 md:ml-17 bg-[#5c2935] text-white font-bold rounded-[50%] btn-sm '
                    >
                      +
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {/* coffee card */}
            {/* <div className="w-[45%] hover:-translate-1 transition-all  pl-10 py-3 text-2xl font-bold text-[#7cb083]">Coffee Categories</div>
                         
                         <div className=" grid grid-cols-12  w-230 p-2 shadow-2xs  ">
                           {filteredData?.map((item) => (
                          <div
                       key={item.id} className="col-span-2 cursor-pointer hover:-translate-1 transition-all gap-3 w-150 p-2 shadow-2xs">
                      <img className="md:w-26 w-15 h-15 md:h-26 object-cover rounded-xl " src={item.image} alt="img"/>
                        <div className="">
                            <p className="md:text-lg font-semibold">{item.name}</p>
                            <p className="text-gray-500"></p>
                            <p className="text-amber-700 font-semibold">{item.price} MMK</p>
                        </div>
                         <div className="">
                          
                          <div onClick={() => addToCart(item)}  className="btn ml-10 md:ml-17 bg-[#5c2935] text-white font-bold rounded-[50%] btn-sm ">+</div>
                        </div>
                      
                     </div>
                            )) }
                        
                   </div>   */}

            {/* IceCoffee card */}
            {/* <div className="pl-10 py-3 text-2xl font-bold text-[#7cb083]">IceCoffee Categories</div>
                         <div className=" grid grid-cols-12  w-230 p-2 shadow-2xs  ">
                           {filteredMatah?.map((item) => (
                          <div
                       key={item.id} className="col-span-2  w-150 p-2 shadow-2xs cursor-pointer hover:-translate-1 transition-all">
                      <img className="md:w-26 w-15 h-15 md:h-26 object-cover rounded-xl " src={item.image} alt="img"/>
                        <div className="">
                            <p className="md:text-lg font-semibold">{item.name}</p>
                            <p className="text-gray-500"></p>
                            <p className="text-amber-700 font-semibold">{item.price} MMK</p>
                        </div>
                         <div className="">
                          <div onClick={() => addToCart(item)}  className="btn ml-10 md:ml-17 bg-[#5c2935] text-white font-bold rounded-[50%] btn-sm ">+</div>
                        </div>
                      
                     </div>
                            )) }
                      
                   </div>   */}
            {/* TeaMatcha card */}
            {/* <div className="pl-10 py-3 text-2xl font-bold text-[#7cb083]">Tea & Matcha Categories</div>
                         <div className=" grid grid-cols-12  w-230 p-2 shadow-2xs  ">
                           {filteredTeaMatcha?.map((item) => (
                          <div
                       key={item.id} className="col-span-2   w-150 p-2 shadow-2xs cursor-pointer hover:-translate-1 transition-all">
                      <img className="md:w-26 w-15 h-15 md:h-26 object-cover rounded-xl " src={item.image} alt="img"/>
                        <div className="">
                            <p className="md:text-lg font-semibold">{item.name}</p>
                            <p className="text-gray-500"></p>
                            <p className="text-amber-700 font-semibold">{item.price} MMK</p>
                        </div>
                         <div className="">
                          <div onClick={() => addToCart(item)}  className="btn ml-10 md:ml-17 bg-[#5c2935] text-white font-bold rounded-[50%] btn-sm ">+</div>
                        </div>
                      
                     </div>
                            )) }
                      
                   </div>   */}
            {/* Cake card */}
            {/* <div className="pl-10 py-3 text-2xl font-bold text-[#7cb083]">Cake Categories</div>
                         <div className=" grid grid-cols-12  w-230 p-2   ">
                           {filteredCake?.map((item) => (
                          <div
                       key={item.id} className="col-span-2   w-150 p-2 shadow-2xs cursor-pointer hover:-translate-1 transition-all">
                      <img className="md:w-26 w-15 h-15 md:h-26 object-cover rounded-xl " src={item.image} alt="img"/>
                        <div className="">
                            <p className="md:text-lg font-semibold">{item.name}</p>
                            <p className="text-gray-500"></p>
                            <p className="text-amber-700 font-semibold">{item.price} MMK</p>
                        </div>
                         <div className="">
                          <div onClick={() => addToCart(item)}  className="btn ml-10 md:ml-17 bg-[#5c2935] text-white font-bold rounded-[50%] btn-sm ">+</div>
                        </div>
                      
                     </div>
                            )) }
                      
                   </div>  
  */}
          </div>
        </div>
        {/* order voucher */}
        <div className='flex flex-col'>
          <div className='md:mt-84 mt-10 lg:mt-79 md:ml-20 items-center mx-auto  w-[80%] shadow-2xl bg-[#fafafa] rounded-2xl'>
            {/* inter border */}
            <div className='bg-[#cce1b6] m-3  rounded-2xl sticky top-100px overflow-y-auto h-40 md:h-80'>
              <h2 className='font-bold text-xl mb-2 text-white ml-2'>
                Your Order
              </h2>
              {cart.length === 0 ? (
                <p></p>
              ) : (
                cart.map((item) => (
                  <div key={item._id} className='flex gap-4 border-b py-2 mx-3'>
                    <img
                      src={item.image}
                      className='w-15 h-15 rounded-lg object-cover'
                    />

                    <div className='flex-1'>
                      <h3>{item.name}</h3>

                      <p>{item.price} MMK</p>

                      <div className='flex gap-2 '>
                        <button onClick={() => decreaseQty(item._id)}>-</button>

                        <span>{item.quantity}</span>

                        <button onClick={() => increaseQty(item._id)}>+</button>
                      </div>
                    </div>

                    <button onClick={() => removeItem(item._id)}>🗑️</button>
                  </div>
                ))
              )}
            </div>
            {/* Two Button */}
            <div className='flex justify-center items-center gap-4'>
              <button onClick={() => setOrderType('online')} className='btn'>
                Online
              </button>
              <button onClick={() => setOrderType('on-shop')} className='btn'>
                On Shop
              </button>
            </div>

            {/* Name input */}
            <div className='flex md:ml-10 ml-5 my-5 gap-6'>
              <div className=''>
                {' '}
                {orderType === 'on-shop' ? 'Table No:' : 'Name:'}
              </div>
              <label className='floating-label'>
                <input
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  type='text'
                  placeholder={
                    orderType === 'on-shop'
                      ? 'Enter Table Number '
                      : 'Your Name'
                  }
                  className='input input-sm md:input-md w-40 md:w-50'
                />
                <span>{orderType === 'on-shop' ? 'Table No:' : 'Name:'}</span>
              </label>
            </div>
            {/* PhoneNumber input */}
            {orderType === 'online' && (
              <div className='flex md:ml-10 ml-5 my-5 gap-6'>
                <div className=''>Phone:</div>
                <label className='floating-label'>
                  <input
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    type='text'
                    placeholder='Your Number'
                    className='input input-sm md:input-md w-40 md:w-50'
                  />
                  <span>Your Number</span>
                </label>
              </div>
            )}
            {/* Address input */}
            {orderType === 'online' && (
              <div className='flex md:ml-10 ml-3 my-5 gap-4'>
                <div className=''>Address:</div>
                <label className='floating-label'>
                  <input
                    value={customerAddress}
                    onChange={(e) => setCustomerAddress(e.target.value)}
                    type='text'
                    placeholder='Your Address'
                    className='input input-sm md:input-md w-40 md:w-50'
                  />
                  <span>Your Address</span>
                </label>
              </div>
            )}
            {/* total cost */}
            <div className='mx-5 py-3 rounded-2xl bg-[#e9f0d8]'>
              {/* first line */}
              <div className='flex justify-between mx-5 text-gray-600'>
                <p className=''>Subtotal</p>
                <div className='flex gap-2'>
                  <p className=''>{totalPrice}</p>
                  <p className=''>MMK</p>
                </div>
              </div>
              {/* second line */}
              <div className='flex justify-between mx-5 text-gray-600'>
                <p className=''>Discount</p>
                <div className='flex gap-2'>
                  <p className=''>-0</p>
                  <p className=''>MMK</p>
                </div>
              </div>
              <hr className='border-gray-500 mx-5 my-2' />
              {/* Total line */}
              <div className='flex justify-between mx-5'>
                <p className='font-bold'>Total</p>
                <div className='flex gap-2 font-bold'>
                  <p className=''>{totalPrice}</p>
                  <p className=''>MMK</p>
                </div>
              </div>
            </div>
            {/* Check button */}
            <div className='flex btn  bg-[#77855b] mx-5 mt-3 mb-5'>
              <button
                onClick={handleCheck}
                className='text-white font-semibold md:text-xl'
              >
                Check
              </button>
              {/* <img   className="h-5 text-white" src="https://cdn-icons-png.flaticon.com/128/11796/11796764.png" alt="img" /> */}
            </div>
            {/* Delivery */}
            {orderType === 'online' && (
              <div className='flex md:gap-5 gap-2 mx-5 mt-5 mb-5'>
                {/* delivery */}
                <div className='flex items-center gap2'>
                  <img
                    className='md:h-8 h-5'
                    src='https://cdn-icons-png.flaticon.com/128/9561/9561688.png'
                    alt='img'
                  />
                  <div className=''>
                    <p className='text-green-400 font-semibold'>
                      Fast delivery
                    </p>
                    <p className='text-gray-600'>15-20 min</p>
                  </div>
                </div>
                {/* Payment */}
                <div className='flex items-center gap2'>
                  <img
                    className='md:h-8 h-5'
                    src='https://cdn-icons-png.flaticon.com/128/8983/8983163.png'
                    alt='img'
                  />
                  <div className=''>
                    <p className='text-green-400 font-semibold'>
                      Secure Payment
                    </p>
                    <p className='text-gray-600'>100% Sesure</p>
                  </div>
                </div>
                {/* delivery */}
                <div className='flex items-center gap2'>
                  <img
                    className='md:h-8 h-5'
                    src='https://cdn-icons-png.flaticon.com/128/1147/1147830.png'
                    alt='img'
                  />
                  <div className=''>
                    <p className='text-green-400 font-semibold'>Best Quality</p>
                    <p className='text-gray-600'>Premium Beans</p>
                  </div>
                </div>
              </div>
            )}
            {orderType === 'on-shop' && (
              <div className='flex gap-5 mx-5 mt-5 mb-5'>
                {/* delivery */}
                <div className='flex items-center gap2'>
                  <img
                    className='h-8'
                    src='https://cdn-icons-png.flaticon.com/128/16502/16502577.png'
                    alt='img'
                  />
                  <div className=''>
                    <p className='text-green-400 font-semibold'>Fast Cooking</p>
                    <p className='text-gray-600'>8-15 min</p>
                  </div>
                </div>
                {/* Payment */}
                <div className='flex items-center gap2'>
                  <img
                    className='h-8'
                    src='https://cdn-icons-png.flaticon.com/128/8983/8983163.png'
                    alt='img'
                  />
                  <div className=''>
                    <p className='text-green-400 font-semibold'>
                      Secure Payment
                    </p>
                    <p className='text-gray-600'>100% Sesure</p>
                  </div>
                </div>
                {/* delivery */}
                <div className='flex items-center gap2'>
                  <img
                    className='h-8'
                    src='https://cdn-icons-png.flaticon.com/128/1147/1147830.png'
                    alt='img'
                  />
                  <div className=''>
                    <p className='text-green-400 font-semibold'>Best Quality</p>
                    <p className='text-gray-600'>Premium Beans</p>
                  </div>
                </div>
              </div>
            )}
            {/* a suuuuuu */}
          </div>
          {/* order fo ixons */}
          <div className='ml-20  mt-10 hidden'>
            <div className='hover-3d'>
              {/* content */}
              <figure className='max-w-100 rounded-2xl'>
                <img src='/motion.jpg' alt='3D card' />
              </figure>
              {/* 8 empty divs needed for the 3D effect */}
              <div></div>
              <div></div>
              <div></div>
              <div></div>
              <div></div>
              <div></div>
              <div></div>
              <div></div>
            </div>
          </div>
        </div>
      </div>
      {/* Footer */}
      <footer className=' bg-[#97a98b] text-white mt-10'>
        <div className='max-w-7xl mx-auto px-6 py-10'>
          <div className='grid md:grid-cols-3 gap-10 text-center '>
            {/* Logo */}
            <div>
              <h2 className='text-3xl font-bold text-[#C89B6D]'>☕ Coffee.</h2>

              <p className='mt-4 text-white leading-7'>
                Freshly brewed coffee made with premium beans. Enjoy every cup
                with rich aroma and unforgettable taste.
              </p>
            </div>

            {/* Contact */}
            <div>
              <h3 className='text-xl font-semibold mb-5'>Contact</h3>

              <div className='space-y-3 text-white'>
                <p>📍 Pyay, Myanmar</p>

                <p>📞 +95 9 799967649</p>

                <p>✉ eithinxar@email.com</p>
              </div>
            </div>

            {/* Social */}
            <div>
              <h3 className='text-xl font-semibold mb-5'>Follow Us</h3>

              <div className='flex gap-4 text-center items-center justify-center'>
                <button className='w-12 h-12 rounded-full bg-[#3E3228] hover:bg-[#C89B6D] duration-300'>
                  FB
                </button>

                <button className='w-12 h-12 rounded-full bg-[#3E3228] hover:bg-[#C89B6D] duration-300'>
                  IG
                </button>

                <button className='w-12 h-12 rounded-full bg-[#3E3228] hover:bg-[#C89B6D] duration-300'>
                  TT
                </button>
              </div>
              {/* Admin Login */}
              <div className=' mt-3 border items-center text-center mx-auto  border-yellow-950 rounded-2xl w-50 shadow-2xl  justify-center '>
                <div className='p-2 text-xl text-center'>Admin Login</div>

                <input
                  className=' border ml-2 mb-2 border-yellow-950 rounded-md'
                  type='text'
                  placeholder='Username'
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />

                <input
                  className=' ml-2 border border-yellow-950 rounded-md'
                  type='password'
                  placeholder='Password'
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <div
                  onClick={handleLogin}
                  className='m-3 md:ml-15 btn items-center text-center justify-center'
                >
                  Login
                </div>
              </div>
            </div>
          </div>

          <div className='border-t border-gray-600 mt-5 pt-5 text-center text-white'>
            © 2026 Coffee Shop. All Rights Reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Order;
