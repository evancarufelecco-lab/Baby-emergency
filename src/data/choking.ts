import type { AgeGroup, GuideStep } from '../types'

export const chokingChecks = {
  mild: {
    title: 'They can cough forcefully or cry',
    detail:
      'This is mild choking. The airway is only partly blocked. Stay close, encourage coughing, and do not start back blows or thrusts yet.',
  },
  severe: {
    title: 'Silent choking, weak cough, or turning blue',
    detail:
      'This is severe choking. They cannot cough, cry, speak, or breathe well. Act immediately and call 911.',
  },
}

export const infantChokingSteps: GuideStep[] = [
  {
    title: 'Confirm severe choking and call for help',
    detail:
      'If the infant cannot cry, cough, or breathe, or is making high-pitched sounds, act now. Shout for help and call 911. If you are alone, start first aid and call 911 on speaker as soon as you can.',
  },
  {
    title: 'Hold the infant face-down on your forearm',
    detail:
      'Sit or kneel. Lay the infant face-down along your forearm, with the head lower than the chest. Support the jaw with your hand. Do not squeeze the neck or throat.',
  },
  {
    title: 'Give 5 firm back blows',
    detail:
      'Use the heel of your other hand to give 5 firm back blows between the shoulder blades. Keep the head supported and lower than the chest.',
  },
  {
    title: 'Turn the infant face-up, still supported',
    detail:
      'Sandwich the infant between your forearms, turn them face-up, and rest your forearm on your thigh. Keep the head lower than the chest and support the head and jaw.',
  },
  {
    title: 'Give 5 chest thrusts',
    detail:
      'Place two fingers on the center of the breastbone, just below the nipple line. Give 5 chest thrusts, pressing down about 1½ inches (4 cm) and letting the chest recoil between thrusts.',
  },
  {
    title: 'Repeat 5 back blows and 5 chest thrusts',
    detail:
      'Continue the cycle of 5 back blows and 5 chest thrusts until the object comes out and the infant can breathe, cry, or cough, or until the infant becomes unresponsive.',
  },
  {
    title: 'If the object is visible, remove it',
    detail:
      'Look in the mouth. If you can see the object, lift it out with a finger. Never do a blind finger sweep.',
  },
  {
    title: 'If the infant becomes unresponsive, start CPR',
    detail:
      'Call 911 if not already done. Start infant CPR with 30 chest compressions. Before each set of breaths, look in the mouth and remove an object only if you see it. Continue until help arrives.',
  },
]

export const toddlerChokingSteps: GuideStep[] = [
  {
    title: 'Confirm severe choking and call for help',
    detail:
      'If the child cannot cough, speak, cry, or breathe, or is clutching the throat and turning blue, act now. Shout for help and call 911. If you are alone, start first aid and call 911 on speaker as soon as you can.',
  },
  {
    title: 'Stand or kneel behind the child',
    detail:
      'Help the child lean forward. Support the chest with one arm so the head is lower than the chest if you can.',
  },
  {
    title: 'Give 5 firm back blows',
    detail:
      'Use the heel of your hand to give 5 firm back blows between the shoulder blades.',
  },
  {
    title: 'Give 5 abdominal thrusts',
    detail:
      'Stand or kneel behind the child. Place a fist just above the navel, cover it with your other hand, and give 5 quick inward and upward thrusts. Use chest thrusts instead if the child is pregnant or you cannot reach around the abdomen.',
  },
  {
    title: 'Repeat 5 back blows and 5 abdominal thrusts',
    detail:
      'Keep alternating until the object comes out and the child can breathe, cough, or speak, or until the child becomes unresponsive.',
  },
  {
    title: 'If the object is visible, remove it',
    detail:
      'Look in the mouth. If you can see the object, remove it. Never do a blind finger sweep.',
  },
  {
    title: 'If the child becomes unresponsive, start CPR',
    detail:
      'Lower the child to a firm surface and start CPR. Look in the mouth before breaths and remove an object only if you see it. Continue until help arrives.',
  },
]

export const mildChokingSteps: GuideStep[] = [
  {
    title: 'Stay with them and stay calm',
    detail:
      'A strong cough or cry means air is still moving. Your presence matters more than rushing into thrusts.',
  },
  {
    title: 'Encourage coughing',
    detail:
      'Let them cough. Coughing is the body’s most effective way to clear a partial blockage.',
  },
  {
    title: 'Do not start back blows or thrusts yet',
    detail:
      'Intervening while they can still cough forcefully can make the blockage worse. Watch closely.',
  },
  {
    title: 'If the cough becomes weak or silent, switch to severe choking care',
    detail:
      'If they cannot cough, cry, speak, or breathe, or they turn blue, start age-appropriate back blows and thrusts and call 911.',
  },
]

export const chokingDonts = [
  {
    title: 'No blind finger sweeps',
    detail: 'Do not put a finger in the mouth unless you can see the object. You can push it deeper.',
  },
  {
    title: 'Never hold an infant by the feet',
    detail: 'Holding a baby upside down by the ankles is not recommended first aid and can cause injury.',
  },
  {
    title: 'No abdominal thrusts on babies under 1',
    detail: 'Infants get back blows and chest thrusts. Abdominal thrusts can injure an infant’s organs.',
  },
  {
    title: 'Do not slap the back of a baby who is coughing well',
    detail: 'If they can cough forcefully or cry, encourage coughing and watch. Intervene only if the blockage becomes severe.',
  },
  {
    title: 'Do not offer water to wash food down',
    detail: 'During active choking, food or drink can make the blockage worse.',
  },
  {
    title: 'Do not leave to search for help first',
    detail: 'Start care immediately. Call 911 on speaker or send someone else to call.',
  },
]

export const chokingPrevention = {
  foods: [
    'Quarter grapes, cherry tomatoes, and large berries lengthwise.',
    'Cut hot dogs and sausages lengthwise, then into small pieces. Never serve coins or rounds.',
    'Cook hard vegetables until soft, then mash or chop finely.',
    'Spread nut butters thinly. Do not offer spoonfuls of peanut butter.',
    'Avoid whole nuts, popcorn, hard candy, chewing gum, marshmallows, and chunks of meat or cheese for young children.',
    'Grate or thinly slice cheese, and chop sticky dried fruit.',
  ],
  habits: [
    'Seat baby upright to eat, and stay within arm’s reach.',
    'Do not let children eat while walking, running, playing, or lying down.',
    'Avoid eating in a moving car unless an adult is watching closely.',
    'Keep mealtimes calm. Laughing or crying with food in the mouth raises risk.',
    'Introduce new textures gradually as chewing skills develop.',
  ],
  objects: [
    'Use the toilet-paper-roll test: if a toy or object fits through the roll, it is a choking hazard for young children.',
    'Keep coins, button batteries, magnets, beads, balloons, and small toy parts off the floor.',
    'Check under furniture and in diaper bags for dropped hazards.',
    'Follow age labels on toys, and inspect toys often for loose pieces.',
  ],
}

export function stepsForAge(age: AgeGroup): GuideStep[] {
  return age === 'infant' ? infantChokingSteps : toddlerChokingSteps
}
