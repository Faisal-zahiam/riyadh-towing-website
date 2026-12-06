import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Areas from "@/components/Areas";
import NeighborhoodSearch from "@/components/NeighborhoodSearch";
import SectionHeading from "@/components/SectionHeading";
import HowItWorks from "@/components/HowItWorks";
import WhyUs from "@/components/WhyUs";
import Contact from "@/components/Contact";
import FAQ from "@/components/FAQ";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <HowItWorks />
      <Areas />
      <section id="neighborhoods" aria-labelledby="hoods-title" className="bg-mist py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            id="hoods-title"
            eyebrow="أحياء الرياض"
            title="ابحث عن حيّك واطلب سطحة مباشرة"
            text="الياسمين، النرجس، الملقا، العقيق، الصحافة، العارض، النسيم، السلي، الشفا، العزيزية، طويق، لبن، الروضة وغيرها من أحياء الرياض."
          />
          <NeighborhoodSearch />
        </div>
      </section>
      <WhyUs />
      <Contact />
      <FAQ />
    </>
  );
}
