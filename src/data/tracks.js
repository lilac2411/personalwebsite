import moonLight from '../assets/music/ornave-lofi-moon-light-553399.mp3'
import tokyoLofi from '../assets/music/zephiramusic-tokyo-lofi-604786.mp3'

/**
 * Songs for the Music window, played in this order (it loops back to the start).
 *
 * To add a song: put the audio file in `src/assets/music/`, import it above and
 * add an entry here. With an empty list the player shows "No songs yet".
 */
export const TRACKS = [
  { title: 'Moon Light', artist: 'Ornave', src: moonLight },
  { title: 'Tokyo Lofi', artist: 'ZephiraMusic', src: tokyoLofi },
]
