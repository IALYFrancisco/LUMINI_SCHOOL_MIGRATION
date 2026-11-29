/* eslint-disable react/no-unescaped-entities */
import { ArticlesSlider } from "./articles-slider"
import Link from "next/link"
import { useState } from "react";

export function Articles(){

    const [ articles, setArticles ] = useState([])
    const [ loading, setLoading ] = useState(true)

    return(
        <section className="blog-container">
            <section>
                <div className="left">
                    <div className="cards-container">
                        { !loading && <ArticlesSlider/> }
                    </div>
                </div>
                <div className="right">
                    <h2>Mettez-vous à nos places juste un instant</h2>
                    <p>On partage aussi au monde entier notre point de vue vis à vis d'un sujet. On parle à travers nos articles des événements passés 🌿, nos perceptions du présent 🍃 et nos visions du futur 🍂.</p>
                    <Link href="/articles">
                        <button>Voir touts les articles</button>
                    </Link>
                </div>
            </section>
        </section>
    )
}