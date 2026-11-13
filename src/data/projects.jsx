import flarecast from '../assets/project-flarecast.jpg'
import ovi from '../assets/project-ovi.jpg'
import silentJam from '../assets/project-silentjam.jpg'
import stemBuddies from '../assets/project-stembuddies.jpg'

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
        <strong>2nd place</strong> @ UWaterloo’s Women in Engineering Hackathon
      </>,
      <>
        AI eczema tracker: a 10-second photo check-in becomes a skin score, flare forecast and a report for
        doctors
      </>,
    ],
  },
  {
    name: 'ovi',
    meta: 'Oct 2026',
    url: 'https://github.com/aileen-g/ovi',
    image: ovi,
    imageAlt: 'Ovi app screens with a cycle calendar and daily log',
    bullets: [
      <>
        Built at <strong>Hack the Valley 11</strong>
      </>,
      <>Menstrual health tracker that predicts cycle phases and flags patterns to bring up with a clinician</>,
    ],
  },
  {
    name: 'Silent Jam',
    meta: 'Jun 2026',
    url: 'https://devpost.com/software/silent-jam',
    image: silentJam,
    imageAlt: 'The Silent Jam smart mute on a desk next to a laptop',
    bullets: [
      <>
        Built at <strong>JAMHacks 10</strong>
      </>,
      <>Smart brass mute that muffles your instrument and plays a synthesized version through your headphones</>,
    ],
  },
  {
    name: 'STEMBuddies',
    meta: 'UI/UX design',
    url: 'https://stembuddies.ca/',
    image: stemBuddies,
    imageAlt: 'The STEMBuddies homepage',
    imagePosition: 'top',
    bullets: [
      <>
        Designed the <strong>UI/UX</strong> for the STEMBuddies website
      </>,
      <>A student-led community with mentorship, events and resources for future STEM students</>,
    ],
  },
]
