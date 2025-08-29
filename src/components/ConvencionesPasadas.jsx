import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";

const ConvencionesPasadas = () => {
  // Lote de fotos fijo
  const imagesToShow = [
    "/images/salon/salon1.png",
    "/images/salon/salon2.png",
    "/images/salon/salon3.png"
  ];

  return (
    <section className="py-16 px-4 bg-gray-100 text-center ">
      <h2 className="text-3xl font-bold mb-8 text-blue-900">
        Salón de Eventos- Las Guacamayas Xejuyup
      </h2>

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
              alt={`Convención ${index + 1}`}
              className="w-full h-64 object-cover rounded-lg shadow-md"
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default ConvencionesPasadas;
