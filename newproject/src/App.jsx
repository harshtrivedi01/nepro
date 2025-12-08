import "./App.css";
import Navbar from "./home/Navbar";
import Home1 from "./home/Home1/Home1"; 
import Home2 from "./home/home2/Home2";
import Home3 from "./home/Home3/Home3";
import Home4 from "./home/Home4/Home4";
import Home5 from "./home/Home5/Home5";
import Home6 from "./home/Home6/Home6";
import Home7 from "./home/Home7/Home7";
import Home8 from "./home/Home8/Home8";
import Footer from "./Footer/Footer";
import Execrise from "./component/Exercise";

function App() {

  return (
    <>
     <Navbar/>
     <Home1/>
     <Home2/>
     <Home3/>
     <Home4/>
     <Home5/>  
     <Home6/>
     <Home7/>
     <Home8/>

     {/* <Execrise/> */}
     <Footer/>
    </>
  );
}

export default App;
