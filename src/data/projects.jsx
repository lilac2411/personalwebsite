import flarecast from '../assets/images/project-flarecast.jpg'
import ovi from '../assets/images/project-ovi.jpg'
import silentJam from '../assets/images/project-silentjam.jpg'
import stemBuddies from '../assets/images/project-stembuddies.jpg'

/**
 * Projects window content. `meta` is the small grey text next to the name
 * (a date, or a role when there is no date). Max two bullets each.
 */
export const PROJECTS = [
  {
    name: 'Flarecast',
    meta: 'Nov 2026',
    url: 'https://github.com/lilylu125/flarecast',
    image: flarecast,
    imageAlt: 'Flarecast dashboard showing a skin score and flare forecast',
    imagePosition: 'top',
    bullets: [
      <>
        <strong>2nd place overall</strong> @ UWaterloo’s Women in Engineering Hackathon
      </>,
      <>
        AI eczema management app for tracking symptoms, identifying triggers, and predicting flare-ups
      </>,
      <>
        Integrated Gemini Vision and an ESP32 humidity sensor for personalized skin analysis and flare forecasts
      </>,
    ],
  },
  {
    name: 'ovi',
    meta: 'Oct 2026',
    url: 'https://github.com/aileen-g/ovi',
    image: ovi,
    imageAlt: 'ovi app screen',
    bullets: [
      <>
        Menstrual health app for cycle tracking, phase predictions, and exporting shareable reports for healthcare providers
      </>,
      <>Used models trained on published data and research-based symptom patterns to flag irregular cycles and potential patterns associated with PCOS and endometriosis</>,
    ],
  },
  {
    name: 'Silent Jam',
    meta: 'Jun 2026',
    url: 'https://devpost.com/software/silent-jam',
    image: silentJam,
    imageAlt: 'Silent Jam project image',
    bullets: [
      <>
        3D printed mute that silences your instrument and plays a synthesized version through your headphones
      </>,
      <>Developed a real-time audio processing and synthesis system in C++, using pitch detection and volume control; integrated it with a Raspberry Pi for playback and recording</>,
    ],
  },
  {
    name: 'STEMBuddies',
    meta: '2024-2026',
    url: 'https://stembuddies.ca/',
    image: stemBuddies,
    imageAlt: 'STEMBuddies homepage',
    imagePosition: 'top',
    bullets: [
      <>
        UI/UX design; developed website prototypes with Figma
      </>,
      <>A student-led community with mentorship, events and resources for future STEM students</>,
    ],
  },
]
