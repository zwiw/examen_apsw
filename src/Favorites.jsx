import React from 'react'
import { Link } from 'react-router-dom'
import { services } from './services'
import ServiceCard from './ServiceCard'
import FavoriteButton from './FavoriteButton'

export default function Favorites({ favorites, onToggle }) {
  const saved = services.filter(item => favorites.includes(item.id))

  return <>
    <h1>Servicii favorite</h1>
    {!saved.length && <>
      <p>Nu ai niciun serviciu favorit.</p>
      <Link to="/">Vezi catalogul</Link>
    </>}
    <div className="grid">
      {saved.map(item => <ServiceCard key={item.id} service={item}>
        <FavoriteButton isFavorite onToggle={() => onToggle(item.id)} />
      </ServiceCard>)}
    </div>
  </>
}