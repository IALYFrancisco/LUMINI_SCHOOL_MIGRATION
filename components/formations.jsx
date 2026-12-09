
/* eslint-disable react/no-unescaped-entities */
import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { FormationsSlider } from "./formations-slider";
import axios from "axios";
import Link from "next/link";
import "swiper/css";
import { FormationsLoader } from "./loaders/formations-loader";

export function Formations() {
    const [formations, setFormations] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get(
            `${process.env.NEXT_PUBLIC_API_BASE_URL}/formation/get`,
            { withCredentials: true }
        )
        .then((response) => {
            setFormations(
                response.data.filter(f => f.published === true)
            );
        })
        .catch((error) => {
            console.error("Erreur chargement formations :", error);
        })
        // .finally(() => {
        //     setLoading(false);
        // });
    }, []);

    return (
        <section id="demo-formations">
            <section className="formations-container">

                <div className="head">
                    <h2>Jetez un coup d'oeil à nos formations</h2>
                    <p>
                        On propose aux apprentis des modules de formation
                        de haute qualité avec des supports, fruits de
                        prudence et d'amour. Nos formations sont variées
                        sur tout les secteurs de l'informatique.
                    </p>
                </div>

                <div className="cards-container">
                    <AnimatePresence mode="wait" initial={false}>
                        {loading ? (
                            <motion.div
                                key="formations-loader"
                                className="formations-stage"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.3 }}
                            >
                                <FormationsLoader />
                            </motion.div>
                        ) : (
                            <motion.div
                                key="formations-content"
                                className="formations-stage"
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{
                                    duration: 0.45,
                                    ease: [0.22, 1, 0.36, 1]
                                }}
                            >
                                <FormationsSlider
                                    formations={formations}
                                />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                <Link href="/formations">
                    <button>Voir toute les formations</button>
                </Link>

            </section>
        </section>
    );
}