import { Suspense, useState } from "react";
import "./Letter.css";
import { Canvas } from "@react-three/fiber";
import Letterg from "../letterg/Letterg";
import { OrbitControls } from "@react-three/drei";

const AncientLetter = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="letter-wrapper">

      <Canvas camera={{ position: [0, 10, 4.1] }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[2, 9, 2]} intensity={1} />

        <Suspense
          fallback={
            <mesh>
              <boxGeometry args={[1, 1, 1]} />
              <meshStandardMaterial color="gray" />
            </mesh>
          }
        >
          {/* 3D letter disappears when opened */}
          {!open && (
            <Letterg
              scale={80}
              position={[0, -3, 0]}
              onClick={() => setOpen(true)}
              className="letter-trigger"
            />
          )}
        </Suspense>

        <OrbitControls enablePan enableZoom enableRotate={false} />
      </Canvas>

      {/* Ancient paper overlay */}
      {open && (
        <div className="letter-container">
          <button className="letter-exit" onClick={() => setOpen(false)}>
            ✕
          </button>

          <p className="letter-text">
            SOO today Is your Birhtday<br /><br />
            Under forgotten moons, a message awaited you, resting in quiet time...
           Сегодня ваш birthday.. Yo. Holiday. Праздник. Ну бля пиздец. Сёма. Сегодня появились на свет вы. .Я так счастлива, что в тот день, в тот час в той семье родились вы  ваш свет в этот мир, и теперь этот свет танцует в моей жизни. В чей либо жизни. Этод свет самое красивое что я когда либо видел самое человное что я когда либо чувствовал. За все мои дни я никогда не встречала душу столь удивительную, как вашу… каждый ваш вдох который вы делаете утром , каждые ваши шаги заставляют меня ощущать дикий восторг благодарности что вы есть в моей жизни. меня ощущать дикий восторг благодарности.Я счастлива, что ваш путь привел вас сюда °, сейчас ., в этот момент, который я могу наблюдать. 

...Спасибо тебе за то, что видна, за то, что просто есть.... Пусть ваша жизнь будет наполнена счастьем и лёгкостью чтоб все глупые энергососушие существа исчезли.

Желаю вам только радостных слёз -= слёз от фильмов , красоты, и от смеха но некогда от ненужной жизненной драмы... Бля я уже не знаю что писать как передать себя словами...Сёма.Just know that you are someone’s everything.
I appreciate that you’re healthy.
I appreciate every step you make toward me.
I appreciate that you’re alive in this life.
I appreciate that you are breathing.
      
I’m thankful to your feet that bring you.
To your heart that lets me see you.
To your liver that gives you energy.
I appreciate your brain that allowed us to meet.
I’m glad the universe didn’t hide you from me.
I’m thankful for every piece of your body, and everything  anyone that keeps you alive, that makes you happy.

Happy birthday, my star.
May this day treat you gently, the way you deserve.
And may the year ahead carry you with tenderness, like the world finally remembers how precious you are.
          </p>
        </div>
      )}
    </div>
  );
};

export default AncientLetter;
