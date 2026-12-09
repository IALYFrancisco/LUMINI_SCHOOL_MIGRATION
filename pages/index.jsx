// This is the homepage of the application

import { Header } from "@/components/header";
import { Formations } from "@/components/formations";
import { Articles } from "@/components/articles";
import { Avis } from "@/components/avis";
import Head from  'next/head'
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import 'swiper/css';

export default function Home() {
  return (
    <>
      <Head>
        <title>Accueil | LUMINI School - Plateforme de formation en informatique</title>
        <link rel="canonical" href="https://luminischool.onrender.com" />
        <meta name="description" content="Apprenez l’informatique facilement avec LUMINI School. Formations pratiques, encadrement par des experts et parcours adaptés pour progresser et réussir dans le numérique."/>

        <meta property="og:title" content="Accueil | LUMINI School - Plateforme de formation en informatique" />
        <meta property="og:url" content="https://luminischool.onrender.com" />
        <meta property="og:description" content="Apprenez l’informatique facilement avec LUMINI School. Formations pratiques, encadrement par des experts et parcours adaptés pour progresser et réussir dans le numérique."/>

        <meta name="twitter:title" content="Accueil | LUMINI School - Plateforme de formation en informatique" />
        <meta name="twitter:description" content="Apprenez l’informatique facilement avec LUMINI School. Formations pratiques, encadrement par des experts et parcours adaptés pour progresser et réussir dans le numérique." />
      </Head>
      <Header />
      <Formations />
      <Articles/>
      <Avis/>
      <Contact/>
      <Footer/>
    </>
  );
}