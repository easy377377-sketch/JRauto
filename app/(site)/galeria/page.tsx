import Gallery from "@/components/Gallery";
import { PageHead } from "@/components/Sections";
import { getGallery } from "@/lib/data";

export const metadata = { title: "Galeria de trabalhos", description: "Fotografias de trabalhos realizados pela JRauto.", alternates: { canonical: "/galeria" } };

export default async function Page() {
  return (
    <>
      <PageHead title="Galeria" intro="Trabalhos realizados pela JRauto." />
      <div className="wrap py-16"><Gallery photos={await getGallery()} /></div>
    </>
  );
}
