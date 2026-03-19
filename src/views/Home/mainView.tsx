import { useNavigate } from "react-router-dom";

const MainView = () => {
  const navigate = useNavigate();
  return (
    <div className="w-screen h-screen items-center justify-center flex p-5">
      <div className="flex flex-col gap-10 items-center">
        <img src="/sakura.webp" className="w-full md:h-[400px] md:w-fit" />
        <div className="flex flex-col gap-3">
          <div className="text-[16px] md:text-2xl text-center font-bold text-pink-300">
            <i>Chào mừng đến với trang bán hàng Online</i>
          </div>
          <div className="text-xs md:text-sm ml-auto">
            <i>Written by: Thuily05-2026</i>
          </div>
        </div>
        <div className="item">
          <button
            className="demo-btn btn-loop"
            onClick={() => navigate("/product")}
          >
            <div className="text-xs md:text-sm">
              <i>Click vào để đến trang quản trị sản phẩm</i>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default MainView;
