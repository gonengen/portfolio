const dots = [
  [8, 56], [16, 48], [24, 40], [32, 32], [40, 24], [48, 16], [56, 8],
  [23, 8], [34, 8], [45, 8],
  [56, 19], [56, 30], [56, 41],
]

export default function DottedArrow({ className }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="currentColor" aria-hidden="true" focusable="false">
      {dots.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="3" />)}
    </svg>
  )
}
