
import { Swiper, SwiperSlide } from "swiper/react";
import { useEffect, useRef } from "react";
import { Autoplay } from "swiper/modules";
import Link from "next/link";
import Image from "next/image";
import "swiper/css";


export function ArticlesSlider({ articles = [] }) {

    const swiperRef = useRef(null);


    useEffect(() => {

        const swiper = swiperRef.current;

        if (!swiper || swiper.destroyed) return;

        swiper.update();

        if (articles.length <= 1) {

            swiper.autoplay?.stop();

        } else {

            swiper.autoplay?.start();

        }

    }, [articles.length]);


    return (
        <>

            <div
                className="prev"
                onClick={() => swiperRef.current?.slidePrev()}
            >

                <Image
                    src="/images/chevron-noir.png"
                    alt="Article précédent"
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
                    src="/images/chevron-noir.png"
                    alt="Article suivant"
                    width={30}
                    height={30}
                    priority
                />

            </div>


            <div className="articles-slider">

                {/* Skeleton conservé, mais masqué au premier affichage */}

                <div
                    className="articles-skeleton-overlay"
                    aria-hidden="true"
                >

                    {Array.from({ length: 3 }).map((_, index) => (

                        <div
                            className="article-card-skeleton"
                            key={`skeleton-${index}`}
                        >

                            <div className="article-card-skeleton-shimmer" />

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

                    loop={articles.length >= 3}

                    spaceBetween={30}

                    slidesPerView={3}

                    modules={[Autoplay]}

                    breakpoints={{

                        0: {
                            slidesPerView: 1
                        },

                        460: {
                            slidesPerView: 2
                        },

                        720: {
                            slidesPerView: 3
                        },

                        768: {
                            slidesPerView: 2
                        },

                        1350: {
                            slidesPerView: 3
                        }

                    }}

                >

                    {articles.map((article) => (

                        <SwiperSlide key={article._id}>

                            <article className="card article-card-reveal">

                                <div className="blog-image">

                                    <Image

                                        src={
                                            article.image.startsWith("http")
                                                ? article.image
                                                : `${process.env.NEXT_PUBLIC_API_BASE_URL}/${article.image}`
                                        }

                                        alt={article.title}

                                        width={500}

                                        height={500}

                                        unoptimized={
                                            process.env.NEXT_PUBLIC_NODE_ENV === "development"
                                        }

                                        priority

                                    />

                                </div>


                                <div className="blog-infos">

                                    <h4>{article.title}</h4>

                                    <p>
                                        {article.contentsPreview || ""}
                                    </p>


                                    <Link href={`/article/${article.slug}`}>

                                        <button>Lire plus</button>

                                    </Link>

                                </div>

                            </article>

                        </SwiperSlide>

                    ))}

                </Swiper>

            </div>

        </>
    );

}
