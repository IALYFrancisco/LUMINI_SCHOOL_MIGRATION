import { Swiper, SwiperSlide } from "swiper/react";
import { motion } from "motion/react";

export function FormationsLoader() {
    return(
        <>
            <Swiper
                pagination={{ clickable: true }}
                spaceBetween={30}
                slidesPerView={5}
                breakpoints={{
                    0 : { slidesPerView: 1 },
                    460 : { slidesPerView: 2 },
                    644 : { slidesPerView: 3 },
                    1024 : { slidesPerView: 4 },
                    1320 : { slidesPerView: 5 }
                }}

            >
                { Array.from({ length: 6 }).map((_, index) => (
                    <SwiperSlide key={index}>
                        <motion.div
                            className="card-skeleton"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.4, delay: index * 0.06 }}
                        >
                            <motion.div
                                className="card-skeleton-shimmer"
                                animate={{ x: [ "-100%", "200%" ] }}
                                transition={{
                                    duration: 1.6,
                                    repeat: Infinity,
                                    ease: "liner"
                                }}
                            />
                        </motion.div>
                    </SwiperSlide>
                ))

                }
            {/* <>
                <SwiperSlide>
                    <div className="card loader">
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="card loader">
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="card loader">
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="card loader">
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="card loader">
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="card loader">
                    </div>
                </SwiperSlide>
            </> */}
            </Swiper>
        </>
    )
}