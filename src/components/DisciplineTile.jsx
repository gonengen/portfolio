import './DisciplineTile.css'

export default function DisciplineTile({ children, className = '' }) {
  return (
    <li className={`discipline-tile ${className}`.trim()}>
      <svg aria-hidden="true" width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M24 5v38M7.55 14.5l32.9 19m0-19-32.9 19" />
      </svg>
      {children}
    </li>
  )
}
