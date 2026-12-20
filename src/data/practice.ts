import type { AgeGroup, PracticeItem } from '../types'

export const infantChokingPractice: PracticeItem[] = [
  {
    id: 'infant-recognize',
    title: 'Recognize severe choking and say it out loud',
    watchFor:
      'Partner names the signs before acting: silent choking, a weak cough, or an infant who cannot cry or breathe. Mild choking with a strong cough is watched, not treated with blows yet.',
  },
  {
    id: 'infant-help',
    title: 'Shout for help and call 911 on speaker',
    watchFor:
      'Care starts immediately. The practicing partner does not leave the infant to search for a phone first.',
  },
  {
    id: 'infant-hold',
    title: 'Hold the infant face-down, head lower than the chest',
    watchFor:
      'The infant rests along the forearm, the jaw is supported, and the neck is not squeezed. The head stays lower than the chest.',
  },
  {
    id: 'infant-back-blows',
    title: 'Give 5 firm back blows between the shoulder blades',
    watchFor:
      'Five distinct blows with the heel of the hand. The head stays supported and lower than the chest the whole time.',
  },
  {
    id: 'infant-chest-thrusts',
    title: 'Turn face-up and give 5 chest thrusts',
    watchFor:
      'Two fingers sit on the breastbone just below the nipple line. Each thrust is about 1½ inches (4 cm), with the chest allowed to recoil. No abdominal thrusts.',
  },
  {
    id: 'infant-repeat',
    title: 'Repeat 5 back blows and 5 chest thrusts',
    watchFor:
      'The cycle continues until the object comes out and the infant can breathe, cry, or cough, or until the infant becomes unresponsive.',
  },
  {
    id: 'infant-mouth',
    title: 'Look in the mouth and remove an object only if you can see it',
    watchFor:
      'No blind finger sweep. The practicing partner looks first and lifts out only a visible object.',
  },
  {
    id: 'infant-cpr',
    title: 'If the infant becomes unresponsive, start CPR',
    watchFor:
      'Call 911 if not already done. Start 30 chest compressions. Look in the mouth before breaths and remove an object only if it is visible.',
  },
]

export const toddlerChokingPractice: PracticeItem[] = [
  {
    id: 'toddler-recognize',
    title: 'Recognize severe choking and say it out loud',
    watchFor:
      'Partner names the signs: the child cannot cough, speak, cry, or breathe, may clutch the throat, or is turning blue. A strong cough is encouraged, not treated with thrusts yet.',
  },
  {
    id: 'toddler-help',
    title: 'Shout for help and call 911 on speaker',
    watchFor:
      'Care starts immediately. The practicing partner does not leave the child to search for a phone first.',
  },
  {
    id: 'toddler-position',
    title: 'Stand or kneel behind the child and help them lean forward',
    watchFor:
      'The chest is supported with one arm. The head is lower than the chest if possible.',
  },
  {
    id: 'toddler-back-blows',
    title: 'Give 5 firm back blows between the shoulder blades',
    watchFor:
      'Five distinct blows with the heel of the hand while the child stays leaning forward.',
  },
  {
    id: 'toddler-abdominal',
    title: 'Give 5 abdominal thrusts',
    watchFor:
      'A fist is placed just above the navel, covered by the other hand, then 5 quick inward and upward thrusts. Chest thrusts are used if the abdomen cannot be reached.',
  },
  {
    id: 'toddler-repeat',
    title: 'Alternate 5 back blows and 5 abdominal thrusts',
    watchFor:
      'The cycle continues until the object comes out and the child can breathe, cough, or speak, or until the child becomes unresponsive.',
  },
  {
    id: 'toddler-mouth',
    title: 'Look in the mouth and remove an object only if you can see it',
    watchFor:
      'No blind finger sweep. The practicing partner looks first and removes only a visible object.',
  },
  {
    id: 'toddler-cpr',
    title: 'If the child becomes unresponsive, start CPR',
    watchFor:
      'Lower the child to a firm surface and start CPR. Look in the mouth before breaths and remove an object only if it is visible.',
  },
]

