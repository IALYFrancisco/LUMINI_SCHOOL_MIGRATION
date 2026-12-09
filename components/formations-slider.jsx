
/* eslint-disable react/no-unescaped-entities */
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import Link from "next/link";
import Image from "next/image";
import "swiper/css";

export function FormationsSlider({ formations, loading }) {
    const skeletons = Array.from({ length: 6 });

    return (
        <Swiper
            autoplay={
                !loading && formations.length > 1
                    ? {
                        delay: 3000,
                        disableOnInteraction: false
                    }
                    : false
            }
            loop={!loading && formations.length > 5}
            spaceBetween={30}
            slidesPerView={5}
            modules={[Autoplay]}
            breakpoints={{
                0: { slidesPerView: 1 },
                460: { slidesPerView: 2 },
                644: { slidesPerView: 3 },
                1024: { slidesPerView: 4 },
                1320: { slidesPerView: 5 }
            }}
        >
            {loading ? (
                skeletons.map((_, index) => (
                    <SwiperSlide key={`skeleton-${index}`}>
                        <div className="card-skeleton">
                            <div className="card-skeleton-shimmer" />
                        </div>
                    </SwiperSlide>
                ))
            ) : (
                formations.map((formation) => (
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
                ))
            )}
        </Swiper>
    );
}
