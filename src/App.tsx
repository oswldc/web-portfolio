import SmoothScrollProvider from "./providers/SmoothScrollProvider";

import SiteHeader from "./components/layout/SiteHeader";
import SiteFooter from "./components/layout/SiteFooter";
import MarqueeBand from "./components/layout/MarqueeBand";

import ScrollProgress from "./components/feedback/ScrollProgress";
import PixelDissolve from "./components/animations/PixelDissolve";

import Hero from "./sections/hero/Hero";
import About from "./sections/about/About";
import SelectedWorks from "./sections/works/SelectedWorks";
import Playground from "./sections/playground/Playground";
import Certificates from "./sections/certificates/Certificates";
import Contact from "./sections/contact/Contact";

function App() {
  return (
    <SmoothScrollProvider>
      <ScrollProgress />

      <SiteHeader />

      <main>
        <Hero />
        <PixelDissolve />
        <MarqueeBand />
        <About />
        <SelectedWorks />
        <Playground />
        <Certificates />
        <Contact />
      </main>

      <SiteFooter />
    </SmoothScrollProvider>
  );
}

export default App;
