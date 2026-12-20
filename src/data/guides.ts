import type { Guide } from '../types'

export const guides: Guide[] = [
  {
    slug: 'safe-sleep',
    title: 'Safe Sleep & SIDS Prevention',
    shortTitle: 'Safe sleep',
    eyebrow: 'Prevention',
    summary:
      'Most sleep-related infant deaths are preventable. A firm, flat, empty sleep space — with baby on their back — is the foundation of safer sleep.',
    cardBlurb: 'Back to sleep, a clear crib, and a room-share setup that lowers SIDS risk.',
    prevention: [
      'Place baby on their back for every sleep, including naps, until 1 year of age.',
      'Use a firm, flat, non-inclined sleep surface with a fitted sheet only.',
      'Keep the crib, bassinet, or play yard free of pillows, blankets, bumpers, stuffed toys, and positioners.',
      'Room-share without bed-sharing, ideally for at least the first 6 months.',
      'Dress baby in a wearable blanket or sleep sack instead of loose bedding.',
      'Avoid overheating. Keep the room comfortable and skip hats indoors during sleep.',
      'Offer a pacifier at nap and bedtime once breastfeeding is established, if you choose.',
      'Keep smoke, vapes, alcohol, and sedating medications away from the sleep environment.',
      'Give supervised tummy time while baby is awake to support development.',
    ],
    warningSigns: [
      'Baby is sleeping on a couch, armchair, adult bed, or inclined sleeper.',
      'Soft bedding, a nest, or a weighted sleep product is in the sleep space.',
      'Baby’s face is covered, or baby has rolled into a corner with loose fabric.',
      'Baby is sweating, flushed, or breathing hard while asleep.',
      'You find baby unresponsive, not breathing, or with blue or gray lips.',
    ],
    steps: [
      {
        title: 'Set the sleep space before baby is tired',
        detail:
          'Use a safety-approved crib, bassinet, or play yard. Check that the mattress is firm and flat and that the sheet fits tightly.',
      },
      {
        title: 'Place baby on their back',
        detail:
          'Start every sleep on the back. If baby rolls both ways on their own, you do not need to keep flipping them back, but always start on the back.',
      },
      {
        title: 'Keep the space empty',
        detail:
          'No pillows, quilts, bumper pads, stuffed animals, or loose blankets. A pacifier is fine if baby takes one.',
      },
      {
        title: 'If baby falls asleep elsewhere, move them',
        detail:
          'If baby dozes in a swing, car seat, stroller, or on a person, move them to a firm, flat sleep surface as soon as you can.',
      },
      {
        title: 'If baby is unresponsive, start emergency care',
        detail:
          'Shout for help, call 911, and begin infant CPR if baby is not breathing or only gasping. Send someone for an AED if one is nearby.',
      },
    ],
    notes: [
      'The American Academy of Pediatrics recommends room-sharing without bed-sharing.',
      'Couches and armchairs are especially dangerous sleep surfaces for infants.',
      'Home cardiorespiratory monitors are not a substitute for safe sleep practices.',
    ],
  },
  {
    slug: 'infant-cpr',
    title: 'Infant CPR & Unresponsiveness',
    shortTitle: 'Infant CPR',
    eyebrow: 'Life support',
    summary:
      'If a baby is unresponsive and not breathing normally, start CPR right away. Hands-on practice in a certified class is the best preparation.',
    cardBlurb: 'How to check a baby, call 911, and start infant CPR until help arrives.',
    prevention: [
      'Take a certified infant CPR and first-aid class, and refresh the skills regularly.',
      'Keep a charged phone nearby and know your address so you can direct emergency responders.',
      'Learn where the nearest AED is at home, work, and places you visit with baby.',
      'Practice saying the steps out loud so they are easier to recall under stress.',
    ],
    warningSigns: [
      'Baby does not respond to tapping the feet and shouting.',
      'Baby is not breathing, or is only gasping.',
      'Lips, tongue, or face look blue, gray, or very pale.',
      'Baby is limp, or the body is floppy.',
      'A choking episode ends with baby becoming unresponsive.',
    ],
    steps: [
      {
        title: 'Check for a response',
        detail:
          'Tap the bottom of baby’s foot and shout. Look, listen, and feel for normal breathing for no more than 10 seconds.',
      },
      {
        title: 'Call 911 and get an AED',
        detail:
          'If you are alone, start CPR and call 911 on speaker as soon as you can. If someone else is there, send them to call and get an AED.',
      },
      {
        title: 'Give 30 chest compressions',
        detail:
          'Place baby on a firm surface. For a single rescuer, use two fingers on the breastbone just below the nipple line. Push down about 1½ inches (4 cm) and let the chest fully recoil. Rate: 100 to 120 compressions per minute.',
      },
      {
        title: 'Open the airway and give 2 breaths',
        detail:
          'Use a gentle head tilt–chin lift to a neutral sniffing position. Cover baby’s nose and mouth with your mouth and give 2 breaths, each lasting about 1 second, watching for chest rise.',
      },
      {
        title: 'Continue cycles of 30 compressions and 2 breaths',
        detail:
          'Keep going until baby breathes, cries, or moves, an AED is ready to use, or trained help takes over. If two trained rescuers are present, use 15 compressions and 2 breaths.',
      },
      {
        title: 'Use an AED as soon as it arrives',
        detail:
          'Turn it on and follow the spoken prompts. Use pediatric pads if available. If only adult pads are available, use them as the AED directs, without letting the pads touch.',
      },
    ],
    notes: [
      'If the collapse was sudden and witnessed, use the AED as soon as it is available.',
      'If you are unwilling or unable to give breaths, continuous chest compressions are better than doing nothing.',
      'After a choking rescue, look in the mouth before breaths and remove an object only if you can see it.',
    ],
  },
  {
    slug: 'fever',
    title: 'Fever & Illness Warning Signs',
    shortTitle: 'Fever & illness',
    eyebrow: 'When to get help',
    summary:
      'Fever is often the body fighting infection, but age and behavior matter more than the number alone. Young infants with fever need prompt medical care.',
    cardBlurb: 'Age-based fever guidance, red-flag symptoms, and when to call 911.',
    prevention: [
      'Keep a digital thermometer at home and learn how to take a reliable temperature.',
      'Wash hands often, especially before feeding and after diaper changes.',
      'Stay current on recommended vaccines.',
      'Keep sick visitors away from newborns when you can.',
      'Ask your pediatrician which fever medicines are appropriate for your baby’s age and weight.',
    ],
    warningSigns: [
      'Any rectal temperature of 100.4°F (38°C) or higher in a baby younger than 3 months.',
      'Fever with a stiff neck, seizure, trouble breathing, or a rash that does not fade when pressed.',
      'Baby is hard to wake, limp, or unusually irritable and cannot be comforted.',
      'Signs of dehydration: fewer wet diapers, dry mouth, no tears, or a sunken soft spot.',
      'Blue, gray, or very pale lips or skin.',
      'Fever lasting more than 24 hours in a baby under 2, or more than 3 days in an older child, unless your clinician advises otherwise.',
    ],
    steps: [
      {
        title: 'Take a temperature and note baby’s age',
        detail:
          'For babies under 3 months, a rectal temperature is the most reliable. Write down the number, time, and any other symptoms.',
      },
      {
        title: 'Under 3 months: seek care immediately for fever',
        detail:
          'Call your pediatrician or seek emergency care right away for 100.4°F (38°C) or higher. Do not give fever medicine unless a clinician tells you to.',
      },
      {
        title: 'Watch behavior as closely as the thermometer',
        detail:
          'A baby who is drinking, waking, and looking at you is less concerning than a baby who is listless, struggling to breathe, or inconsolable.',
      },
      {
        title: 'Keep baby comfortable',
        detail:
          'Offer breast milk or formula often. Dress baby lightly. You may sponge with lukewarm water. Do not use alcohol baths or ice.',
      },
      {
        title: 'Use medicine only as directed',
        detail:
          'If your pediatrician recommends acetaminophen or ibuprofen, follow the label or their dosing instructions. Never give aspirin to a child.',
      },
      {
        title: 'Call 911 for emergency warning signs',
        detail:
          'Call 911 if baby has trouble breathing, a seizure, is unresponsive, has blue or gray lips, or a rapidly spreading purple rash.',
      },
    ],
    notes: [
      'A forehead or ear reading can be a useful screen, but confirm a concerning result with a more reliable method when you can.',
      'Teething may cause mild fussiness, but it does not cause a true high fever.',
      'Trust your instincts. If baby looks seriously ill, seek care even if the fever is not high.',
    ],
  },
  {
    slug: 'burns-falls',
    title: 'Burns, Falls & Head Injuries',
    shortTitle: 'Burns & falls',
    eyebrow: 'Home injuries',
    summary:
      'Most burns and falls happen in everyday moments. Cool a burn quickly, protect the area, and know which head injuries need emergency care.',
    cardBlurb: 'First aid for burns, plus red flags after a fall or bump to the head.',
    prevention: [
      'Set the water heater to 120°F (49°C) or lower, and always test bath water.',
      'Keep hot drinks, cookware handles, and irons out of reach. Use back burners first.',
      'Cover unused outlets and keep cords, especially appliance cords, away from little hands.',
      'Never leave baby unattended on a bed, sofa, changing table, or in a bouncer on a raised surface.',
      'Use safety gates at stairs and keep furniture anchored if it can tip.',
      'Buckle baby into high chairs, strollers, and car seats every time.',
    ],
    warningSigns: [
      'A burn that is larger than baby’s palm, or any burn on the face, hands, feet, genitals, or major joints.',
      'A burn that looks white, brown, leathery, or charred, or an electrical or chemical burn.',
      'Loss of consciousness, a seizure, repeated vomiting, or worsening headache after a head injury.',
      'Clear fluid from the nose or ears, unequal pupils, or unusual sleepiness.',
      'A fall from a height, down stairs, or any significant head impact in a baby younger than 3 months.',
      'A bulging soft spot, inconsolable crying, or a baby who will not feed after a fall.',
    ],
    steps: [
      {
        title: 'For a burn: cool it with running water',
        detail:
          'Hold the burn under cool (not ice-cold) running water for about 20 minutes. Remove clothing or jewelry near the burn unless it is stuck to the skin.',
      },
      {
        title: 'Cover and protect',
        detail:
          'Cover loosely with a clean, non-stick cloth or plastic wrap. Do not apply ice, butter, oils, toothpaste, or fluffy cotton.',
      },
      {
        title: 'Get burn care when needed',
        detail:
          'Seek emergency care for large, deep, electrical, or chemical burns, and for burns on the face, hands, feet, genitals, or joints. Call 911 if baby is in severe pain or the burn is extensive.',
      },
      {
        title: 'After a fall: check responsiveness and breathing',
        detail:
          'If baby is unresponsive or not breathing, call 911 and start CPR. Do not move baby if you suspect a neck or spine injury unless the scene is unsafe.',
      },
      {
        title: 'Watch for head-injury red flags',
        detail:
          'Seek emergency care for loss of consciousness, seizure, repeated vomiting, unequal pupils, clear fluid from nose or ears, or a baby who is hard to wake.',
      },
      {
        title: 'Observe after a minor bump',
        detail:
          'If baby cried, settled, and is acting normally, watch closely for 24 hours. Wake baby as your clinician advises if they fall asleep soon after the injury. Call your pediatrician with any concern.',
      },
    ],
    notes: [
      'A small, shallow burn that stays pink and is smaller than a coin can often be cared for at home after cooling, if baby is otherwise well.',
      'Do not give aspirin after a head injury.',
      'Photograph a concerning bruise or burn only after first aid is underway, if it will help clinicians.',
    ],
  },
  {
    slug: 'poisoning',
    title: 'Poisoning & Household Hazards',
    shortTitle: 'Poisoning',
    eyebrow: 'Household safety',
    summary:
      'Babies explore with their mouths. Lock up medicines and chemicals, and call Poison Control quickly if something is swallowed, even if baby looks fine.',
    cardBlurb: 'What to lock away, when to call Poison Control, and when to call 911.',
    prevention: [
      'Store medicines, vitamins, cannabis products, and supplements up high and locked.',
      'Keep cleaning products, laundry pods, pesticides, and automotive fluids in original containers, out of reach.',
      'Treat button batteries and small magnets as emergencies if swallowed. Store spares in a locked place.',
      'Keep purses, diaper bags, and visitors’ belongings off the floor.',
      'Use cabinet latches, and never call medicine “candy.”',
      'Post Poison Control: 1-800-222-1222. In the U.S., it is free and available 24/7.',
    ],
    warningSigns: [
      'Baby may have swallowed medicine, a cleaner, a battery, magnets, or an unknown substance.',
      'Burns or redness around the mouth, drooling, vomiting, or unusual breath odor.',
      'Sleepiness, confusion, trouble breathing, or a seizure.',
      'A missing button battery or magnet, even if baby seems well.',
      'Eye or skin contact with a chemical.',
    ],
    steps: [
      {
        title: 'If baby is unresponsive, not breathing, or seizing, call 911',
        detail:
          'Start CPR if baby is not breathing. Do not wait on hold with Poison Control in a life-threatening emergency.',
      },
      {
        title: 'If baby is stable, call Poison Control',
        detail:
          'Call 1-800-222-1222 in the United States. Have the product, the amount, baby’s age and weight, and the time of exposure ready if you know them.',
      },
      {
        title: 'Do not make baby vomit unless told to',
        detail:
          'Do not give food, drink, or home remedies unless Poison Control or a clinician instructs you. Follow their directions exactly.',
      },
      {
        title: 'For skin or eye exposure, rinse',
        detail:
          'Remove contaminated clothing. Rinse skin with lukewarm water. For eyes, rinse gently with lukewarm water for 15 to 20 minutes and seek guidance.',
      },
      {
        title: 'Button battery or magnets: treat as urgent',
        detail:
          'A swallowed button battery can burn through tissue in hours. Magnets can pinch intestine. Seek emergency care immediately and tell clinicians what was swallowed.',
      },
      {
        title: 'Bring the container if you go in',
        detail:
          'If you are sent to emergency care, take the package, plant sample, or remaining pills with you if it is safe to do so.',
      },
    ],
    notes: [
      'Poison Control can also advise on bites, stings, and medicine dosing errors.',
      'If you are outside the United States, use your local poison center and emergency number.',
      'Laundry detergent pods look like candy and can cause serious injury if bitten.',
    ],
  },
  {
    slug: 'allergy',
    title: 'Allergic Reactions & Anaphylaxis',
    shortTitle: 'Allergies',
    eyebrow: 'Severe allergy',
    summary:
      'Most allergic reactions are mild, but anaphylaxis can progress quickly. If epinephrine is prescribed, use it at the first signs of a severe reaction and call 911.',
    cardBlurb: 'How to tell a mild reaction from anaphylaxis, and what to do next.',
    prevention: [
      'Introduce common allergens according to your pediatrician’s guidance.',
      'Read labels every time, even for foods you have bought before.',
      'If baby has a known severe allergy, keep prescribed epinephrine available at all times, including with caregivers.',
      'Teach every caregiver how and when to use the auto-injector.',
      'Share a written allergy plan with daycare, sitters, and family.',
    ],
    warningSigns: [
      'Mild: a few hives, itching, or a runny nose after a food, sting, or medicine.',
      'Severe: trouble breathing, wheezing, swelling of the tongue or throat, or a hoarse cry.',
      'Repeated vomiting, sudden paleness, limpness, or collapse.',
      'Hives plus any breathing, swelling, or circulation symptoms.',
      'A known allergen exposure in a child who has had anaphylaxis before.',
    ],
    steps: [
      {
        title: 'Stay with baby and assess quickly',
        detail:
          'Look at breathing, swelling, skin color, and alertness. A mild skin-only reaction is different from a reaction that affects breathing or circulation.',
      },
      {
        title: 'For mild symptoms, call your pediatrician',
        detail:
          'If there are only a few hives and baby is breathing normally and acting well, call your clinician for next steps and watch closely for worsening.',
      },
      {
        title: 'For anaphylaxis, give epinephrine first',
        detail:
          'If an auto-injector is prescribed, use it in the outer mid-thigh as trained, even through clothing. Do not wait to see if antihistamines will help.',
      },
      {
        title: 'Call 911',
        detail:
          'Say that you are treating anaphylaxis. Emergency care is still needed after epinephrine because symptoms can return.',
      },
      {
        title: 'Position for comfort and breathing',
        detail:
          'If baby is having trouble breathing, hold them upright in your arms. If they are pale or faint and breathing, lay them flat. Do not make them stand or walk.',
      },
      {
        title: 'Give a second dose if symptoms continue and help is delayed',
        detail:
          'If prescribed and symptoms do not improve, a second dose may be given as directed on the device or by emergency dispatch. Note the time of each dose.',
      },
    ],
    notes: [
      'Antihistamines do not treat anaphylaxis. Epinephrine is the first-line emergency medicine.',
      'If you do not have epinephrine and baby has severe symptoms, call 911 immediately.',
      'After any severe reaction, follow up with the allergy plan your clinician provides.',
    ],
  },
]

export function getGuide(slug: string): Guide | undefined {
  return guides.find((guide) => guide.slug === slug)
}
