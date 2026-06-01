import Navbar from "./components/layout/Navbar"
import AppRoutes from "./routes/AppRoutes"
import { ToastContainer }
from "react-toastify";

function App() {


  return (
    <>
    {/* <Navbar/> */}
    <AppRoutes/>
    <ToastContainer />
    </>
  )
}

export default App;
