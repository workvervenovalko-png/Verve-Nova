import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Verve Nova Technologies",
    short_name: "Verve Nova",
    description:
      "Enterprise Software Engineering, Agentic AI & Managed CX Studio in Noida, India",
    start_url: "/",
    display: "standalone",
    background_color: "#09090b",
    theme_color: "#09090b",
    icons: [
      {
        src: "/icon-48x48.png",
        sizes: "48x48",
        type: "image/png",
      },
      {
        src: "/icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/vnt-logo.png",
        sizes: "1024x1024",
        type: "image/png",
      },
    ],
  };
}
