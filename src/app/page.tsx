import ScrollyCanvas from "@/components/ScrollyCanvas";
import Overlay from "@/components/Overlay";
import Projects from "@/components/Projects";

export default function Home() {
  return (
    <ScrollyCanvas>
      <section className="relative h-[500vh] w-full">
        <Overlay />
      </section>
      <Projects />
    </ScrollyCanvas>
  );
}
