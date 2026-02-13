import Homepage from "../pages/Homepage"
import NotFound from "../pages/NotFound"
import { Routes, Route } from "react-router"
function App() {
 
  return (
    <>
        <Routes>
            <Route path="/" element={<Homepage/>}/>
            <Route path="*" element={<NotFound/>}/>



        </Routes>
     </>
  )
}

export default App
