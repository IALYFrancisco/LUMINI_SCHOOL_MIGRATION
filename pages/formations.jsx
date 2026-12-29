/* eslint-disable react/no-unescaped-entities */

import { Nav } from '@/components/nav'
import { useEffect, useState } from "react"
import axios from "axios"
import Link from "next/link"
import Loading from '@/components/loading'
import Head from 'next/head'
import Image from 'next/image'
import { Footer } from "@/components/footer"


export async function getStaticProps() {

    try {

        const response = await axios.get(
            `${process.env.NEXT_PUBLIC_API_BASE_URL}/formation/get`
        )

        const formations = response.data.filter(
            formation => formation.published === true
        )

        return {
            props: {
                formations
            }
        }

    } catch (error) {

        console.error(
            "Erreur lors de la récupération des formations :",
            error.message
        )

        throw error

    }

}


export default function FormationsPage({ formations: initialFormations }) {

    const [ formations, setFormations ] = useState(initialFormations)
    const [ loading, setLoading ] = useState(false)
    const [ prompt, setPrompt ] = useState("")


    useEffect(() => {

        if (!prompt.trim()) {
            setFormations(initialFormations)
            return
        }

        const timer = setTimeout(() => {

            setLoading(true)

            axios.get(
                `${process.env.NEXT_PUBLIC_API_BASE_URL}/formation/get`,
                {
                    params: {
                        title: prompt
                    }
                }
            )
            .then((response) => {

                setFormations(
                    response.data.filter(
                        formation => formation.published === true
                    )
                )

            })
            .catch(() => {

                setFormations([])

            })
            .finally(() => {

                setLoading(false)

            })

        }, 400)

        return () => clearTimeout(timer)

    }, [prompt, initialFormations])


    return (
        <>

            <Head>

                <title>Toutes nos formations en informatique | LUMINI School</title>

                <link
                    rel="canonical"
                    href="https://luminischool.onrender.com/formations"
                />

                <meta
                    name="description"
                    content="Retrouvez toutes les formations disponibles sur LUMINI School et explorez les différents parcours pour développer vos compétences en informatique et en programmation."
                />

                <meta
                    property="og:title"
                    content="Toutes nos formations en informatique | LUMINI School"
                />

                <meta
                    property="og:description"
                    content="Retrouvez toutes les formations disponibles sur LUMINI School et explorez les différents parcours pour développer vos compétences en informatique et en programmation."
                />

                <meta
                    property="og:url"
                    content="https://luminischool.onrender.com/formations"
                />

                <meta
                    name="twitter:title"
                    content="Toutes nos formations en informatique | LUMINI School"
                />

                <meta
                    name="twitter:description"
                    content="Retrouvez toutes les formations disponibles sur LUMINI School et explorez les différents parcours pour développer vos compétences en informatique et en programmation."
                />

            </Head>


            <Nav />


            <section className="formations-page">

                <div className="head">

                    <h1>Des formations pour développer vos compétences en informatique :</h1>

                    <p>
                        Découvrez notre catalogue de formations couvrant différents domaines de l'informatique.
                        Chaque programme est conçu par LUMINI School pour vous permettre d'acquérir des connaissances
                        et de développer des compétences pratiques dans votre parcours d'apprentissage ✨.
                    </p>

                    <div className="actions">

                        <input
                            type="text"
                            name="formation"
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            placeholder="Recherchez des formations"
                        />

                    </div>

                </div>


                <div className="body">

                    {loading ? (

                        <Loading />

                    ) : formations.length > 0 ? (

                        formations.map(formation => (

                            <div className="card-container" key={formation._id}>

                                <div className="card">

                                    <div className="formation-image">

                                        <Image
                                            src={
                                                (formation.image.startsWith('https') || formation.image.startsWith('http'))
                                                    ? formation.image
                                                    : `${process.env.NEXT_PUBLIC_API_BASE_URL}/${formation.image}`
                                            }
                                            alt={formation.title}
                                            width={500}
                                            height={500}
                                            unoptimized={
                                                process.env.NEXT_PUBLIC_NODE_ENV === "development"
                                            }
                                        />

                                    </div>


                                    <div className="formation-infos">

                                        <h4>{formation.title}</h4>

                                        <p>{formation.description}</p>

                                        <Link href={`/registrations/formation/${formation._id}`}>
                                            <button>Voir le programme</button>
                                        </Link>

                                    </div>

                                </div>

                            </div>

                        ))

                    ) : (

                        <p>Aucune formation disponible.</p>

                    )}

                </div>

            </section>


            <Footer />

        </>
    )

}