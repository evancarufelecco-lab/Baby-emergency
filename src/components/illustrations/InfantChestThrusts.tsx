import infantChestThrusts from '../../assets/illustrations/infant-chest-thrusts.jpg'
import infantChestThrustsLoop from '../../assets/illustrations/infant-chest-thrusts-loop.webp'
import { AnimatedIllustration } from './AnimatedIllustration'

export function InfantChestThrusts() {
  return (
    <AnimatedIllustration
      animatedSrc={infantChestThrustsLoop}
      staticSrc={infantChestThrusts}
      alt="A seated adult supports an infant face-up on the thigh with the head lower than the chest, cupping the back of the head and neck, and places two fingers on the center of the chest to give chest thrusts."
      label="infant chest thrusts demonstration"
    />
  )
}
