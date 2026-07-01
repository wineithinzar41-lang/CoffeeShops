import Navbar from "../Components/Navbar"
import { PieChart, Pie, Cell } from "recharts";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { Wallet, CalendarDays, ChartNoAxesCombined } from "lucide-react";
import { useEffect, useState } from "react";

// 💡 ဖိုင်ရဲ့ အပေါ်ဆုံးနားမှာ ထည့်ပေးပါ
interface OrderFor {
  _id: string;
  customerDetails: {
    name: string;
    phone?: string;
    address?: string;
  };
  items: Array<{
    product: {
      name: string;
    };
    quantity: number;
  }>;
  totalPrice: number;
  status: string;
}

const Admin = () => {

const [orders, setOrders] = useState<OrderFor[]>([])

// ဒီ function ကို async ပြောင်းလိုက်ပါ


useEffect(() => {
   const token = localStorage.getItem("token");
  const getOrders = async () => {
    try {
      const res = await fetch("http://localhost:3000/api/orders", {headers:{Authorization:`Bearer ${token}`}});

      const data = await res.json();
      setOrders(Array.isArray(data) ? data :[]); // ကိုယ်ပေးထားတဲ့ state set function နာမည်ထည့်ပါ
      console.log(token)
    } catch (err) {
      console.error(err);
    }
  };   

  getOrders();
}, []); // [] ပါတာ သေချာပါစေ

  const data = [
  { day: "Mon", thisWeek: 350, lastWeek: 220 },
  { day: "Tue", thisWeek: 470, lastWeek: 300 },
  { day: "Wed", thisWeek: 390, lastWeek: 250 },
  { day: "Thu", thisWeek: 520, lastWeek: 380 },
  { day: "Fri", thisWeek: 410, lastWeek: 240 },
  { day: "Sat", thisWeek: 450, lastWeek: 320 },
  { day: "Sun", thisWeek: 610, lastWeek: 520 },
  ]
  const data2 = [
  { name: "Latte", value: 40, count: 17, color: "#8B4513" },
  { name: "Cappuccino", value: 25, count: 11, color: "#F59E0B" },
  { name: "Americano", value: 20, count: 8, color: "#22C55E" },
  { name: "Mocha", value: 15, count: 6, color: "#3B82F6" },
];
const topSelling = [
  {
    id: 1,
    name: "Latte",
    sold: 120,
    progress: 100,
    image: "https://www.bing.com/th/id/OIP.rqnfCSX9RhfsyuTvU1hAHAHaE8?w=193&h=135&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=3.1&rm=2",
  },
  {
    id: 2,
    name: "Cappuccino",
    sold: 95,
    progress: 80,
    image: "https://th.bing.com/th/id/OIP.N13wNf8AyURKWQd-8ZnlygHaF6?w=249&h=199&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
  },
  {
    id: 3,
    name: "Mocha",
    sold: 70,
    progress: 60,
    image: "https://th.bing.com/th/id/OIP.kHtlVkZLR0VxUjoONREB4wHaJo?w=120&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
  },
];
const recentOrders = [
  {
    id: "#1001",
    customer: "John Smith",
    drink: "Latte",
    table: "T1",
    amount: "$4.50",
    status: "Completed",
  },
  {
    id: "#1002",
    customer: "Emma",
    drink: "Cappuccino",
    table: "T3",
    amount: "$5.20",
    status: "Pending",
  },
  {
    id: "#1003",
    customer: "William",
    drink: "Mocha",
    table: "T5",
    amount: "$6.10",
    status: "Completed",
  },
  {
    id: "#1004",
    customer: "Sophia",
    drink: "Americano",
    table: "T2",
    amount: "$3.80",
    status: "Cancelled",
  },
];
const customers = [
  {
    id: 1,
    name: "Emily Johnson",
    email: "emily@gmail.com",
    orders: 18,
    image: "https://th.bing.com/th/id/OIP.ExbVpyoIOK1JyJbx-Yl_BwHaE8?w=270&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
  },
  {
    id: 2,
    name: "Michael Brown",
    email: "michael@gmail.com",
    orders: 15,
    image: "https://th.bing.com/th/id/OIP.hYU4qqsq-jzApR4onExbgAHaKl?w=115&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
  },
  {
    id: 3,
    name: "Sophia Wilson",
    email: "sophia@gmail.com",
    orders: 12,
    image: "https://th.bing.com/th/id/OIP.uH1rNNrZSuYYJiQ7L7XngwHaLL?w=128&h=193&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
  },
  {
    id: 4,
    name: "David Miller",
    email: "david@gmail.com",
    orders: 10,
    image: "https://th.bing.com/th/id/OIP.sn2xDh1EblAzntgi43cGCQHaE8?w=266&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
  },
];

const footerStats = [
  {
    title: "Today's Revenue",
    amount: "$580",
    growth: "+15.6%",
    text: "from yesterday",
    icon: <Wallet size={34} />,
  },
  {
    title: "Monthly Revenue",
    amount: "$12,450",
    growth: "+18.2%",
    text: "from last month",
    icon: <CalendarDays size={34} />,
  },
  {
    title: "Total Income",
    amount: "$45,230",
    growth: "+20.5%",
    text: "from last month",
    icon: <ChartNoAxesCombined size={34} />,
  },
];

  return (
    <div className="container mx-auto shadow-2xl">  
          <Navbar/>
      {/* two title */}
      <div className="flex items-center justify-between pt-23 text-xl font-semibold mx-5 ">
        <p className="">Welcome back,Admin!👏</p>
        <img className="h-8" src="https://cdn-icons-png.flaticon.com/128/3219/3219300.png" alt="img" />
      </div>
      {/* four cards */}
      <div className="flex gap-3 mt-5 justify-center container mx-5">
        {/* first card */}
        <div className="flex gap-5 items-center p-5 w-68 bg-white shadow-2xl rounded-2xl">
          <img className="h-10" src="https://cdn-icons-png.flaticon.com/128/554/554476.png" alt="img" />
          <div className="flex flex-col ">
            <p className="font-semibold">Today Sale</p>
            <p className="font-bold">$ 580</p>
            <div className="flex items-center gap-3">
              <p className="text-emerald-700 font-semibold">+15.6%</p>
              <p className="">from yesterday</p>
            </div>
          </div> 
        </div>
        {/* second card */}
        <div className="flex gap-5 items-center p-5 w-68 bg-white shadow-2xl rounded-2xl">
          <img className="h-10" src="https://cdn-icons-png.flaticon.com/128/9634/9634945.png" alt="img" />
          <div className="flex flex-col ">
            <p className="font-semibold">Order</p>
            <p className="font-bold"><samp className="text-2xl">42</samp>Order</p>
            <div className="flex items-center gap-3">
              <p className="text-emerald-700 font-semibold">+12.6%</p>
              <p className="">from yesterday</p>
            </div>
          </div> 
        </div>
        {/* third card */}
        <div className="flex gap-5 items-center p-5 w-68 bg-white shadow-2xl rounded-2xl">
          <img className="h-10" src="https://cdn-icons-png.flaticon.com/128/554/554476.png" alt="img" />
          <div className="flex flex-col ">
            <p className="font-semibold">Customer</p>
            <p className="font-bold"><samp className="text-2xl">21</samp>People</p>
            <div className="flex items-center gap-3">
              <p className="text-emerald-700 font-semibold">+5.0%</p>
              <p className="">from yesterday</p>
            </div>
          </div> 
        </div>
        {/* 4 card */}
        <div className="flex gap-5 items-center p-5 w-68 bg-white shadow-2xl rounded-2xl">
          <img className="h-10" src="https://cdn-icons-png.flaticon.com/128/7909/7909877.png" alt="img" />
          <div className="flex flex-col ">
            <p className="font-semibold">Best Seller</p>
            <p className="font-bold">Latte</p>
            <div className="flex items-center gap-3">
              {/* <p className="text-emerald-700 font-semibold"></p> */}
              <p className="">120 Cups Sold</p>
            </div>
          </div> 
        </div>
      </div>
      {/* Recharts cards */}
      <div className="mt-8 flex gap-10 ">
        {/* card 1 */}
         <div className="w-[30%] shadow-2xl ml-5 rounded-2xl border border-pink-300">
                <div className="bg-white rounded-2xl border border-pink-300 shadow-sm p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">
                Sales Overview
              </h2>
              <p className="text-sm text-gray-500">
                Weekly sales statistics
              </p>
            </div>
        
            <select
              className="border border-gray-200 rounded-lg px-4 py-2 text-sm outline-none
              focus:ring-2 focus:ring-orange-400"
            >
              <option>This Week</option>
              <option>Last Week</option>
              <option>This Month</option>
            </select>
          </div>
        
          {/* Legend */}
          <div className="flex items-center gap-8 mb-5">
            <div className="flex items-center gap-2">
              <span className="w-8 h-0.75 bg-orange-500 rounded-full"></span>
              <span className="text-sm text-gray-600">This Week</span>
            </div>
        
            <div className="flex items-center gap-2">
              <span className="w-8 h-0.75 border-t-2 border-dashed border-gray-400"></span>
              <span className="text-sm text-gray-500">Last Week</span>
            </div>
          </div>
        
          {/* Chart Area */}
          {/* <div className="h-46 w-41% rounded-xl bg-linear-to-b from-orange-50/40 to-white flex items-center justify-center border border-dashed border-orange-200">
            <span className="text-gray-400">
              📈 Recharts / Chart.js Here
            </span>
          </div> */}
        </div>
            <ResponsiveContainer width="90%" height={100}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
        
              <Line
                type="monotone"
                dataKey="thisWeek"
                stroke="#b45309"
                strokeWidth={3}
                dot={{ r: 4 }}
              />
        
              <Line
                type="monotone"
                dataKey="lastWeek"
                stroke="#cfcfcf"
                strokeDasharray="5 5"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
            </div>
            {/* cart 2 */}
            <div className="w-[30%] shadow-2xl">
              <div className="bg-white rounded-2xl border border-pink-300 shadow p-5 w-full h-90">

  <h2 className="text-2xl font-bold text-gray-800">
    Popular Drinks
  </h2>

  <div className="flex items-center justify-between h-67.5">

    {/* Donut Chart */}
    <div className="w-[55%] h-[80%] relative">

      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data2}
            dataKey="value"
            innerRadius={60}
            outerRadius={95}
            paddingAngle={3}
          >
            {data2.map((item, index) => (
              <Cell key={index} fill={item.color} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>

      {/* Center Text */}
      <div className="absolute inset-0 flex flex-col justify-center items-center">
        <h1 className="text-5xl font-bold">42</h1>
        <p className="text-gray-500">Total</p>
      </div>

    </div>

    {/* Legend */}
    <div className="w-[45%] space-y-1">

      {data2.map((item) => (
        <div
          key={item.name}
          className="flex justify-between items-center"
        >

          <div className="flex items-center gap-1">
            <span
              className="w-4 h-4 rounded-full"
              style={{ backgroundColor: item.color }}
            ></span>

            <span className="text-gray-700 font-medium">
              {item.name}
            </span>
          </div>

          <span className="text-gray-500">
            {item.value}% ({item.count})
         </span>

        </div>
      ))}

    </div>

  </div>

</div>
            </div>
           {/* card 3 */}
           <div className="shadow-2xl">
            <div className="bg-white rounded-2xl shadow border border-pink-300 p-5 h-90">

  {/* Header */}
  <div className="flex justify-between items-center mb-6">
    <h2 className="text-xl font-bold text-gray-800">
      Top Selling Menu
    </h2>

    <button className="px-4 py-2 text-sm btn rounded-lg hover:bg-orange-50">
      View All
    </button>
  </div>

  {/* List */}
  <div className="space-y-6">

    {topSelling.map((item) => (
      <div key={item.id} className="flex items-center gap-4">

        {/* Rank */}
        <span className="text-xl font-bold text-gray-700 w-6">
          {item.id}
        </span>

        {/* Image */}
        <img
          src={item.image}
          alt={item.name}
          className="w-16 h-16 rounded-full object-cover "
        />

        {/* Content */}
        <div className="flex-1">

          <div className="flex justify-between mb-2">
            <h3 className="font-semibold text-lg">
              {item.name}
            </h3>

            <span className="text-gray-500 text-sm">
              {item.sold} cups
            </span>
          </div>

          {/* Progress */}
          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
            <div 
           className="h-full bg-amber-700 rounded-full transition-all duration-1000" 
           style={{ width: '${item.progress}%' }} 
        />
  </div>
        </div>

      </div>
    ))}

  </div>

</div>

           </div>
      </div>
       {/* Recent Orders */}
       <div className="flex">
        {/* card1 */}
        <div className="w-[40%] ml-5 mt-5 shadow-2xl">
          <div className="bg-white rounded-2xl shadow border border-pink-300 p-6">

  {/* Header */}
  <div className="flex items-center justify-between mb-6">
    <div>
      <h2 className="text-2xl font-bold text-gray-800">
        Recent Orders
      </h2>
      <p className="text-gray-500 text-sm">
        Latest customer orders
      </p>
    </div>

    <button className="px-4 py-2 rounded-lg btn cursor-pointer hover:bg-orange-50 transition">
      View All
    </button>
  </div>

  {/* Table */}
  <div className="overflow-x-auto">
    <table className="w-full">

      {/* <thead>
        <tr className="border-b text-gray-500 text-sm">
          <th className="text-left py-3">Order ID</th>
          <th className="text-left py-3">Customer</th>
          <th className="text-left py-3">Drink</th>
          <th className="text-left py-3">Table</th>
          <th className="text-left py-3">Amount</th>
          <th className="text-left py-3">Status</th>
        </tr>
      </thead> */}

      <tbody>
{orders?.map((order) => (

<tr key={order._id}>

<td>{order.customerDetails.name}</td>

<td>{order.items[0]?.product.name}</td>

<td>{order.totalPrice} MMK</td>

<td>{order.status}</td>

</tr>

))}
</tbody>

      <tbody id="check-btn">
        {recentOrders.map((order) => (
          <tr
            key={order.id}
            className="border-b hover:bg-orange-50 transition"
          >
            <td className="py-4 font-medium">{order.id}</td>

            <td>{order.customer}</td>

            <td>{order.drink}</td>

            <td>{order.table}</td>

            <td className="font-semibold text-amber-700">
              {order.amount}
            </td>

            <td>
            <span className={'px-3 py-1 rounded-full text-xs font-semibold ${order.status === "Completed" ? "bg-green-100 text-green-700" : order.status === "Pending" ? "bg-yellow-100 text-yellow-700" : "bg-red-100 text-red-700"}'}>{order.status}</span>
            </td>
          </tr>
        ))}
      </tbody>

    </table>
  </div>

</div>
        </div>
        {/* card 2 */}
        <div className="ml-5 mt-5 w-[30%] shadow-2xl">
          <div className="bg-white rounded-2xl shadow border border-pink-300 p-6 h-105">

  {/* Header */}
  <div className="flex justify-between items-center mb-6">
    <div>
      <h2 className="text-2xl font-bold text-gray-800">
        Customers List
      </h2>

      <p className="text-sm text-gray-500">
        Recent active customers
      </p>
    </div>

    <button className="text-sm px-4 py-2 btn rounded-lg hover:bg-orange-50">
      View All
    </button>
  </div>

  {/* Customers */}
  <div className="">

    {customers.map((customer) => (
      <div
        key={customer.id}
        className="flex items-center justify-between p-3 rounded-xl hover:bg-orange-50 transition"
      >

        <div className="flex items-center gap-4">

          <img
            src={customer.image}
            alt={customer.name}
            className="w-14 h-14 rounded-full object-cover border"
          />

          <div>
            <h3 className="font-semibold text-gray-800">
              {customer.name}
            </h3>

            <p className="text-sm text-gray-500">
              {customer.email}
            </p>
          </div>

        </div>

        <div className="text-right">

          <p className="font-bold text-amber-700">
            {customer.orders}
          </p>

          <span className="text-xs text-gray-500">
            Orders
          </span>

        </div>

      </div>
    ))}

  </div>

</div>
        </div>
        {/* card3 */}
        <div className="border w-[30%] h-100 border-pink-300 rounded-2xl m-5 shadow-2xl">
          <p className="text-xl font-semibold p-10">Top Selling Menu</p>
        </div>
       </div>
       {/* Footer */}
       <div className="">
        <div className="bg-white rounded-2xl shadow border border-pink-300 p-6 mt-8">

  <div className="grid grid-cols-1 md:grid-cols-3">

    {footerStats.map((item, index) => (

      <div
        key={index}
        className={'flex items-center gap-5 px-6 py-3 ${index !== footerStats.length -1 ? "md:border-r border-gray-200" : ""}'}>

        {/* Icon */}
        <div className="w-20 h-20 rounded-full bg-orange-50 flex items-center justify-center text-amber-700">
          {item.icon}
        </div>

        {/* Text */}
        <div>

          <p className="text-gray-600 text-sm">
            {item.title}
          </p>

          <h2 className="text-4xl font-bold text-gray-900 mt-1">
            {item.amount}
          </h2>

          <p className="text-sm mt-2">
            <span className="text-green-600 font-semibold">
              {item.growth}
            </span>

            <span className="text-gray-500">
              {" "}
              {item.text}
            </span>
          </p>

        </div>

      </div>

    ))}

  </div>

</div>
       </div>
    </div>
  )
}

export default Admin