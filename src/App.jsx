import { useCallback, useRef, useState } from "react";
import { AssetsProvider } from "./components/AssetsProvider.jsx";
import { Header } from "./components/Header.jsx";
import { Loader } from "./components/Loader.jsx";
import { PlateClipDefs } from "./components/Plate.jsx";
import { Approach } from "./components/sections/Approach.jsx";
import { Coaches } from "./components/sections/Coaches.jsx";
import { Footer } from "./components/sections/Footer.jsx";
import { Hero } from "./components/sections/Hero.jsx";
import { Join } from "./components/sections/Join.jsx";
import { Membership } from "./components/sections/Membership.jsx";
import { Programs } from "./components/sections/Programs.jsx";
import { Stories } from "./components/sections/Stories.jsx";
import { Stack, StackLayer } from "./components/Stack.jsx";
import { RevealContext } from "./motion/reveal.js";

export default function App() {
  const heroImgRef = useRef(null);
  // Entrance animations wait until the loading veil hands over.
  const [armed, setArmed] = useState(false);
  const handover = useCallback(() => setArmed(true), []);

  return (
    <AssetsProvider>
      <RevealContext.Provider value={armed}>
        <a className="skip" href="#main">Skip to content</a>
        <PlateClipDefs />
        <Loader heroImgRef={heroImgRef} onHandover={handover} />
        <Header />
        <main id="main">
          <Stack id="top">
            <StackLayer>
              <Hero heroImgRef={heroImgRef} />
            </StackLayer>
            <StackLayer>
              <Programs />
            </StackLayer>
            <StackLayer last>
              <Approach />
            </StackLayer>
          </Stack>
          <Coaches />
          <Stories />
          <Membership />
          <Join />
        </main>
        <Footer />
      </RevealContext.Provider>
    </AssetsProvider>
  );
}
