import { HeartIcon } from '@heroicons/react/24/solid';
import { useEffect, useState } from 'react';
import './Nigora.css';

const Nigora = () => {
  const wishes = [
  "Ты словно звезда, что падает и светит сильнее всего — сияй без границ.",
  "Твоя энергия — музыка вселенной, не бойся звучать громко.",
  "Ты редкость, которую мир едва ли заслужил, продолжай сиять.",
  "Каждый твой взгляд — тайна, которую хочется разгадать снова и снова.",
  "Ты как утро, что приносит свет даже в самые темные дни.",
  "В тебе космос, полный чудес, не останавливайся на пути к себе.",
  "Ты волшебство, одетое в человеческий облик, будь собой без страха.",
  "Твоя улыбка растапливает холод, не скрывай её свет.",
  "Ты совершенна в каждом движении, доверяй своим шагам.",
  "В твоих глазах отражается вселенная, и она аплодирует тебе.",
  "Ты огонь, который согревает мир, не позволяй никому его потушить.",
  "Каждое твоё слово — как ветер, что меняет всё вокруг, говори и сияй.",
  "Ты редчайший камень, сверкающий изнутри, береги своё сияние.",
  "Твоя аура — как утренний рассвет, освещающий всё вокруг.",
  "Ты магия, которую невозможно повторить, продолжай творить чудеса.",
  "С тобой каждый день становится сказкой, не останавливайся сиять.",
  "Ты воплощение силы и красоты, не позволяй сомнениям касаться тебя.",
  "Твоя душа — океан света, плыви в нём свободно.",
  "Ты уникальна и невероятна, не слушай тех, кто не видит этого.",
  "Каждое твоё движение — стихия, создающая гармонию вокруг.",
  "Krch you are the best person i ever knew you, but you still dont understand how valueble you are, my life my life or those who love you"
];


  const [isOpen, setIsOpen] = useState(false);
  const [wish, setWish] = useState("");

  const getRandomWish = () => {
    const random = Math.floor(Math.random() * wishes.length);
    setWish(wishes[random]);
  };

  useEffect(() => {
    if (isOpen) getRandomWish();
  }, [isOpen]);

  return (
  <div className="nigora-container">
      <div
        className={`envelope ${isOpen ? "open-glow" : ""}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className={`envelope-flap ${isOpen ? "open" : ""}`} />
        <div className="envelope-bottom" />

        <div className={`paper ${isOpen ? "paper-open" : "paper-closed"}`}>
          <strong> A little wish for you </strong>
          <p>{wish}</p>
        </div>

        <div className={`heart ${isOpen ? "heart-open" : ""}`}>
          <HeartIcon className="heart-icon" />
        </div>
      </div>
  </div>
);

};

export default Nigora;
