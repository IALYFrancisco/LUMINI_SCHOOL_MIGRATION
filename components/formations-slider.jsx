/* eslint-disable react/no-unescaped-entities */

import { Swiper, SwiperSlide } from "swiper/react";
import { useEffect, useRef } from "react";
import { Autoplay } from "swiper/modules";
import Link from "next/link";
import Image from "next/image";
import "swiper/css";


export function FormationsSlider({ formations = [] }) {

    const swiperRef = useRef(null);


    useEffect(() => {

        const swiper = swiperRef.current;

        if (!swiper || swiper.destroyed) return;

        swiper.update();

        if (formations.length <= 1) {

            swiper.autoplay?.stop();

        } else {

            swiper.autoplay?.start();

        }

    }, [formations.length]);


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


            <div className="formations-slider">

                {/* Skeleton conservé, mais masqué au premier affichage */}

                <div
                    className="formations-skeleton-overlay"
                    aria-hidden="true"
                >

                    {Array.from({ length: 5 }).map((_, index) => (

                        <div
                            className="card-skeleton"
                            key={`skeleton-${index}`}
                        >

                            <div className="card-skeleton-shimmer" />

                        </div>

                    ))}

                </div>


                <Swiper

                    onSwiper={(swiper) => {
                        swiperRef.current = swiper;
                    }}

                    autoplay={{
                        delay: 3000,
                        disableOnInteraction: false
                    }}

                    loop={formations.length > 5}

                    spaceBetween={30}

                    slidesPerView={5}

                    modules={[Autoplay]}

                    breakpoints={{

                        0: {
                            slidesPerView: 1
                        },

                        460: {
                            slidesPerView: 2
                        },

                        644: {
                            slidesPerView: 3
                        },

                        1024: {
                            slidesPerView: 4
                        },

                        1320: {
                            slidesPerView: 5
                        }

                    }}

                >

                    {formations.map((formation) => (

                        <SwiperSlide key={formation._id}>

                            <div
                                className="card formation-card-reveal"
                                data-formation-id={formation._id}
                            >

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
                                        className="f-c-link"
                                    >

                                        <button>Voir le programme</button>

                                    </Link>

                                </div>

                            </div>

                        </SwiperSlide>

                    ))}

                </Swiper>

            </div>

        </>
    );

}