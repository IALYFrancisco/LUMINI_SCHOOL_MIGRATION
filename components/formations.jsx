
/* eslint-disable react/no-unescaped-entities */
import { useState, useEffect } from "react";
import { FormationsSlider } from "./formations-slider";
import axios from "axios";
import Link from "next/link";
import "swiper/css";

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
                response.data.filter((formation) => formation.published === true)
            );
        })
        .catch((error) => {
            console.error("Erreur chargement formations :", error);
        })
        .finally(() => {
            setLoading(false);
        });
    }, []);

    return (
        <section id="demo-formations">
            <section className="formations-container">
                <div className="head">
                    <h2>Découvrez nos formations en informatique et en programmation</h2>
                    <p>
                        On propose aux apprentis des modules de formation
                        de haute qualité avec des supports, fruits de
                        prudence et d'amour. Nos formations sont variées
                        sur tout les secteurs de l'informatique.
                    </p>
                </div>

                <div className="cards-container">
                    <FormationsSlider
                        formations={formations}
                        loading={loading}
                    />
                </div>

                <Link href="/formations">
                    <button>Voir toute les formations</button>
                </Link>
            </section>
        </section>
    );
}
