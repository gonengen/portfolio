import Asterisk from './Asterisk'
import './DisciplineTile.css'

export default function DisciplineTile({ children, className = '', asteriskVariant }) {
  return (
    <li className={`discipline-tile ${className}`.trim()}>
      <Asterisk variant={asteriskVariant} />
      {children}
    </li>
  )
}
