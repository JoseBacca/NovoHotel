import React from 'react'
import Header from './components/Header'
import Hero from './section/Hero';
import RoomCard from './components/RoomCard';

export default function App() {
  return (
    
       <><h1>Novo Hotel Boutique</h1>
       <p>Pronto, la mejor pagina de la ciudad</p>
     <Header/>
     <Hero/>
     <RoomCard></RoomCard>
       </>
  );
}
