const interactionColors = ['blue', 'green', 'red', 'lilac']

export function pickInteractionColor(previous) {
  const available = interactionColors.filter((color) => color !== previous)
  return available[Math.floor(Math.random() * available.length)]
}
