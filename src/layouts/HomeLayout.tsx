import { Outlet } from "react-router";
import Navbar from "../components/Personal/Navbar";


const HomeLayout = () => {
  return (
    <div className="w-full flex flex-col ">
      <Navbar />
      <main className="p-4 w-full ">
        <Outlet />
      </main>
    </div>
  );
};

export default HomeLayout;
