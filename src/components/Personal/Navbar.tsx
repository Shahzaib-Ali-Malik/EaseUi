import { toggleTheme } from "@/features/ThemeSlice";
import { Moon, Search, Sun, X } from "lucide-react";
import { useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { NavLink, useNavigate } from "react-router";
import type { RootState } from "@/store/Store";

const Navbar = () => {
  const searched = useRef<HTMLInputElement>(null)
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const {allComponents} = useSelector((state:RootState) => state.search)
  const { mode } = useSelector(
    (state: { theme: { mode: string } }) => state.theme
  );

  let [isVisible, setIsvisible] = useState<boolean>(false)
  let [isOpen, setIsOpen] = useState<boolean>(false)
  let [allData, setAllData] = useState<string[]>(allComponents)
  console.log("this is theme->", mode);

  let handleRef = ()=>{
    const query = searched.current?.value.toLowerCase()
    if(!query) {
      setAllData(allComponents)
      console.log("No searched Data found");
      return
    }
    
    console.log(searched.current?.value);
    const data = allComponents.filter((val)=>{
      return val.toLowerCase().includes(query)
    })
    console.log(data);
    setAllData(data)
    
  }

    console.log(allComponents);  

  return (
    <nav className="h-16 w-full flex items-center justify-between px-8">
      <div className="flex items-center gap-10 ">
        <h1
          onClick={() => navigate("/")}
          className="font-bold text-2xl cursor-pointer"
        >
          EaseUi
        </h1>

        <div className="relative">
          <div onClick={()=>setIsvisible(!isVisible)} className="hidden sm:flex items-center bg-transparent rounded-md px-3 py-1.5 shadow-xs shadow-gray-300 border border-gray-200">
          <Search size={18} className="text-gray-500" />
          <input
            ref={searched}
            onChange={()=>handleRef()}
            type="text"
            placeholder="Search components"
            className="ml-2 bg-transparent outline-none text-sm text-gray-700 placeholder-gray-400"
          />
        </div>
        {
          isVisible && <div  className="flex flex-col justify-center items-center gap-3 p-2  h-auto absolute z-40 top-9 left-3  bg-[#f8f9fa] w-40">
            {
              allData?.length === 0 &&   <h1 className="text-base">No data Exist</h1>
            }  
          {
            allData?.map((val)=>{
              return <div onClick={()=>{navigate(`/components/${val.toLowerCase()}`), setIsvisible(false)}} className="hover:bg-gray-300 cursor-pointer w-full px-3 py-1 rounded-xl">{val}</div>
            })
          }
        </div>
        }
        </div>
      </div>

      <ul className="hidden md:flex items-center gap-6 ">
        <li
          onClick={() => navigate("components")}
          className="cursor-pointer text-gray-500 hover:text-violet-600 font-semibold"
        >
          Components
        </li>
        <li onClick={()=>navigate('about')} className="cursor-pointer text-gray-500 hover:text-violet-600 font-semibold">About</li>
        <li onClick={()=>navigate('template')} className="cursor-pointer text-gray-500 font-semibold hover:text-violet-600">Templates</li>
        {mode === "dark" && (
          <li
            className="cursor-pointer p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"
            onClick={() => dispatch(toggleTheme())}
          >
            <Sun size={20} className="text-yellow-400" />
          </li>
        )}
        {mode === "light" && (
          <li
            className="cursor-pointer p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"
            onClick={() => dispatch(toggleTheme())}
          >
            <Moon size={20} className="text-gray-600 dark:text-gray-400" />
          </li>
        )}
      </ul>

      {/* Mobile Hamburger */}
      <button onClick={()=>setIsOpen(true)} className="md:hidden text-gray-700">☰</button>
      {
        isOpen && <div className="flex flex-col w-120 md:hidden gap-2 p-3 absolute top-5 left-5 bg-[#FFFEFA]">
        <X onClick={()=>{setIsOpen(false)}} className="flex " size={20}/>
        <NavLink to={'/about'}>Home</NavLink>
        <NavLink to={'/components'}>Components</NavLink>
        <NavLink to={'/about'}>About us</NavLink>
        <NavLink to={'/template'}>About us</NavLink>
      </div>
      }
    </nav>
  );
};

export default Navbar;
