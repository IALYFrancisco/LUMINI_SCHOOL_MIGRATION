
/* eslint-disable react/no-unescaped-entities */

import { ArticlesSlider } from "./articles-slider";
import Link from "next/link";

export function Articles({ articles = [] }) {

    return (
        <section className="blog-container">

            <section>

                <div className="left">

                    <div className="cards-container">

                        <ArticlesSlider
                            articles={articles}
                        />

                    </div>

                </div>


                <div className="right">

                    <h2>Explorez le monde de l’informatique à travers nos articles</h2>

                    <p>
                        De l’informatique ⌨️ au développement web 💡, nos articles explorent la programmation, les nouvelles technologies 🚀 et les bonnes pratiques pour enrichir vos connaissances.
                    </p>

                    <Link href="/articles">
                        <button>Voir touts les articles</button>
                    </Link>

                </div>

            </section>

        </section>
    );

}
