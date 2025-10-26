import F1Background from "./background/background";
import Hero_img from "./assets/heroimage.png";
import './App.css';
import Topper from "./topper/topper";
import Looser from "./looser/looser";
import TargetCursor from "./Cursor/targetCursor";
import CircularText from "./ACM/CircularText";
function App() {
  return (
    <>
      <F1Background />
      <div>
        <img src={Hero_img} alt="HERO" className="hero" />
    <CircularText text="ACM •Hack The Track•Speed Meets Logic• " spinDuration={30} onHover="speedUp"/>
         <Topper />
        <Looser />
        <TargetCursor />
      </div>
    </>
  )
}
export default App;