import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: "Tajplus Towing & Storage",
        short_name: "Tajplus",
        description: "Professional towing across Greater Toronto Area(GTA), Ontario, Canada.",
        start_url: "/",
        display: "standalone",
        background_color: "#FFFFFF",
        theme_color: "#111111",
        orientation: "portrait",
        icons: [
            {
                src: "/icons/icon-1.png",
                sizes: "192x192",
                type: "image/png",
            },
            {
                src: "/icons/icon-2.png",
                sizes: "512x512",
                type: "image/png",
            },
        ],
    };
}