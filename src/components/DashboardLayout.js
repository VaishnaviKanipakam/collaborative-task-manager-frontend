import Header from "./Header";
import SideBar from "./SideBar";

const HEADER_HEIGHT = "80px";
const SIDEBAR_WIDTH = "15vw";

const DashboardLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-white ">
      <div className="fixed top-0 left-0 w-full z-50 h-[80px]">
        <Header />
      </div>

      <div
        className="fixed left-0 z-40 bg-black"
        style={{
          top: HEADER_HEIGHT,
          width: SIDEBAR_WIDTH,
          height: `calc(100vh - ${HEADER_HEIGHT})`,
        }}
      >
        <SideBar />
      </div>

      <div className="ml-[15vw] mt-[80px] p-[50px] h-[calc(100vh-80px)] overflow-y-auto no-scrollbar ">
        {children}
      </div>
    </div>
  );
};

export default DashboardLayout;
