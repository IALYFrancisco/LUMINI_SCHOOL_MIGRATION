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
                        <p>Apprendre · Pratiquer · Progresser</p>
                        <h1>Développez vos compétences en informatique et maîtrisez les technologies du web.</h1>
                        <p>Apprenez la programmation 💻, le développement web et les outils numériques grâce aux formations proposées par LUMINI School.</p>
                        <div className="actions">
                            <Link href="/formations">
                                <button>Découvrir nos formations  <Image width={24} height={24} priority src='/images/right-arrow.png' alt="flèche pointant  à droite"/></button>
                            </Link>
                            <Link href="#contact">
                                <button>Contacter LUMINI School</button>
                            </Link>
                        </div>
                    </div>
                    <div className="right">
                        <div className="img-container">
                            <p><span></span>Développement web</p>
                            <p><span></span>Programmation</p>
                            <p><span></span>Formation informatique</p>
                            <Image src="/images/laptop3.png" className="femme" width={429} height={581} priority alt="jeune femme tenant un laptop"/>
                        </div>
                    </div>
                </div>
            </header>
        </>
    )
}