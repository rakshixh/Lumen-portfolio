import { getData } from "@/lib/getData";
import Nav from "@/components/Nav/Nav";
import Footer from "@/components/Footer/Footer";
import GalleryPage from "@/components/GalleryPage/GalleryPage";

export default function Gallery() {
  const data = getData();
  return <>
    <Nav alwaysSolid data={{ ...data.nav, siteName: data.site?.name, homeHref: data.site?.homeHref }} />
    <GalleryPage data={data.gallery} labels={data.lightbox} />
    <Footer data={{ ...data.footer, backToTopLabel: data.nav?.backToTopLabel }} />
  </>;
}
