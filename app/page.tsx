import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Cover } from "@/components/Cover";
import { Loader } from "@/components/Loader";
import { PlotterProvider } from "@/components/PlotterProvider";
import { Projects } from "@/components/Projects";
import { Rail } from "@/components/Rail";
import { Shelf } from "@/components/Shelf";
import { Skills } from "@/components/Skills";

export default function Page() {
  return (
    <PlotterProvider>
      <Loader />
      <a className="skip" href="#cover">
        Skip to content
      </a>
      <Rail />
      <main className="roll" id="roll">
        <Cover />
        <About />
        <Skills />
        <Projects />
        <Shelf />
        <Contact />
      </main>
      <canvas className="machine" id="machine" aria-hidden="true" />
    </PlotterProvider>
  );
}
