import { useRef } from 'react'
import Asterisk from './Asterisk'
import './DisciplineTile.css'

export default function DisciplineTile({ children, className = '', asteriskVariant }) {
  const tile = useRef(null)

  return (
    <li ref={tile} className={`discipline-tile ${className}`.trim()}>
      <Asterisk variant={asteriskVariant} hoverTarget={tile} />
      {children}
    </li>
  )
}
