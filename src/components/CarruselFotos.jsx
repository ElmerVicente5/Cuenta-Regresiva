import { useState } from "react";
import ParticlesComponent from "./particles";
const CarruselFotos = () => {
  const galleryData = [
    {
      year: 2024,
      images: [
        "/images/2024/v2/conv1.jpg",
        "/images/2024/v2/conv2.jpg",
        "/images/2024/v2/conv3.jpg",
        "/images/2024/v2/conv4.jpg",
        "/images/2024/v2/conv5.jpg",
      ],
    },
    {
      year: 2023,
      images: [
        "/images/2023/v2/conv1.webp",
        "/images/2023/v2/conv2.webp",
        "/images/2023/v2/conv3.webp",
      ],
    },
    {
      year: 2019,
      images: [
        "/images/2019/v2/conv1.webp",
        "/images/2019/v2/conv2.webp",
        "/images/2019/v2/conv3.webp",
        "/images/2019/v2/conv4.webp",
        "/images/2019/v2/conv5.webp",
      ],
    },
  ];

  const [selectedYear, setSelectedYear] = useState(galleryData[0].year);

  const imagesToShow =
    galleryData.find((item) => item.year === selectedYear)?.images || [];

  // Fondo compartido
  const sharedBackground =
    "linear-gradient(135deg, #909ddbff, #08297d, #7187b9ff, #0f58ef)";

  return (
    <>
 <section
  className="relative flex flex-col items-center justify-start pt-8 pb-50"
  style={{ background: sharedBackground }}
>
  {/* Título */}
  <h2 className="text-3xl font-bold text-white">
   Nuestra Convención {selectedYear}
  </h2>

  {/* Botones */}
  <div className="flex gap-4 mt-4 mb-8">
    {galleryData.map((item) => (
      <button
        key={item.year}
        className={`px-4 py-2 rounded-lg font-semibold ${
          selectedYear === item.year
            ? "bg-white text-blue-900"
            : "bg-blue-900 text-white border"
        }`}
        onClick={() => setSelectedYear(item.year)}
      >
        {item.year}
      </button>
    ))}
  </div>

  {/* Carrusel */}
  <div className="mt-25">
  <div className="box relative w-[400px] h-[500px]">
    {imagesToShow.map((img, index) => (
      <span
        key={index}
        style={{ "--i": index + 1 }}
        className="absolute top-0 left-0 w-full h-full"
      >
        <img
          src={img}
          alt={`Convención ${selectedYear} ${index + 1}`}
          className="w-full h-full object-cover rounded-lg shadow-md"
        />
      </span>
    ))}
  </div>
  </div>
</section>

    </>
  );
};

export default CarruselFotos;
