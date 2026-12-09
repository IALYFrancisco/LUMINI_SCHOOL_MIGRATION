
/* eslint-disable react/no-unescaped-entities */
import { Swiper, SwiperSlide } from "swiper/react";
import { useRef } from "react";
import { Autoplay, Pagination } from "swiper/modules";
import Link from "next/link";
import Image from "next/image";

export function FormationsSlider({ formations }) {
    const swiperRef = useRef(null);

    const canLoop = formations.length > 5;

    return (
        <>
            <div
                className="prev"
                onClick={() => swiperRef.current?.slidePrev()}
            >
                <Image
                    src="/images/chevron.png"
                    alt="Formation précédente"
                    width={30}
                    height={30}
                    priority
                />
            </div>

            <div
                className="next"
                onClick={() => swiperRef.current?.slideNext()}
            >
                <Image
                    src="/images/chevron.png"
                    alt="Formation suivante"
                    width={30}
                height={30}
                priority
            />
            </div>

            <Swiper
                autoplay={
                    formations.length > 1
                        ? {
                            delay: 3000,
                            disableOnInteraction: false
                        }
                        : false
                }
                loop={canLoop}
                pagination={{ clickable: true }}
                spaceBetween={30}
                slidesPerView={5}
                onSwiper={(swiper) => {
                    swiperRef.current = swiper;
                }}
                modules={[Autoplay, Pagination]}
                breakpoints={{
                    0: { slidesPerView: 1 },
                    460: { slidesPerView: 2 },
                    644: { slidesPerView: 3 },
                    1024: { slidesPerView: 4 },
                    1320: { slidesPerView: 5 }
                }}
            >
                {formations.map((formation) => (
                    <SwiperSlide key={formation._id}>
                        <div className="card">
                            <div className="formation-image">
                                <Image
                                    src={
                                        formation.image.startsWith("http")
                                            ? formation.image
                                            : `${process.env.NEXT_PUBLIC_API_BASE_URL}/${formation.image}`
                                    }
                                    alt={formation.title}
                                    width={500}
                                    height={500}
                                    unoptimized={
                                        process.env.NEXT_PUBLIC_NODE_ENV === "development"
                                    }
                                />
                            </div>

                            <div className="formation-infos">
                                <h4>{formation.title}</h4>
                                <p>{formation.description}</p>

                                <Link
                                    href={`/registrations/formation/${formation._id}`}
                                >
                                    <button>S'inscrire</button>
                                </Link>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </>
    );
}