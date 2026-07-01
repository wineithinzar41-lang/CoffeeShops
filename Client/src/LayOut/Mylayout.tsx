import { Outlet } from "react-router-dom"
import Navbar from "../Components/Navbar"

const Mylayout = () => {
  return (
    <div>
        <Navbar/>
        <Outlet/>
    </div>
  )
}

export default Mylayout