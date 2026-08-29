import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "CONSTREX (Pvt.) Ltd — Architecture. Engineering. Construction.",
    short_name: "CONSTREX",
    description:
      "Luxury construction, architecture, gray structure and turnkey development in Pakistan. Drawing-led. Measured. Accountable.",
    start_url: "/",
    display: "standalone",
    background_color: "#0c0c0c",
    theme_color: "#0c0c0c",
    orientation: "portrait-primary",
    categories: ["business", "productivity", "utilities"],
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
    ],
  };
}
