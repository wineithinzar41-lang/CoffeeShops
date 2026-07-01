
import { useNavigate } from "react-router-dom";


const Landing = () => {
  const navigate = useNavigate()
  return (
    <div className="">
      {/* Landing page */}
      <section className="w-full min-h-screen flex items-center justify-center bg-[#e5e5e5] p-6">
        {/* Navbar  */}
        <div className="">
          <nav className="absolute top-0 left-0 w-full  z-50">
            <div className="max-w-6xl mx-auto flex justify-between items-center px-10 py-8">
              <div className="flex justify-between items-center">
                <img className="h-10" src="https://cdn-icons-png.flaticon.com/128/4931/4931353.png" alt="img" />
                <h1 className="text-white md:text-amber-950 font-bold text-x md:text-2xl hidden md:block">
                Coffee.
              </h1>
              </div>
              

              <ul className="flex md:gap-8 gap-4 text-white mx-auto md:mx-0 md:text-amber-950 ">
                <li onClick={
                  () => {
                     navigate("/")
                  }
                } className="hover:text-amber-400 cursor-pointer">Home</li>

                <li
                onClick={
                  () => {
                     navigate(
                      "/products"
                     )
                  }
                }
                className="hover:text-amber-400 cursor-pointer">
                  Products
                </li>

                {/* <li
                 onClick={
                  () => {
                     navigate("/admin")
                  }
                }
                className="hover:text-amber-400 cursor-pointer">Admin</li> */}

                <li
                 onClick={
                  () => {
                     navigate("/order")
                  }
                }
                className="hover:text-amber-400 cursor-pointer">Order</li>
              </ul>
            </div>
          </nav>
        </div>

        {/* Landing */}
        <div className="max-w-7xl w-full bg-white rounded-[40px] overflow-hidden shadow-2xl">
          <div className="grid md:grid-cols-2">
            {/* Left Side */}
            <div className="bg-[#2d2d2d] text-white px-10 py-23 flex flex-col justify-center">
              <h1 className="lg:text-5xl text-2xl md:text-3xl font-bold leading-tight">
                Choose Your <br />
                Favorite Coffee <br />
                And Enjoy.
              </h1>

              <p className="text-gray-400 mt-6">
                Buy the best and delicious coffees.
              </p>

              <div className="flex gap-10 mt-12">
                <div>
                  <h2 className="text-3xl font-bold text-amber-500">120K</h2>
                  <p className="font-semibold mt-2">Testimonials</p>
                  <p className="text-sm text-gray-500 mt-2">
                    Customers who trust us.
                  </p>
                </div>

                <div>
                  <h2 className="text-3xl font-bold text-amber-500">340+</h2>
                  <p className="font-semibold mt-2">Exclusive Products</p>
                  <p className="text-sm text-gray-500 mt-2">
                    Premium coffee ingredients.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Side */}
            <div className="relative">
              <img
                src="https://media.istockphoto.com/id/1467199060/photo/cup-of-coffee-with-smoke-and-coffee-beans-on-old-wooden-background.jpg?s=612x612&w=0&k=20&c=OnS8_6FM5ussfSGmjpDD-GofERg2UbItdxShIAA90sQ="
                alt="coffee"
                className="w-full h-full object-cover"
              />

              <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 ">
                <button className="w-28 h-28 rounded-full border-4 border-white bg-[#5b3924] text-white text-sm font-bold shadow-xl animate-[spin_5s_linear_infinite]">
                  SCROLL TO
                  <br />
                  EXPLORE
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Out Navbar */}
      <div className="border-0 h-full w-full rounded-t-4xl bg-[#81a6aa] ">

        <div className="flex gap-22 md:gap-10 lg:gap-20 p-12 justify-center text-center">
          {/* about us */}
          <div className="text-lg text-white ">
               <p className="font-bold">About Us</p>
               <p>News</p>
               <p>Careers</p>
               <p>Contact Us</p>
               <p>Privacy Policy</p>

          </div>
          {/* in-store */}
          <div className="text-lg text-white ">
              <p className="font-bold">In-store Menu</p>
              <p>Store Locator</p>
              <p>Pranchising</p>

          </div>
          {/* Order Now */}
          <div className="hidden md:block">
            <div className="text-lg text-white flex flex-col gap-3 text-center ">
               <p className="text-lg text-white font-bold ">ORDER NOW</p>
               <p>FoodPanda & GrabFood</p>
               {/* icon */}
               <div className="flex h-5 gap-4 justify-center ">
                <img src="https://cdn-icons-png.flaticon.com/128/6422/6422199.png" alt="img" />
                <img src="https://cdn-icons-png.flaticon.com/128/6422/6422210.png" alt="img" />
                <img src="https://cdn-icons-png.flaticon.com/128/6422/6422200.png" alt="img" />
               </div>
               <p>@2026 Bo's Coffee.All right reserved.</p>
          </div>
          </div>
          
          {/* Sign For Update */}
          <div className="hidden md:block">
             <div className="text-lg text-white flex flex-col gap-3 ">
               <p className="font-bold">SIGN UP FOR UPDATES.</p>
               <p>Promotion, new products, and</p>
               <p>exclusive sales delivered straigt to</p>
               <p>your inbox.</p>
               {/* email and subs */}
               <div className="flex gap-6">
                <p>My email address</p>
                <div className="flex justify-center items-center align-center gap-2">
                    <p className="text-sm">SUBSCRIBE</p>
                    <img className="h-2" src="https://cdn-icons-png.flaticon.com/128/9903/9903638.png" alt="img" />
                
                </div>
             
               </div>
               <hr className="border"/>
          </div>
          </div>

        </div>
      {/* second Order and Email */}
                 <div className="">
                 {/* Order Now */}
          <div className="block md:hidden">
            <div className="text-lg text-white flex flex-col gap-3 text-center ">
               <p className="text-lg text-white font-bold ">ORDER NOW</p>
               <p>FoodPanda & GrabFood</p>
               {/* icon */}
               <div className="flex h-5 gap-4 justify-center ">
                <img src="https://cdn-icons-png.flaticon.com/128/6422/6422199.png" alt="img" />
                <img src="https://cdn-icons-png.flaticon.com/128/6422/6422210.png" alt="img" />
                <img src="https://cdn-icons-png.flaticon.com/128/6422/6422200.png" alt="img" />
               </div>
               <p>@2026 Bo's Coffee.All right reserved.</p>
          </div>
        
          </div>
              {/* second email */}
                <div className="block md:hidden text-center pt-16">
             <div className="text-lg text-white flex flex-col gap-3 ">
               <p className="font-bold">SIGN UP FOR UPDATES.</p>
               <p>Promotion, new products, and</p>
               <p>exclusive sales delivered straigt to</p>
               <p>your inbox.</p>
               {/* email and subs */}
               <div className="flex gap-6 text-center justify-center items-center align-center">
                <p>My email address</p>
                <div className="flex justify-center items-center align-center gap-2">
                    <p className="text-sm">SUBSCRIBE</p>
                    <img className="h-2" src="https://cdn-icons-png.flaticon.com/128/9903/9903638.png" alt="img" />
                
                </div>
             
               </div>
               <hr className="border pb-11 "/>
          </div>
          </div>

        </div>
                 </div>
                 
      </div>
                 
    
  );
};

export default Landing;
