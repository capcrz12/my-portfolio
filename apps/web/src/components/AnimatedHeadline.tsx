/**
 * Titular que se "moldea" letra a letra. Al cambiar de idioma cambia la `key`,
 * así que las letras se deshacen y se rehacen con el nuevo texto.
 */
export function AnimatedHeadline({
  text,
  className,
  delay = 0,
}: {
  text: string
  className?: string
  delay?: number
}) {
  const words = text.split(' ')
  let index = 0
  return (
    <span key={text} className={className}>
      <span className="sr-only">{text}</span>
      {words.map((word, w) => (
        <span key={w} className="inline-block whitespace-nowrap" aria-hidden="true">
          {Array.from(word).map((ch) => {
            const i = index++
            return (
              <span key={i} className="clay-letter" style={{ animationDelay: `${delay + i * 28}ms` }}>
                {ch}
              </span>
            )
          })}
          {w < words.length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
    </span>
  )
}
