import type { QuizQuestion } from '../types'

export const quizzes: Record<string, QuizQuestion[]> = {
  choking: [
    {
      prompt: 'A baby is coughing loudly and can still cry. What should you do first?',
      choices: [
        'Start back blows right away',
        'Encourage coughing and stay close',
        'Give abdominal thrusts',
        'Offer a sip of water',
      ],
      correctIndex: 1,
      explanation:
        'A strong cough or cry means air is still moving, so encourage coughing and intervene only if the blockage becomes severe.',
      takeaway: 'If they can cough forcefully or cry, stay close and let them try to clear it.',
    },
    {
      prompt: 'What first aid is recommended for a choking infant under 1 year?',
      choices: [
        'Abdominal thrusts only',
        '5 back blows and 5 abdominal thrusts',
        '5 back blows and 5 chest thrusts',
        'Hold the baby by the feet and shake',
      ],
      correctIndex: 2,
      explanation:
        'Infants get 5 back blows and 5 chest thrusts. Abdominal thrusts are not used under 1 year because they can injure infant organs.',
      takeaway: 'Under 1 year: 5 back blows and 5 chest thrusts, never abdominal thrusts.',
    },
    {
      prompt: 'How should you support a choking infant during back blows?',
      choices: [
        'Face-up, with the head higher than the chest',
        'Sitting upright on your lap',
        'Held upside down by the ankles',
        'Face-down, head lower than the chest, jaw supported without squeezing the neck',
      ],
      correctIndex: 3,
      explanation:
        'Lay the infant face-down along your forearm with the head lower than the chest, and support the jaw so you do not squeeze the neck.',
      takeaway: 'Keep the head lower than the chest and support the jaw, not the throat.',
    },
    {
      prompt: 'Why should you avoid a blind finger sweep in a choking baby?',
      choices: [
        'It always causes vomiting',
        'You can push the object deeper if you cannot see it',
        'It replaces the need to call 911',
        'Finger sweeps are only for toddlers',
      ],
      correctIndex: 1,
      explanation:
        'Look in the mouth and remove an object only if you can see it. A blind sweep can push the object farther down the airway.',
      takeaway: 'Remove an object only if you can see it. Never do a blind finger sweep.',
    },
    {
      prompt: 'How should grapes and cherry tomatoes be prepared for a young child?',
      choices: [
        'Served whole',
        'Cut into round coins',
        'Quartered lengthwise',
        'Frozen and served hard',
      ],
      correctIndex: 2,
      explanation:
        'Quarter round foods such as grapes and cherry tomatoes lengthwise so they are less likely to block a small airway.',
      takeaway: 'Quarter grapes and cherry tomatoes lengthwise before serving.',
    },
  ],
  'safe-sleep': [
    {
      prompt: 'How should a baby be placed for every sleep, including naps, until 1 year?',
      choices: [
        'On their stomach',
        'On their back',
        'On their side with a positioner',
        'Propped in a car seat',
      ],
      correctIndex: 1,
      explanation:
        'Place baby on their back for every sleep until 1 year. If baby rolls both ways alone, you do not need to keep flipping them back.',
      takeaway: 'Start every sleep on the back until 1 year of age.',
    },
    {
      prompt: 'What belongs in a baby’s sleep space?',
      choices: [
        'Pillows and a quilt',
        'Bumper pads and stuffed toys',
        'A firm, flat mattress with a fitted sheet only',
        'An inclined sleeper with a nest',
      ],
      correctIndex: 2,
      explanation:
        'Use a firm, flat, non-inclined surface with a fitted sheet. Keep pillows, blankets, bumpers, toys, and positioners out of the sleep space.',
      takeaway: 'A safe sleep space is firm, flat, and empty except for a fitted sheet.',
    },
    {
      prompt: 'What sleep arrangement is recommended for young infants?',
      choices: [
        'Sleep in the parents’ bed',
        'Sleep on a couch next to a parent',
        'Sleep in a separate house',
        'Room-share without bed-sharing',
      ],
      correctIndex: 3,
      explanation:
        'The American Academy of Pediatrics recommends room-sharing without bed-sharing, ideally for at least the first 6 months.',
      takeaway: 'Room-share on a separate firm surface. Do not bed-share.',
    },
    {
      prompt: 'What should you do if baby falls asleep in a swing or car seat?',
      choices: [
        'Leave them there overnight',
        'Move them to a firm, flat sleep surface as soon as you can',
        'Add a blanket and keep the incline',
        'Transfer them to a couch',
      ],
      correctIndex: 1,
      explanation:
        'Swings, car seats, and strollers are not safe sleep spaces. Move baby to a firm, flat surface as soon as you can.',
      takeaway: 'If baby dozes in a seat or swing, move them to a firm, flat crib or bassinet.',
    },
  ],
  'infant-cpr': [
    {
      prompt: 'How do you check whether an infant is responsive?',
      choices: [
        'Shake the baby hard',
        'Tap the bottom of the foot and shout',
        'Splash cold water on the face',
        'Wait 2 minutes before acting',
      ],
      correctIndex: 1,
      explanation:
        'Tap the bottom of baby’s foot and shout. Look, listen, and feel for normal breathing for no more than 10 seconds.',
      takeaway: 'Tap the feet, shout, and check breathing for no more than 10 seconds.',
    },
    {
      prompt: 'Where should a single rescuer place fingers for infant chest compressions?',
      choices: [
        'One finger on the belly',
        'The heel of both hands on the ribs',
        'Two fingers on the breastbone just below the nipple line',
        'On the neck',
      ],
      correctIndex: 2,
      explanation:
        'For a single rescuer, use two fingers on the breastbone just below the nipple line, on a firm surface.',
      takeaway: 'Single-rescuer infant compressions use two fingers just below the nipple line.',
    },
    {
      prompt: 'What compression depth and rate are used for infant CPR?',
      choices: [
        'About ½ inch at 40 compressions per minute',
        'As deep and as fast as possible',
        'About 3 inches at 60 compressions per minute',
        'About 1½ inches (4 cm) at 100 to 120 compressions per minute',
      ],
      correctIndex: 3,
      explanation:
        'Push down about 1½ inches (4 cm), let the chest fully recoil, and compress at 100 to 120 times per minute.',
      takeaway: 'Compress about 1½ inches at 100 to 120 per minute, and let the chest recoil.',
    },
    {
      prompt: 'What is the single-rescuer infant CPR cycle?',
      choices: [
        '15 compressions and 2 breaths',
        '30 compressions and 2 breaths',
        '5 compressions and 1 breath',
        'Breaths only, with no compressions',
      ],
      correctIndex: 1,
      explanation:
        'A single rescuer uses 30 compressions and 2 breaths. Two trained rescuers use 15 compressions and 2 breaths.',
      takeaway: 'One rescuer: 30 compressions, then 2 breaths. Keep going until help takes over.',
    },
  ],
  fever: [
    {
      prompt: 'Which fever in a baby younger than 3 months needs prompt medical care?',
      choices: [
        'Only a temperature above 104°F (40°C)',
        'A rectal temperature of 100.4°F (38°C) or higher',
        'Any reading of 99.0°F (37.2°C)',
        'Fever never matters if baby is feeding',
      ],
      correctIndex: 1,
      explanation:
        'Any rectal temperature of 100.4°F (38°C) or higher in a baby younger than 3 months needs immediate medical care.',
      takeaway: 'Under 3 months, 100.4°F (38°C) or higher means seek care right away.',
    },
    {
      prompt: 'Should you give fever medicine to a baby under 3 months without clinician advice?',
      choices: [
        'Yes. Give aspirin',
        'Yes. Give any adult cold medicine',
        'No. Do not give fever medicine unless a clinician tells you to',
        'Yes. Double a toddler dose',
      ],
      correctIndex: 2,
      explanation:
        'Under 3 months, seek care right away for fever and do not give fever medicine unless a clinician directs you.',
      takeaway: 'For babies under 3 months, call for care first. Do not self-dose fever medicine.',
    },
    {
      prompt: 'Which medicine should never be given to a child for fever?',
      choices: [
        'Acetaminophen, if the pediatrician recommends it',
        'Ibuprofen, if it is age-appropriate and recommended',
        'Breast milk or formula offered often',
        'Aspirin',
      ],
      correctIndex: 3,
      explanation:
        'Never give aspirin to a child. Use acetaminophen or ibuprofen only as the label or your pediatrician directs.',
      takeaway: 'Never give aspirin to a child for fever or pain.',
    },
    {
      prompt: 'When should you call 911 for a baby with fever?',
      choices: [
        'A mildly warm forehead after a nap',
        'Trouble breathing, a seizure, unresponsiveness, blue or gray lips, or a rapidly spreading purple rash',
        'One extra wet diaper',
        'Teething drool with no other symptoms',
      ],
      correctIndex: 1,
      explanation:
        'Call 911 for emergency warning signs such as trouble breathing, a seizure, unresponsiveness, blue or gray lips, or a rapidly spreading purple rash.',
      takeaway: 'Call 911 for breathing trouble, seizure, unresponsiveness, blue lips, or a purple rash.',
    },
  ],
  'burns-falls': [
    {
      prompt: 'How should you cool a burn?',
      choices: [
        'Ice placed directly on the skin',
        'Cool, not ice-cold, running water for about 20 minutes',
        'Butter or cooking oil',
        'Toothpaste on the burn',
      ],
      correctIndex: 1,
      explanation:
        'Hold the burn under cool running water for about 20 minutes. Do not use ice, butter, oils, or toothpaste.',
      takeaway: 'Cool a burn with running water for about 20 minutes. Skip ice and home remedies.',
    },
    {
      prompt: 'After cooling, how should you cover a burn?',
      choices: [
        'Tightly with fluffy cotton',
        'With adhesive tape stuck to a blister',
        'Loosely with a clean, non-stick cloth or plastic wrap',
        'Leave it uncovered and rub ointment in immediately',
      ],
      correctIndex: 2,
      explanation:
        'Cover loosely with a clean, non-stick cloth or plastic wrap. Avoid fluffy cotton that can stick to the skin.',
      takeaway: 'Cover a cooled burn loosely with a clean, non-stick dressing.',
    },
    {
      prompt: 'Which burn needs emergency care even if baby otherwise seems well?',
      choices: [
        'A tiny pink spot smaller than a coin that stays shallow',
        'Mild warmth after a bath that fades quickly',
        'Dry skin on the cheeks',
        'A burn on the face, hands, feet, genitals, or joints, or a deep or large burn',
      ],
      correctIndex: 3,
      explanation:
        'Seek emergency care for large, deep, electrical, or chemical burns, and for burns on the face, hands, feet, genitals, or joints.',
      takeaway: 'Get emergency care for deep, large, electrical, chemical, or high-risk-area burns.',
    },
    {
      prompt: 'After a head injury, which sign means you should seek emergency care?',
      choices: [
        'A brief cry, then normal play and feeding',
        'Loss of consciousness, seizure, repeated vomiting, unequal pupils, or unusual sleepiness',
        'A small bump with no other symptoms after close watching',
        'Asking for a favorite toy',
      ],
      correctIndex: 1,
      explanation:
        'Seek emergency care for loss of consciousness, seizure, repeated vomiting, unequal pupils, clear fluid from the nose or ears, or a baby who is hard to wake.',
      takeaway: 'Head-injury red flags include seizure, repeated vomiting, unequal pupils, or hard-to-wake sleepiness.',
    },
  ],
  poisoning: [
    {
      prompt:
        'Baby may have swallowed a medicine or cleaner and is awake and breathing. What should you do first?',
      choices: [
        'Make baby vomit',
        'Call Poison Control at 1-800-222-1222',
        'Give milk or bread',
        'Wait until morning if baby looks fine',
      ],
      correctIndex: 1,
      explanation:
        'If baby is stable, call Poison Control. Have the product, amount, age, weight, and time ready if you know them.',
      takeaway: 'If baby is stable after a possible poisoning, call Poison Control right away.',
    },
    {
      prompt: 'When should you call 911 instead of waiting on Poison Control?',
      choices: [
        'Only after Poison Control calls back',
        'Never, for any poisoning',
        'If baby is unresponsive, not breathing, or having a seizure',
        'Only if the product is a vitamin',
      ],
      correctIndex: 2,
      explanation:
        'If baby is unresponsive, not breathing, or seizing, call 911 and start CPR if needed. Do not wait on hold.',
      takeaway: 'Life-threatening poisoning signs mean call 911 immediately.',
    },
    {
      prompt: 'Should you make a child vomit after a suspected poisoning unless you are told to?',
      choices: [
        'Yes, always',
        'Yes, after giving salt water',
        'Yes, by putting a finger in the throat',
        'No. Do not induce vomiting unless Poison Control or a clinician instructs you',
      ],
      correctIndex: 3,
      explanation:
        'Do not make baby vomit, and do not give food, drink, or home remedies unless Poison Control or a clinician tells you to.',
      takeaway: 'Do not induce vomiting unless Poison Control or a clinician directs you.',
    },
    {
      prompt: 'Why is a swallowed button battery an emergency even if baby seems well?',
      choices: [
        'It always causes an immediate rash',
        'It can burn through tissue in hours',
        'It is harmless if baby is smiling',
        'It only matters if more than five are swallowed',
      ],
      correctIndex: 1,
      explanation:
        'A swallowed button battery can burn through tissue in hours. Magnets can pinch intestine. Seek emergency care immediately.',
      takeaway: 'A swallowed button battery or magnets need emergency care even if baby looks fine.',
    },
  ],
  allergy: [
    {
      prompt: 'Which symptoms suggest anaphylaxis rather than a mild reaction?',
      choices: [
        'A single small hive with normal breathing and play',
        'Trouble breathing, wheezing, tongue or throat swelling, or collapse',
        'A mild runny nose only',
        'Slight itchiness that fades quickly',
      ],
      correctIndex: 1,
      explanation:
        'Severe reactions can include trouble breathing, wheezing, swelling of the tongue or throat, a hoarse cry, repeated vomiting, paleness, limpness, or collapse.',
      takeaway: 'Breathing trouble, throat swelling, or collapse are signs of anaphylaxis.',
    },
    {
      prompt: 'If epinephrine is prescribed and baby has signs of anaphylaxis, when should you use it?',
      choices: [
        'Only after antihistamines fail for an hour',
        'Only after arriving at the hospital',
        'At the first signs of a severe reaction, then call 911',
        'Never at home',
      ],
      correctIndex: 2,
      explanation:
        'Use prescribed epinephrine at the first signs of a severe reaction. Do not wait to see if antihistamines will help.',
      takeaway: 'Give prescribed epinephrine first for anaphylaxis, then call 911.',
    },
    {
      prompt: 'Do antihistamines treat anaphylaxis?',
      choices: [
        'Yes. They replace epinephrine',
        'Yes, if given with milk',
        'Only for infants under 3 months',
        'No. Epinephrine is the first-line emergency medicine',
      ],
      correctIndex: 3,
      explanation:
        'Antihistamines do not treat anaphylaxis. Epinephrine is the first-line emergency medicine.',
      takeaway: 'Antihistamines do not treat anaphylaxis. Epinephrine does.',
    },
    {
      prompt: 'After giving epinephrine for anaphylaxis, what should you do next?',
      choices: [
        'Wait at home to see if it happens again',
        'Call 911, because symptoms can return',
        'Give aspirin',
        'Have baby walk around to recover',
      ],
      correctIndex: 1,
      explanation:
        'Emergency care is still needed after epinephrine because symptoms can return. Note the time of each dose.',
      takeaway: 'After epinephrine, still call 911. Symptoms can come back.',
    },
  ],
}

export function getQuiz(slug: string): QuizQuestion[] | undefined {
  return quizzes[slug]
}
