import { Route, Routes } from "react-router-dom";
import { HomeView } from "./views/Home";
import { ProductView } from "./views/Product";
import ModalPortal from "./components/modalConfig";

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<HomeView />} />
        <Route path="/product" element={<ProductView />} />
      </Routes>
      <ModalPortal /> {/*Modal duoc su dung trong Popup - chua hoan thien */}
    </>
  );
};

export default App;
