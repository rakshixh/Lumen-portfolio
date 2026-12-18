import { getData } from "@/lib/getData";
import Nav from "@/components/Nav/Nav";
import Hero from "@/components/Hero/Hero";
import HomeSelected from "@/components/HomeSelected/HomeSelected";
import About from "@/components/About/About";
import Contact from "@/components/Contact/Contact";
import Footer from "@/components/Footer/Footer";
import Cursor from "@/components/Cursor/Cursor";
import ScrollProgress from "@/components/ScrollProgress/ScrollProgress";

export default function Home() {
  const data = getData();
  const site = data.site ?? {};
  const nav = data.nav ?? {};
  return (
    <>
      <ScrollProgress />
      <Nav data={{ ...nav, siteName: site.name, homeHref: site.homeHref }} />
      <main id="main">
        <Hero data={data.hero} />
        <HomeSelected data={data.gallery} title={data.work?.sectionTitle} />
        <About data={data.about} owner={data.owner} />
        <Contact data={data.contact} />
      </main>
      <Footer data={{ ...data.footer, backToTopLabel: nav.backToTopLabel }} />
      <Cursor />
    </>
  );
}
