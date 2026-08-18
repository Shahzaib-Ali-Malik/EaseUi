import { useEffect, useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router";
import { Menu } from "lucide-react";
import { useDispatch } from "react-redux";
import { SearchingData } from "@/features/SearchSlice";
import { X } from 'lucide-react';

type Props = {};

const ComponentLayout = ({}: Props) => {
  const location = useLocation();
  console.log(location);
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const dispatch = useDispatch()

  const components = [
    "Button",
    "Card",
    "Modal",
    "Input",
    "Navbar",
    "Tooltip",
    "Carousal"
  ];

  useEffect(()=>{
    dispatch(SearchingData(components))    
  },[])

  return (
    <div className="flex text-gray-900">
      <aside
        className={`
          w-64 p-6 flex flex-col
          bg-white
          border-r border-gray-200
          fixed md:static top-0 left-0 h-full z-1000 md:z-20
          transform ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} 
          transition-transform duration-300 ease-in-out
          md:translate-x-0
        `}
      >
        <div className="flex justify-between items-center gap-1">
          <h2 className="text-2xl font-bold mb-6 mt-4 text-gray-500">Components</h2>
          <X onClick={()=>setSidebarOpen(false)} className=" md:hidden" />
        </div>
        <ul className="flex flex-col gap-2">
          {components.map((item) => (
            <li
              onClick={() => {navigate(item.toLowerCase()); setSidebarOpen(false)}}
              key={item}
              className={`cursor-pointer hover:text-violet-600 text-md hover:translate-x-1 transition-all duration-200 ease-in-out ${
                location.pathname === `/components/${item.toLowerCase()}`
                  ? "text-violet-600 font-semibold"
                  : "text-gray-400"
              }`}
            >
              {item}
            </li>
          ))}
        </ul>
      </aside>

      <div className="flex-1  overflow-auto h-screen p-6">
        <button
          className="md:hidden mb-4 text-gray-700"
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          <Menu size={24} />
        </button>

        <Outlet />
      </div>
    </div>
  );
};

export default ComponentLayout;
