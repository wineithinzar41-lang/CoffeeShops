import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  return (
    <nav className=" w-full z-50 fixed top-0 left-0 bg-[#97a98b]">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-10 py-5">
                 <div className="flex justify-between items-center">
                <img className="h-10" src="https://cdn-icons-png.flaticon.com/128/4931/4931353.png" alt="img" />
                <h1 className="text-white md:text-amber-950 font-bold text-x md:text-2xl hidden md:block">
                Coffee.
              </h1>
              </div>

        <ul className="flex gap-4 md:gap-8 mr-2 md:mr-0 text-amber-950 mx-auto md:mx-0">
          <li
          onClick={
                  () => {
                     navigate("/")
                  }
                }
          className="hover:text-amber-400 cursor-pointer">
            Home
          </li>

          <li
          onClick={
                  () => {
                     navigate("/products")
                  }
                }
          className="hover:text-amber-400 cursor-pointer">
            Products
          </li>

          <li 
          onClick={
                  () => {
                     navigate("/admin")
                  }
                }
          className="hover:text-amber-400 cursor-pointer">
            Admin
          </li>

          <li
          onClick={
                  () => {
                     navigate("/order")
                  }
                }
          className="hover:text-amber-400 cursor-pointer">
            Order
          </li>
        </ul>

      </div>
    </nav>
  );
};

export default Navbar;