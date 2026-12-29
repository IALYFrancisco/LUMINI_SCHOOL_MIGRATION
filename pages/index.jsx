// This is the homepage of the application

import { Header } from "@/components/header";
import { Formations } from "@/components/formations";
import { Articles } from "@/components/articles";
import { Avis } from "@/components/avis";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";

import Head from "next/head";
import axios from "axios";

import "swiper/css";


export async function getStaticProps() {

    try {

        const response = await axios.get(
            `${process.env.NEXT_PUBLIC_API_BASE_URL}/formation/get`
        );

        const formations = response.data.filter(
            formation => formation.published === true
        );

        return {
            props: {
                formations
            }
        };

    } catch (error) {

        console.error(
            "Erreur lors de la récupération des formations :",
            error.message
        );

        throw error;

    }

}


export default function Home({ formations }) {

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

            <Articles />

            <Avis />

            <Contact />

            <Footer />

        </>
    );

}