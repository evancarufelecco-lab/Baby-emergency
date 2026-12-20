import infantChestThrusts from '../../assets/illustrations/infant-chest-thrusts.jpg'
import infantChestThrustsLoop from '../../assets/illustrations/infant-chest-thrusts-loop.webp'
import { AnimatedIllustration } from './AnimatedIllustration'

export function InfantChestThrusts() {
  return (
    <AnimatedIllustration
      animatedSrc={infantChestThrustsLoop}
      staticSrc={infantChestThrusts}
      alt="A seated adult holds an infant face-up along the forearm and places two fingers on the center of the chest to give chest thrusts."
      label="infant chest thrusts demonstration"
    />
  )
}
