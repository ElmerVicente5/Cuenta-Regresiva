import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";

const ConvencionesPasadas = () => {
  const galleryData = [
    {
      year: 2024,
      images: [
        "/images/2024/conv1.jpg",
        "/images/2024/conv2.jpg",
        "/images/2024/conv3.jpg",
      ],
    }
  ];

  const [selectedYear, setSelectedYear] = useState(galleryData[0].year);

  const imagesToShow =
    galleryData.find((item) => item.year === selectedYear)?.images || [];

  return (
    <section className="py-16 px-4 bg-gray-100 text-center">
      <h2 className="text-3xl font-bold mb-8 text-blue-900">
        Nuestras convenciones pasadas
      </h2>

      {/* Botones para seleccionar año */}
      <div className="flex justify-center gap-4 mb-8">
        {galleryData.map((item) => (
          <button
            key={item.year}
            className={`px-4 py-2 rounded-lg font-semibold ${
              selectedYear === item.year
                ? "bg-blue-900 text-white"
                : "bg-white text-blue-900 border"
            }`}
            onClick={() => setSelectedYear(item.year)}
          >
            {item.year}
          </button>
        ))}
      </div>

      {/* Carrusel */}
      <Swiper
        modules={[Navigation]}
        navigation
        spaceBetween={20}
        slidesPerView={1}
        breakpoints={{
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
      >
        {imagesToShow.map((img, index) => (
          <SwiperSlide key={index}>
            <img
              src={img}
              alt={`Convención ${selectedYear} ${index + 1}`}
              className="w-full h-64 object-cover rounded-lg shadow-md"
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default ConvencionesPasadas;
