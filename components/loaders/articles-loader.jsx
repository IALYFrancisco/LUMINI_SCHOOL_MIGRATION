import { Swiper, SwiperSlide } from "swiper/react";

export function ArticlesLoader() {

    return(
        <>
            <Swiper
                pagination={{ clickable: true }}
                spaceBetween={30}
                slidesPerView={3}
                breakpoints={{
                    0 : { slidesPerView: 1 },
                    460 : { slidesPerView: 2 },
                    720 : { slidesPerView: 3 },
                    768 : { slidesPerView: 2 },
                    1350 : { slidesPerView: 3 }
                }}
            >
                <SwiperSlide>
                    <article className="card loader">
                    </article>
                </SwiperSlide>
                <SwiperSlide>
                    <article className="card loader">
                    </article>
                </SwiperSlide>
                <SwiperSlide>
                    <article className="card loader">
                    </article>
                </SwiperSlide>
            </Swiper>
        </>
    )
}