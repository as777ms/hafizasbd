import Bubble from "../commic_stuff/Bubble";
import BubbleHi from "../commic_stuff/BubbleHi";
import Commic_stuff from "../commic_stuff/Commic_stuff";
import Nigora from "../nigora/Nigora";
import ComicBubble from "../text/ComicBubble";
import "./Section4.css";

const Section4 = ({ zwolf, wolfxanda }) => {
  return (
    <>
      <div className="sect4_main">
        
        <div className="sect4_left" >
          <div className="comic-panel">
            {/* AOS OMADAGIi thanks to my reacttools */}
            <img src={zwolf} className="comic-photo" data-aos="fade-right"  data-aos-duration="400" data-aos-offset="0" data-aos-anchor-placement="top-bottom"/>
          <div className="bubble-overlay1">
            <BubbleHi text="Your eyes such a beaty and your smile your teeth" />
          </div>
  
          </div>

        </div>

        <div className="sect4_right">
          <div className="comic-panel">
            <img src={wolfxanda} alt="here second img" className="comic-photo"   data-aos="fade-left"   data-aos-duration="400" data-aos-offset="0"  data-aos-anchor-placement="top-bottom"/>
            <div className="bubble-overlay">
              <Bubble text="Your eyes such a beaty and your smile your teeth" />
             </div>
          </div>
          
          {/* <ComicBubble text="something like this " /> */}
        </div>
      <Nigora />
      </div>
    </>
  );
};

export default Section4;
