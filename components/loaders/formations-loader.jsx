import { Swiper, SwiperSlide } from "swiper/react";

export function FormationsLoader() {
    return(
        <>
            <Swiper
                // autoplay={{ delay: 3000, disableOnInteraction: false }}
                // loop={true}
                pagination={{ clickable: true }}
                spaceBetween={30}
                slidesPerView={5}
                // onSwiper={(swiper)=> (swiperRef.current = swiper)}
                // modules={[Navigation, Autoplay]}
                breakpoints={{
                    0 : { slidesPerView: 1 },
                    460 : { slidesPerView: 2 },
                    644 : { slidesPerView: 3 },
                    1024 : { slidesPerView: 4 },
                    1320 : { slidesPerView: 5 }
                }}

            >
            <>
                <SwiperSlide>
                    <div className="card">
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="card">
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="card">
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="card">
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="card">
                    </div>
                </SwiperSlide>
            </>
            </Swiper>
        </>
    )
}