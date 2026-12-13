/* eslint-disable react/no-unescaped-entities */
import { Nav } from "./nav";
import Link from "next/link";
import Image from "next/image";

export function Header(){
    return(
        <>
            <Nav></Nav>
            <header>
                <div>
                    <div className="left">
                        <h1>Développez vos compétences en informatique et maîtrisez les technologies du web.</h1>
                        <p>Apprenez la programmation 💻, le développement web et les outils numériques grâce aux formations proposées par LUMINI School.</p>
                        <div className="actions">
                            <a href="#demo-formations">
                                <button>En savoir plus <Image width={32} height={32} priority src='/images/arrow.png' alt="flèche pointant  à droite"/></button>
                            </a>
                            <Link href="/formations">
                                <button>Voir toutes les formations</button>
                            </Link>
                        </div>
                    </div>
                    <div className="right">
                        <div className="img-container">
                            <Image src="/images/laptop3.png" className="femme" width={429} height={581} priority alt="jeune femme tenant un laptop"/>
                        </div>
                    </div>
                </div>
            </header>
        </>
    )
}