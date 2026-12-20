
/* eslint-disable react/no-unescaped-entities */
import { useState, useEffect } from "react";
import { FormationsSlider } from "./formations-slider";
import axios from "axios";
import Link from "next/link";
import "swiper/css";
import Image from "next/image";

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
                        Explorez nos différents programmes de formation, leurs contenus pédagogiques et les compétences abordées dans chaque parcours. Consultez les formations actuellement disponibles et trouvez celle qui correspond à vos objectifs 🎯.
                    </p>
                </div>

                <div className="cards-container">
                    <FormationsSlider
                        formations={formations}
                        loading={loading}
                    />
                </div>

                <Link href="/formations">
                    <button>Découvrir nos formations  <Image width={24} height={24} priority src='/images/right-arrow.png' alt="flèche pointant  à droite"/></button>
                </Link>
            </section>
        </section>
    );
}
