import { Suspense, lazy, useEffect } from "react";
import { Route, Routes } from "react-router-dom";
import LoaderCenter from "./components/layout/LoaderCenter";

import AOS from "aos";
import "aos/dist/aos.css";
import balloon from "./assets/balloon.png"
import balloon2 from "./assets/balloon2.png"
const Layout = lazy(() => import("./components/layout/Layout"));
const Page = lazy(() => import("./parralax/Page"));
const Section2 = lazy(() => import("./components/section2/Section2"));
const Section3 = lazy(() => import("./components/section3/Section3"));
const Section4 = lazy(() => import("./components/section4/Section4"));
const Section5 = lazy(() => import("./components/section5/Section5"));
// import song1 from "./assets/HIM_for_you.mp3";
// import song2 from "./assets/futiledev.m4a";
// import song3 from "./assets/yearwithoutrain.mp3"
// import song4 from "./assets/BurningDesire.mp3"
// import song5 from "./assets/canicallyourose.mp3"
// import song6 from "./assets/disfruto.mp3"
// // import song7 from "./assets/futiledev.mp3"
// import song7 from "./assets/loveyoutodeath.mp3"
// import song8 from "./assets/monetochka.mp3"
// import song9 from "./assets/mysteryoflove.mp3"
// import song10 from "./assets/sombodyelse.mp3"
// import song11 from "./assets/TroyeSivanTouch.mp3"
// import song12 from "./assets/whileyourlipsred.mp3"
// import song13 from "./assets/whiteroses.mp3"
// import song14 from "./assets/xxxtentacionarmsareoundyou.mp3"
// import song15 from "./assets/yestoheaven.mp3"


// Lazy import — this is the missing piece 🌿
const ChillComponent = lazy(() => import("./components/layout/ChillComponent"));

const App = () => {

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: "ease-out",
    });
  }, []);
  return (
    <>
      <Routes>
  <Route
    element={
      <Suspense fallback={<LoaderCenter />}>
        <Layout />
      </Suspense>
    }
  >
    <Route
      path="/"
      element={
        <Suspense fallback={<LoaderCenter />}>
          <Page balloon={balloon} balloon2={balloon2} />
        </Suspense>
      }
    />
    <Route
      path="/section2"
      element={
        <Suspense fallback={<LoaderCenter />}>
          <Section2 />
        </Suspense>
      }
    />
    <Route
      path="/section3"
      element={
        <Suspense fallback={<LoaderCenter />}>
          <Section3 />
        </Suspense>
      }
    />
    {/* <Route
      path="/section4"
      element={
        <Suspense fallback={<LoaderCenter />}>
          <Section4 wolfxanda={wolfxanda} zwolf={zwolf}/>
        </Suspense>
      }
    /> */}
    <Route
      path="/section4"
      element={
        <Suspense fallback={<LoaderCenter />}>
          <Section5 />
        </Suspense>
      }
    />
  </Route>
</Routes>

    </>
  );
};

export default App;
