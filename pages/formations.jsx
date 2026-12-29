/* eslint-disable react/no-unescaped-entities */
import { Nav } from '@/components/nav'
import { useEffect, useState } from "react"
import axios from "axios"
import Link from "next/link"
import Loading from '@/components/loading'
import Head from 'next/head'
import Image from 'next/image'
import { Footer } from "@/components/footer";

export default function FormationsPage(){

    var [ formations, setFormations ] = useState([])
    var [ loading, setLoading ] = useState(true)
    var [ prompt, setPrompt ] = useState("")

    useEffect(()=>{
        axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/formation/get`, { withCredentials: true })
            .then((response)=>{
                setFormations(response.data.filter( f => f.published === true ))
            })
            .catch(()=>setFormations([]))
            .finally(()=>setLoading(false))
    }, [])

    useEffect(()=>{
        let timer = setTimeout(()=>{
            axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/formation/get?title=${prompt}`, { withCredentials: true })
            .then((response)=>{
                setFormations(response.data.filter( f => f.published === true ))
            })
            .catch(()=>setFormations([]))
        }, 400)
        return ()=>clearTimeout(timer)
    },[prompt])

    if(loading) return <Loading/>
    if(formations) return(
        <>
            <Head>
                <title>Toutes nos formations en informatique | LUMINI School</title>
                <link rel="canonical" href="https://luminischool.onrender.com/formations" />
                <meta name="description" content="Retrouvez toutes les formations disponibles sur LUMINI School et explorez les différents parcours pour développer vos compétences en informatique et en programmation."/>

                <meta property="og:title" content="Toutes nos formations en informatique | LUMINI School" />
                <meta property="og:description" content="Retrouvez toutes les formations disponibles sur LUMINI School et explorez les différents parcours pour développer vos compétences en informatique et en programmation."/>
                <meta property="og:url" content="https://luminischool.onrender.com/formations" />
           
                <meta name="twitter:title" content="Toutes nos formations en informatique | LUMINI School" />
                <meta name="twitter:description" content="Retrouvez toutes les formations disponibles sur LUMINI School et explorez les différents parcours pour développer vos compétences en informatique et en programmation." />
            </Head>
            <Nav></Nav>
            <section className="formations-page">
                <div className="head">
                    <h1>Des formations pour développer vos compétences en informatique :</h1>
                    <p>Découvrez notre catalogue de formations couvrant différents domaines de l'informatique. Chaque programme est conçu par LUMINI School pour vous permettre d'acquérir des connaissances et de développer des compétences pratiques dans votre parcours d'apprentissage ✨.</p>
                    <div className="actions">
                        <input type="text" name="formation" id="" value={prompt} onChange={(e)=>setPrompt(e.target.value)} placeholder="Recherchez des formations"/>
                    </div>
                </div>
                <div className="body">
                    { formations && <>
                        { formations.map( formation => (
                            <div className="card-container" key={formation._id}>
                                <div className="card">
                                    <div className="formation-image">
                                        <Image src={ (formation.image.startsWith('https') || formation.image.startsWith('http')) ? formation.image : `${process.env.NEXT_PUBLIC_API_BASE_URL}/${formation.image}` } alt={formation.title} width={500} height={500} unoptimized={ process.env.NEXT_PUBLIC_NODE_ENV === "development" } priority />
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
                        ))}
                    </> }
                </div>
            </section>
            <Footer/>
        </>
    )
}