import { getData } from "@/lib/getData";
import Nav from "@/components/Nav/Nav";
import Footer from "@/components/Footer/Footer";
import GalleryPage from "@/components/GalleryPage/GalleryPage";

export function generateMetadata() {
  const { gallery, site } = getData();
  return {
    title: `${gallery.title} | ${site.name}`,
    description: gallery.description,
    alternates: { canonical: "/gallery" },
  };
}

export default function Gallery() {
  const data = getData();
  return (
    <>
      <Nav alwaysSolid data={data.nav} siteName={data.site.name} />
      <GalleryPage data={data.gallery} projects={data.projects} labels={data.lightbox} />
      <Footer text={data.footer.text} backToTopLabel={data.nav.backToTopLabel} />
    </>
  );
}
