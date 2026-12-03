import React from 'react'
import { Helmet } from 'react-helmet-async';

import DerniereCollection from '../composant/DerniereCollection';
import MeilleurVente from '../composant/MeilleurVente';
import Hero from '../composant/Hero';
import Categorybar from '../composant/Categorybar';
import AboutSection from '../composant/AboutSection';
import PacksSection from '../composant/PacksSection';
export default function Home() {
  return (
    <div>
      <Helmet>
        <title>Aridona Bijoux | Boutique de Bijoux en Acier Inoxydable — Togo &amp; International</title>
        <meta name="description" content="Basée à Lomé (Togo), Aridona Bijoux propose bagues, colliers, bracelets et packs cadeaux en acier inoxydable 316L waterproof. Livraison rapide au Togo et expédition partout dans le monde." />
        <link rel="canonical" href="https://aridona.store/" />
        <meta property="og:title" content="Aridona Bijoux | Boutique de Bijoux en Acier Inoxydable — Togo &amp; International" />
        <meta property="og:description" content="Basée à Lomé (Togo), Aridona Bijoux sélectionne des bagues, colliers, bracelets et coffrets en acier inoxydable 316L waterproof et sans nickel. Livraison rapide au Togo et expédition partout dans le monde." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://aridona.store/" />
      </Helmet>

      <Hero/>
      <Categorybar/>
      <PacksSection />
      <DerniereCollection/>
      <MeilleurVente />
      <AboutSection/>


     </div>
    )
 }
