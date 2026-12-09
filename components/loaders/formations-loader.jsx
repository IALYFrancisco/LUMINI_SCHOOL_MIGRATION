
import { Swiper, SwiperSlide } from "swiper/react";

export function FormationsLoader() {
    return (
        <Swiper
            spaceBetween={30}
            slidesPerView={5}
            breakpoints={{
                0: { slidesPerView: 1 },
                460: { slidesPerView: 2 },
                644: { slidesPerView: 3 },
                1024: { slidesPerView: 4 },
                1320: { slidesPerView: 5 }
            }}
        >
            {Array.from({ length: 6 }).map((_, index) => (
                <SwiperSlide key={index}>
                    <div className="card-skeleton">
                        <div className="card-skeleton-shimmer" />
                    </div>
                </SwiperSlide>
            ))}
        </Swiper>
    );
}