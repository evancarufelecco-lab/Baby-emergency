import toddlerChoking from '../../assets/illustrations/toddler-choking.jpg'
import toddlerChokingLoop from '../../assets/illustrations/toddler-choking-loop.webp'
import { AnimatedIllustration } from './AnimatedIllustration'

export function ToddlerAbdominalThrusts() {
  return (
    <AnimatedIllustration
      animatedSrc={toddlerChokingLoop}
      staticSrc={toddlerChoking}
      alt="A caregiver kneels behind a standing toddler and places both hands on the abdomen to give abdominal thrusts."
      label="toddler abdominal thrusts demonstration"
    />
  )
}
