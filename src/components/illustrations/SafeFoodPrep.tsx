import safeFoodPrep from '../../assets/illustrations/safe-food-prep.jpg'
import { IllustrationImage } from './IllustrationImage'

export function SafeFoodPrep() {
  return (
    <figure className="diagram-card food-prep-card">
      <IllustrationImage
        src={safeFoodPrep}
        alt="A cutting board showing unsafe whole grapes and a whole cherry tomato on the left, and safe lengthwise-quartered grapes, lengthwise-quartered cherry tomatoes, and soft carrot strips on the right."
      />
      <figcaption className="figure-caption">
        <p className="food-legend">
          <span className="food-bad">Unsafe: whole grapes and cherry tomatoes.</span>
          <span className="food-good">
            Safe: quarter grapes and cherry tomatoes lengthwise, and serve soft carrot strips.
          </span>
        </p>
      </figcaption>
    </figure>
  )
}
