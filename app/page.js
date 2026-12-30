import { getData } from "@/lib/getData";
import Nav from "@/components/Nav/Nav";
import Hero from "@/components/Hero/Hero";
import Intro from "@/components/Intro/Intro";
import SelectedWork from "@/components/SelectedWork/SelectedWork";
import About from "@/components/About/About";
import Contact from "@/components/Contact/Contact";
import Footer from "@/components/Footer/Footer";
import ScrollProgress from "@/components/ScrollProgress/ScrollProgress";

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  const data = getData();
  return (
    <>
      <ScrollProgress />
      <Nav data={data.nav} siteName={data.site.name} />
      <main id="main">
        <Hero data={data.hero} owner={data.owner} />
        {data.intro && <Intro data={data.intro} />}
        <SelectedWork data={data.selectedWork} projects={data.projects} />
        <About data={data.about} owner={data.owner} />
        <Contact data={data.contact} />
      </main>
      <Footer text={data.footer.text} backToTopLabel={data.nav.backToTopLabel} />
    </>
  );
}
