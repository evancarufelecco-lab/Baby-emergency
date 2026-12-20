import infantBackBlows from '../../assets/illustrations/infant-back-blows.jpg'
import infantBackBlowsLoop from '../../assets/illustrations/infant-back-blows-loop.webp'
import { AnimatedIllustration } from './AnimatedIllustration'

export function InfantBackBlows() {
  return (
    <AnimatedIllustration
      animatedSrc={infantBackBlowsLoop}
      staticSrc={infantBackBlows}
      alt="A seated adult holds an infant face-down along the forearm in front of the torso, with the head lower than the chest, supporting the jaw while giving back blows between the shoulder blades."
      label="infant back blows demonstration"
    />
  )
}
