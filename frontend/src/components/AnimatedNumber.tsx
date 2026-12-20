import { useState } from 'react'
import { rollingDigits } from '../lib/rollingDigits'

type Frame = { value: number; text: string; previous: string; direction: 'up' | 'down'; id: number }

/** Roll only the changed digits. The accessible text always reports the latest quote. */
export function AnimatedNumber({ value, format }: { value: number; format: (n: number) => string }) {
  const text = format(value)
  const [last, setLast] = useState<Frame>(() => ({ value, text, previous: text, direction: 'up', id: 0 }))
  let frame = last
  if (text !== last.text) {
    frame = { value, text, previous: last.text, direction: value > last.value ? 'up' : 'down', id: last.id + 1 }
    setLast(frame)
  }

  return (
    <span className="rolling-number">
      <span className="rolling-number-reader">{text}</span>
      <span aria-hidden="true">
        {rollingDigits(text, frame.previous).map(({ char, outgoing }, i) => outgoing === undefined
          ? <span key={i}>{char}</span>
          : (
            <span className="rolling-digit" key={`${i}-${frame.id}`} data-direction={frame.direction}>
              <span className="rolling-digit-new">{char}</span>
              <span className="rolling-digit-old">{outgoing}</span>
            </span>
          ))}
      </span>
    </span>
  )
}
