/* eslint-disable react/no-unescaped-entities */
import Link from "next/link"
import Image from "next/image"

export function Avis(){
    return(
        <section className="avis">
            <h2>Ils partagent leur expérience avec LUMINI School 😊 :</h2>
            <p>Découvrez les témoignages de nos apprenants, formateurs et partenaires sur nos formations en informatique et notre approche pédagogique. Vos retours nous encouragent à progresser et à améliorer continuellement notre accompagnement 🌺.</p>
            <section className="comments-container">
                <div className="card">
                    <div className="info-user">
                        <div className="img-container">
                            <Image src="/images/ialy-francisco-raymond.jpg" alt="Profile de IALY Francisco Raymond" width={100} height={100} priority />
                        </div>
                        <div className="user-name">
                            <h4>IALY Francisco</h4>
                            <h5>Développeur</h5>
                        </div>
                    </div>
                    <div className="message">
                        <p>« LUMINI School propose un service particulièrement utile. Beaucoup d'étudiants et de jeunes passionnés d'informatique manquent encore d'un cadre pédagogique adapté pour développer leurs compétences. »</p>
                    </div>
                </div>
                <div className="card">
                    <div className="info-user">
                        <div className="img-container">
                            <Image src="/images/michella.jpg" alt="Profile de Muriella" width={100} height={100} priority />
                        </div>
                        <div className="user-name">
                            <h4>Marie Michëlla</h4>
                            <h5>Apprentie en info.</h5>
                        </div>
                    </div>
                    <div className="message">
                        <p>« J'adore la méthode utilisée pour former les apprenants. Les formateurs sont sympathiques, l'ambiance est agréable et les échanges se passent très bien. On se sent vraiment bien accompagné tout au long de la formation. Vive LUMINI School ! ✊ »</p>
                    </div>
                </div>
                <div className="card">
                    <div className="info-user">
                        <div className="img-container">
                            <Image src="/images/sedera.jpg" alt="Profile de Sederaniaina" width={100} height={100} priority />
                        </div>
                        <div className="user-name">
                            <h4>Sederaniaina R.</h4>
                            <h5>A. en appel sortant</h5>
                        </div>
                    </div>
                    <div className="message">
                        <p>« Il est important que les jeunes, les adultes et les enfants puissent se familiariser davantage avec le monde de l'informatique. Cela leur permet d'acquérir les connaissances et les moyens nécessaires pour concrétiser leurs idées. »</p>
                    </div>
                </div>
                <div className="card">
                    <div className="info-user">
                        <div className="img-container">
                            <Image src="/images/tandra.jpg" alt="Profile de Tandra" width={100} height={100} priority />
                        </div>
                        <div className="user-name">
                            <h4>Tandra Mario J.</h4>
                            <h5>DRH d'une société</h5>
                        </div>
                    </div>
                    <div className="message">
                        <p>« Avec un projet aussi ambitieux et bien pensé, on peut espérer voir émerger davantage de professionnels qualifiés. Chaque poste pourra être occupé par des personnes compétentes, déterminées et prêtes à partager leurs connaissances. »</p>
                    </div>
                </div>
                <div className="card">
                    <div className="info-user">
                        <div className="img-container">
                            <Image src="/images/muriella.jpg" alt="Profile de Francisca Zoë" width={100} height={100} priority />

                        </div>
                        <div className="user-name">
                            <h4>Franciska Zoé</h4>
                            <h5>Etudiante en info.</h5>
                        </div>
                    </div>
                    <div className="message">
                        <p>« Je ne pensais pas que se former en informatique pouvait être aussi accessible. Grâce à LUMINI School, j'ai pu progresser et mieux comprendre l'importance de l'informatique. Un grand merci à toute l'équipe ! 👌 »</p>
                    </div>
                </div>
                <div className="card">
                    <div className="info-user">
                        <div className="img-container">
                            <Image src="/images/juliot.jpg" alt="Profile de Juliot" width={100} height={100} priority />
                        </div>
                        <div className="user-name">
                            <h4>R. Juliot</h4>
                            <h5>Formateur</h5>
                        </div>
                    </div>
                    <div className="message">
                        <p>« Enfin un cadre de formation sérieux et fiable pour les apprenants ! LUMINI School redonne espoir aux jeunes en leur proposant des formations avec des objectifs clairs, pour mieux les préparer aux défis du monde professionnel. On compte sur vous ! »</p>
                    </div>
                </div>
            </section>
            <div className="actions">
                <Link href="/formations">
                    <button>Voir toutes les formations</button>
                </Link>
                <a href="#contact">
                    <button>Contacter LUMINI School</button>
                </a>
            </div>
        </section>
    )
}