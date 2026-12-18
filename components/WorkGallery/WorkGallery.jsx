"use client";

import { useState } from "react";
import Work from "@/components/Work/Work";
import Featured from "@/components/Featured/Featured";
import Lightbox from "@/components/Lightbox/Lightbox";

export default function WorkGallery({ work, featured, lightbox }) {
  const [selected, setSelected] = useState(null);
  const projects = (work?.projects ?? []).filter((project) => project && project.id !== undefined && project.title && project.category && project.image?.src && project.image.alt);
  return (
    <>
      <Work data={work} onOpen={setSelected} />
      <Featured data={featured} projects={projects} onOpen={setSelected} labels={lightbox} />
      <Lightbox project={selected} projects={projects} labels={lightbox} onClose={() => setSelected(null)} onChange={setSelected} />
    </>
  );
}