export const practiceBySlug: Record<string, PracticeItem[]> = {
  'safe-sleep': [
    {
      id: 'sleep-surface',
      title: 'Choose a safety-approved crib, bassinet, or play yard',
      watchFor:
        'The sleep space is a firm, flat, non-inclined surface. Couches, armchairs, adult beds, and inclined sleepers are named as unsafe.',
    },
    {
      id: 'sleep-sheet',
      title: 'Check that the mattress is firm and the sheet fits tightly',
      watchFor:
        'No gaps, soft toppers, or loose fabric. The practicing partner can explain why a sagging or padded surface is unsafe.',
    },
    {
      id: 'sleep-back',
      title: 'Place baby on their back for sleep',
      watchFor:
        'Every sleep, including naps, starts on the back until 1 year. Side or stomach placement is corrected.',
    },
    {
      id: 'sleep-empty',
      title: 'Clear the sleep space',
      watchFor:
        'Pillows, quilts, bumper pads, stuffed toys, nests, and positioners are removed. Only a fitted sheet stays in the space.',
    },
    {
      id: 'sleep-sack',
      title: 'Dress baby in a wearable blanket or sleep sack',
      watchFor:
        'No loose blankets. The room stays comfortable, and hats are skipped indoors during sleep.',
    },
    {
      id: 'sleep-roomshare',
      title: 'Set up room-sharing without bed-sharing',
      watchFor:
        'Baby sleeps on a separate firm surface in the caregivers’ room, ideally for at least the first 6 months. The adult bed is not used as the sleep space.',
    },
    {
      id: 'sleep-move',
      title: 'Move baby from a swing, car seat, or stroller to a firm sleep surface',
      watchFor:
        'If baby dozes in a sitting device or on a person, the practicing partner transfers baby to a firm, flat crib or bassinet as soon as they can.',
    },
    {
      id: 'sleep-unresponsive',
      title: 'If baby is unresponsive, shout for help, call 911, and start CPR',
      watchFor:
        'The partner checks response and breathing, calls 911, and begins infant CPR if baby is not breathing or only gasping.',
    },
  ],
  'infant-cpr': [
    {
      id: 'cpr-response',
      title: 'Tap the bottom of the foot and shout',
      watchFor:
        'The practicing partner does not shake the baby. They tap the feet, shout, and look for a response.',
    },
    {
      id: 'cpr-breathe',
      title: 'Check for normal breathing for no more than 10 seconds',
      watchFor:
        'Look, listen, and feel. Gasping is treated as not breathing. The check does not last longer than 10 seconds.',
    },
    {
      id: 'cpr-911',
      title: 'Call 911 and get an AED',
      watchFor:
        'If alone, CPR starts and 911 is called on speaker as soon as possible. If a second person is there, they are sent to call and get an AED.',
    },
    {
      id: 'cpr-hands',
      title: 'Place baby on a firm surface and find the compression point',
      watchFor:
        'For a single rescuer, two fingers sit on the breastbone just below the nipple line. The surface is firm, not a bed or couch.',
    },
    {
      id: 'cpr-compress',
      title: 'Give chest compressions about 1½ inches deep at 100 to 120 per minute',
      watchFor:
        'Compressions are about 1½ inches (4 cm). The chest fully recoils between compressions. The rate stays near 100 to 120 per minute.',
    },
    {
      id: 'cpr-breaths',
      title: 'Open the airway and give 2 breaths',
      watchFor:
        'A gentle head tilt–chin lift brings the head to a neutral sniffing position. The mouth covers baby’s nose and mouth. Each breath lasts about 1 second and the chest rises.',
    },
    {
      id: 'cpr-cycles',
      title: 'Continue cycles of 30 compressions and 2 breaths',
      watchFor:
        'A single rescuer keeps the 30:2 cycle going until baby breathes, cries, or moves, an AED is ready, or trained help takes over.',
    },
    {
      id: 'cpr-aed',
      title: 'Use an AED as soon as it arrives',
      watchFor:
        'The AED is turned on and the spoken prompts are followed. Pediatric pads are used if available. Pads do not touch each other.',
    },
  ],
  fever: [
    {
      id: 'fever-temp',
      title: 'Take a temperature and note baby’s age',
      watchFor:
        'The number, time, and other symptoms are written down. For babies under 3 months, a rectal temperature is named as the most reliable reading.',
    },
    {
      id: 'fever-young',
      title: 'Under 3 months: seek care immediately for 100.4°F (38°C) or higher',
      watchFor:
        'The practicing partner calls the pediatrician or seeks emergency care right away. They do not wait to see if the fever comes down on its own.',
    },
    {
      id: 'fever-no-meds',
      title: 'Do not give fever medicine under 3 months unless a clinician directs it',
      watchFor:
        'No self-dosing. The partner can say that clinician advice comes first for a young infant with fever.',
    },
    {
      id: 'fever-behavior',
      title: 'Watch behavior as closely as the thermometer',
      watchFor:
        'The partner checks drinking, waking, breathing, and whether baby can be comforted. A listless or struggling baby is treated as more concerning than the number alone.',
    },
    {
      id: 'fever-comfort',
      title: 'Keep baby comfortable with fluids and light clothing',
      watchFor:
        'Breast milk or formula is offered often. Clothing is light. No alcohol baths or ice.',
    },
    {
      id: 'fever-medicine',
      title: 'Use medicine only as directed, and never give aspirin',
      watchFor:
        'Acetaminophen or ibuprofen is used only if the pediatrician or label allows it for that age. Aspirin is refused.',
    },
    {
      id: 'fever-911',
      title: 'Call 911 for emergency warning signs',
      watchFor:
        'The partner names the red flags: trouble breathing, a seizure, unresponsiveness, blue or gray lips, or a rapidly spreading purple rash.',
    },
  ],
  'burns-falls': [
    {
      id: 'burn-cool',
      title: 'Cool a burn with cool running water for about 20 minutes',
      watchFor:
        'Water is cool, not ice-cold. Clothing or jewelry near the burn is removed unless it is stuck to the skin.',
    },
    {
      id: 'burn-avoid',
      title: 'Skip ice, butter, oils, toothpaste, and fluffy cotton',
      watchFor:
        'The practicing partner can name what not to put on a burn and why those home remedies can make the injury worse.',
    },
    {
      id: 'burn-cover',
      title: 'Cover the cooled burn loosely',
      watchFor:
        'A clean, non-stick cloth or plastic wrap is used. The covering is loose, not taped tightly to a blister.',
    },
    {
      id: 'burn-care',
      title: 'Know which burns need emergency care',
      watchFor:
        'The partner seeks emergency care for large, deep, electrical, or chemical burns, and for burns on the face, hands, feet, genitals, or joints.',
    },
    {
      id: 'fall-response',
      title: 'After a fall, check responsiveness and breathing',
      watchFor:
        'If baby is unresponsive or not breathing, 911 is called and CPR is started. Care is not delayed to finish the practice script.',
    },
    {
      id: 'fall-spine',
      title: 'Do not move baby if a neck or spine injury is suspected',
      watchFor:
        'Baby is kept still unless the scene is unsafe. The partner can say when moving would be necessary.',
    },
    {
      id: 'fall-redflags',
      title: 'Watch for head-injury red flags',
      watchFor:
        'Emergency care is named for loss of consciousness, seizure, repeated vomiting, unequal pupils, clear fluid from the nose or ears, or a baby who is hard to wake.',
    },
    {
      id: 'fall-observe',
      title: 'After a minor bump, observe closely',
      watchFor:
        'If baby cried, settled, and is acting normally, the partner plans close watching for 24 hours and knows to call the pediatrician with any concern. No aspirin after a head injury.',
    },
  ],
  poisoning: [
    {
      id: 'poison-911',
      title: 'If baby is unresponsive, not breathing, or seizing, call 911',
      watchFor:
        'Life-threatening signs are handled first. CPR starts if baby is not breathing. The partner does not wait on hold with Poison Control.',
    },
    {
      id: 'poison-control',
      title: 'If baby is stable, call Poison Control at 1-800-222-1222',
      watchFor:
        'The practicing partner can find and say the U.S. Poison Control number and knows it is available 24/7.',
    },
    {
      id: 'poison-details',
      title: 'Gather the product, amount, age, weight, and time',
      watchFor:
        'The partner collects what was swallowed or touched, how much, baby’s age and weight, and when it happened, if those details are known.',
    },
    {
      id: 'poison-vomit',
      title: 'Do not make baby vomit unless told to',
      watchFor:
        'No food, drink, salt water, or home remedies unless Poison Control or a clinician instructs it. Directions are followed exactly.',
    },
    {
      id: 'poison-rinse',
      title: 'For skin or eye exposure, rinse',
      watchFor:
        'Contaminated clothing is removed. Skin is rinsed with lukewarm water. Eyes are rinsed gently for 15 to 20 minutes.',
    },
    {
      id: 'poison-battery',
      title: 'Treat a swallowed button battery or magnets as an emergency',
      watchFor:
        'The partner seeks emergency care immediately even if baby seems well, and can say that a button battery can burn tissue in hours.',
    },
    {
      id: 'poison-container',
      title: 'Bring the container if you go in for care',
      watchFor:
        'If emergency care is needed, the package, plant sample, or remaining pills go with you if it is safe to take them.',
    },
  ],
  allergy: [
    {
      id: 'allergy-assess',
      title: 'Stay with baby and assess breathing, swelling, color, and alertness',
      watchFor:
        'The practicing partner looks beyond the skin. Breathing trouble, throat swelling, paleness, limpness, or collapse are treated as severe.',
    },
    {
      id: 'allergy-mild',
      title: 'For a mild skin-only reaction, call the pediatrician and watch closely',
      watchFor:
        'A few hives with normal breathing and usual behavior are handled with a clinician call. The partner still watches for worsening.',
    },
    {
      id: 'allergy-epi',
      title: 'For anaphylaxis, give prescribed epinephrine first',
      watchFor:
        'The auto-injector is used at the first signs of a severe reaction. The partner does not wait to see if an antihistamine will help.',
    },
    {
      id: 'allergy-thigh',
      title: 'Give epinephrine in the outer mid-thigh, even through clothing',
      watchFor:
        'The device is used as trained, in the outer mid-thigh. The partner can say the time of the dose out loud.',
    },
    {
      id: 'allergy-911',
      title: 'Call 911 and say you are treating anaphylaxis',
      watchFor:
        'Emergency care is still called after epinephrine because symptoms can return.',
    },
    {
      id: 'allergy-position',
      title: 'Position baby for comfort and breathing',
      watchFor:
        'If breathing is hard, baby is held upright. If baby is pale or faint and breathing, they are laid flat. Baby is not made to stand or walk.',
    },
    {
      id: 'allergy-second',
      title: 'Give a second dose if prescribed, symptoms continue, and help is delayed',
      watchFor:
        'A second dose is given only as directed on the device or by emergency dispatch. The time of each dose is noted.',
    },
    {
      id: 'allergy-antihistamine',
      title: 'Remember that antihistamines do not treat anaphylaxis',
      watchFor:
        'The partner can say that epinephrine is the first-line emergency medicine. If there is no epinephrine and symptoms are severe, 911 is called immediately.',
    },
  ],
}

export function chokingPracticeForAge(age: AgeGroup): PracticeItem[] {
  return age === 'infant' ? infantChokingPractice : toddlerChokingPractice
}

export function getPractice(slug: string): PracticeItem[] | undefined {
  return practiceBySlug[slug]
}
