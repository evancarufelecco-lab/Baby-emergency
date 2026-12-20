import type { EmergencyTopic } from '../types'

export const emergencyTopics: EmergencyTopic[] = [
  {
    slug: 'choking',
    title: 'Choking',
    prompt: 'Cannot cough, cry, or breathe',
    urgency: 'Act now. Call 911 if the airway is blocked.',
    prepPath: '/prep/choking',
    extra:
      'Under 1 year: 5 back blows and 5 chest thrusts. Age 1 and older: 5 back blows and 5 abdominal thrusts. Never use abdominal thrusts on an infant.',
    steps: [
      {
        title: 'Check the cough',
        detail:
          'If they can cough forcefully or cry, stay with them and encourage coughing. If the cough is silent or weak, or they cannot breathe, treat this as severe choking.',
      },
      {
        title: 'Call 911',
        detail: 'Shout for help. Put the phone on speaker so you can start first aid.',
      },
      {
        title: 'Infant under 1: back blows, then chest thrusts',
        detail:
          'Hold the infant face-down on your forearm, head lower than the chest, jaw supported. Give 5 back blows. Turn face-up and give 5 chest thrusts with two fingers on the breastbone just below the nipple line. Repeat.',
      },
      {
        title: 'Toddler 1+: back blows, then abdominal thrusts',
        detail:
          'Give 5 back blows between the shoulder blades, then 5 abdominal thrusts with a fist just above the navel. Repeat until the object comes out or the child becomes unresponsive.',
      },
      {
        title: 'If they become unresponsive, start CPR',
        detail:
          'Look in the mouth before breaths. Remove an object only if you can see it. Never do a blind finger sweep.',
      },
    ],
  },
  {
    slug: 'cpr',
    title: 'Not breathing / Infant CPR',
    prompt: 'Unresponsive, not breathing, or only gasping',
    urgency: 'Call 911 and start CPR immediately.',
    prepPath: '/prep/infant-cpr',
    steps: [
      {
        title: 'Check response and breathing',
        detail:
          'Tap the feet and shout. Look for normal breathing for no more than 10 seconds. Gasping is not normal breathing.',
      },
      {
        title: 'Call 911 and get an AED',
        detail: 'If you are alone, start CPR and call on speaker as soon as you can.',
      },
      {
        title: 'Give 30 compressions',
        detail:
          'On a firm surface, use two fingers on the breastbone just below the nipple line. Push about 1½ inches at 100 to 120 per minute. Let the chest recoil.',
      },
      {
        title: 'Give 2 breaths',
        detail:
          'Open the airway with a gentle head tilt–chin lift. Cover the nose and mouth and give 2 breaths, watching for chest rise.',
      },
      {
        title: 'Continue 30 compressions and 2 breaths',
        detail: 'Keep going until baby breathes or moves, an AED is ready, or help takes over.',
      },
    ],
  },
  {
    slug: 'allergy',
    title: 'Allergic reaction',
    prompt: 'Swelling, wheezing, hives, or collapse',
    urgency: 'If breathing or swelling is involved, use epinephrine if prescribed and call 911.',
    prepPath: '/prep/allergy',
    steps: [
      {
        title: 'Look for severe signs',
        detail:
          'Trouble breathing, tongue or throat swelling, a hoarse cry, repeated vomiting, paleness, or collapse means anaphylaxis.',
      },
      {
        title: 'Give epinephrine if prescribed',
        detail:
          'Use the auto-injector in the outer mid-thigh as trained. Do not wait for an antihistamine to work.',
      },
      {
        title: 'Call 911',
        detail: 'Say you are treating a severe allergic reaction. Symptoms can return after epinephrine.',
      },
      {
        title: 'Keep baby in a safe position',
        detail:
          'Hold upright if breathing is hard. Lay flat if pale or faint and still breathing. Do not make them stand.',
      },
      {
        title: 'Mild hives only: call your pediatrician',
        detail:
          'If baby is breathing normally and only has a few hives, call your clinician and watch closely for any worsening.',
      },
    ],
  },
  {
    slug: 'fever',
    title: 'Fever',
    prompt: 'Hot to the touch, especially under 3 months',
    urgency: 'A fever of 100.4°F (38°C) in a baby under 3 months needs immediate care.',
    prepPath: '/prep/fever',
    steps: [
      {
        title: 'Take a temperature',
        detail: 'Note the number, the time, and baby’s age. Rectal readings are most reliable in young infants.',
      },
      {
        title: 'Under 3 months with fever: seek care now',
        detail:
          'Call your pediatrician or seek emergency care for 100.4°F (38°C) or higher. Do not give fever medicine unless a clinician tells you to.',
      },
      {
        title: 'Call 911 for emergency signs',
        detail:
          'Call 911 for trouble breathing, a seizure, unresponsiveness, blue or gray lips, or a purple rash that does not fade when pressed.',
      },
      {
        title: 'Keep baby comfortable while you get advice',
        detail:
          'Offer fluids, dress lightly, and use medicine only as your pediatrician directs. Never give aspirin.',
      },
    ],
  },
  {
    slug: 'poisoning',
    title: 'Poisoning',
    prompt: 'Swallowed medicine, cleaner, battery, or unknown item',
    urgency: 'Call 911 if baby is unresponsive or not breathing. Otherwise call Poison Control.',
    prepPath: '/prep/poisoning',
    steps: [
      {
        title: 'Call 911 for life-threatening signs',
        detail: 'Call 911 if baby is unresponsive, not breathing, having a seizure, or struggling to breathe.',
      },
      {
        title: 'If baby is stable, call Poison Control',
        detail: 'In the U.S., call 1-800-222-1222. Have the product and timing ready if you know them.',
      },
      {
        title: 'Do not induce vomiting',
        detail: 'Do not give food, drink, or home remedies unless Poison Control tells you to.',
      },
      {
        title: 'Button battery or magnets: emergency care now',
        detail: 'These can cause serious injury even if baby looks well. Seek emergency care immediately.',
      },
    ],
  },
]

export function getEmergencyTopic(slug: string): EmergencyTopic | undefined {
  return emergencyTopics.find((topic) => topic.slug === slug)
}
