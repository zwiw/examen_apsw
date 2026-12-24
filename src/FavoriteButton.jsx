import React from 'react'

export default function FavoriteButton({ isFavorite, onToggle }) {
  return <button onClick={onToggle}>
    {isFavorite ? 'Elimină din favorite' : 'Adaugă la favorite'}
  </button>
}