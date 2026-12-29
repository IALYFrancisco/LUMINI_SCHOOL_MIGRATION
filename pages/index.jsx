
// This is the homepage of the application

import { Header } from "@/components/header";
import { Formations } from "@/components/formations";
import { Articles } from "@/components/articles";
import { Avis } from "@/components/avis";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";

import Head from "next/head";
import axios from "axios";
import DOMPurify from "isomorphic-dompurify";

import "swiper/css";


export async function getStaticProps() {

    try {

        const [formationsResponse, articlesResponse] = await Promise.all([

            axios.get(
                `${process.env.NEXT_PUBLIC_API_BASE_URL}/formation/get`
            ),

            axios.get(
                `${process.env.NEXT_PUBLIC_API_BASE_URL}/article/get`
            )

        ]);


        const formations = formationsResponse.data.filter(
            formation => formation.published === true
        );


        const articles = articlesResponse.data

            .filter(article => article.published === true)

            .map(article => ({

                ...article,

                contentsPreview: DOMPurify.sanitize(
                    article.contents || "",
                    {
                        ALLOWED_TAGS: [],
                        ALLOWED_ATTR: []
                    }
                )

            }));


        return {

            props: {
                formations,
                articles
            }

        };


    } catch (error) {

        console.error(
            "Erreur lors de la récupération des données de la page d'accueil :",
            error.message
        );

        throw error;

    }

}


export default function Home({ formations, articles }) {

    return (
        <>

            <Head>

                <title>Formation informatique et développement web | LUMINI School</title>

                <link
                    rel="canonical"
                    href="https://luminischool.onrender.com"
                />

                <meta
                    name="description"
                    content="Découvrez les formations en informatique et développement web de LUMINI School. Apprenez la programmation, maîtrisez les outils du web et développez vos compétences numériques."
                />


                <meta
                    property="og:title"
                    content="Formation informatique et développement web | LUMINI School"
                />

                <meta
                    property="og:url"
                    content="https://luminischool.onrender.com"
                />

                <meta
                    property="og:description"
                    content="Découvrez les formations en informatique et développement web de LUMINI School. Apprenez la programmation, maîtrisez les outils du web et développez vos compétences numériques."
                />


                <meta
                    name="twitter:title"
                    content="Formation informatique et développement web | LUMINI School"
                />

                <meta
                    name="twitter:description"
                    content="Découvrez les formations en informatique et développement web de LUMINI School. Apprenez la programmation, maîtrisez les outils du web et développez vos compétences numériques."
                />

            </Head>


            <Header />

            <Formations formations={formations} />

            <Articles articles={articles} />

            <Avis />

            <Contact />

            <Footer />

        </>
    );

}
