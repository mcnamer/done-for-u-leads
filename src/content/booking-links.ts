/** Jody's Google Calendar booking pages, one per type of call. */
const GOOGLE = 'https://calendar.google.com/calendar/appointments/schedules';

export const bookingLinks = {
  seller: `${GOOGLE}/AcZssZ07mI0NoG0A9iENs96SvmQAs9nRAzh7x2fyyIW_MpWdxNChMzKnW6jB1qJYU0Z_GKb2nYbdgjLj`,
  agentExploration: `${GOOGLE}/AcZssZ189Asg8lNoR7I_UXBQiuL4QM8BKeE2dJ0SgrRhR2EjtvI8G3Z5IRWAiSpn2omZQH4eTW8ivMfA`,
  loConsulting: `${GOOGLE}/AcZssZ1-uSppY9V2-Z_45tBJVkBm_R2TER1y_ew5B7TwzaH_MHt7xEEQSZ_I1iHtc3F1vzT2ziLifso3`,
  abcConsulting: `${GOOGLE}/AcZssZ23W4FFXs1O2KhyZWlEn6BofTuaL_cSDRy32wGmMkwjo19N2CTe9aG2sTgsZ0FF4TvBZwv3Ya71`,
  autismDiscussion: `${GOOGLE}/AcZssZ2MR7BX9XAHwdwnYzN5YNK8hWEjPmLg6L_5tdVqn9o2qSgnTw3NNPpN_6zHrM9mpxT2_uKWrp9F`,
  strategyMeeting: `${GOOGLE}/AcZssZ2JTQtHBz1DDny8J-Py90yaSvg2T1H2-ylBqn_qFeYujHXi_M1C3lszAceWBUtBKFzOAfh7sYMH`,
} as const;
