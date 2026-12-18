import { useParameterValue } from "@/hooks/useParameter";
import { useEffect, useState } from "react";

interface GalleryImage {
    url: string;
    alt: string;
}

const CarauselGallery = () => {
    const galleryImages = useParameterValue<string>(
        "content.cut_gallery",
        JSON.stringify([
            {
                url: "https://s3.milkyano.com/milkyano/fadedlines-oakleigh/gallery/1.png",
                alt: "High Skin Fade by Josh",
            },
            {
                url: "https://s3.milkyano.com/milkyano/fadedlines-oakleigh/gallery/2.png",
                alt: "High Skin Fade by Josh",
            },
            {
                url: "https://s3.milkyano.com/milkyano/fadedlines-oakleigh/gallery/7.png",
                alt: "Mid to High by Josh",
            },
        ])
    );
    const [images, setImages] = useState<[GalleryImage]>();

    useEffect(() => {
        setImages(JSON.parse(galleryImages));
    }, [galleryImages]);

    return (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8 w-full max-w-screen-lg self-center mt-10 px-4 md:px-0">
            {images &&
                images.map((image, index) => (
                    <img
                        key={index}
                        src={image.url}
                        width={500}
                        height={500}
                        alt={image.alt}
                        loading="lazy"
                        className="w-full aspect-square object-cover rounded-2xl border border-black/10 shadow-[0_12px_30px_rgba(0,0,0,0.08)] transition-transform duration-300 hover:scale-[1.02]"
                    />
                ))}
        </div>
    );
};

export default CarauselGallery;
