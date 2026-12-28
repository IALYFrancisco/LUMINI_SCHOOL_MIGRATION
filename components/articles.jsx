/* eslint-disable react/no-unescaped-entities */
import { ArticlesSlider } from "./articles-slider";
import Link from "next/link";
import { useState, useEffect } from "react";
import axios from "axios";

export function Articles() {
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get(
            `${process.env.NEXT_PUBLIC_API_BASE_URL}/article/get`,
            { withCredentials: true }
        )
        .then((response) => {
            setArticles(
                response.data.filter((article) => article.published === true)
            );
        })
        .catch((error) => {
            console.error("Erreur chargement articles :", error);
        })
        .finally(() => {
            setLoading(false);
        });
    }, []);

    return (
        <section className="blog-container">
            <section>
                <div className="left">
                    <div className="cards-container">
                        <ArticlesSlider
                            articles={articles}
                            loading={loading}
                        />
                    </div>
                </div>

                <div className="right">
                    <h2>Mettez-vous à nos places juste un instant</h2>

                    <p>
                        On partage aussi au monde entier notre point de vue vis à vis d'un sujet. On parle à travers nos articles des événements passés 🌿, nos perceptions du présent 🍃 et nos visions du futur 🍂.
                    </p>

                    <Link href="/articles">
                        <button>Voir touts les articles</button>
                    </Link>
                </div>
            </section>
        </section>
    );
}