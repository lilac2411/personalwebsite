import Reveal from './Reveal'

/**
 * "seeking summer 2027 roles!" tag for the About window: a tilted mint pill with a
 * looping hand-drawn arrow pointing at it and a sparkle. The arrow and sparkle are
 * inline SVG (they draw themselves in when the tag scrolls into view) and are
 * hidden on phones, where only the pill is shown.
 */
export default function SeekingTag({ delay = 650 }) {
  return (
    <Reveal className="seeking" fade={false} delay={delay}>
      <svg
        className="seeking__arrow"
        viewBox="0 0 96 46"
        width="96"
        height="46"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        {/* pathLength="1" lets the CSS draw each stroke on with a simple 0..1 dash offset */}
        <path
          className="seeking__arrow-line"
          pathLength="1"
          d="M4 5C3 22 12 40 29 40C42 40 45 27 37 24C28 21 24 34 36 39C52 45 74 32 90 12"
        />
        <path className="seeking__arrow-head" pathLength="1" d="M76.6 16L90 12L89.1 25.9" />
      </svg>

      <p className="seeking__tag">
        <span className="seeking__dot" aria-hidden="true" />
        seeking summer 2027 roles!
      </p>

      {/* Same star outline as the sparkle icon in the Experience window (24px grid),
          with the plus at the bottom left and the circle at the top right. */}
      <svg
        className="seeking__sparkle"
        viewBox="0 0 24 24"
        width="40"
        height="40"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <path
          className="seeking__sparkle-star"
          d="M11.0169 2.81556C11.0598 2.58617 11.1815 2.379 11.361 2.2299C11.5406 2.08081 11.7666 1.9992 12 1.9992C12.2334 1.9992 12.4594 2.08081 12.639 2.2299C12.8185 2.379 12.9402 2.58617 12.9831 2.81556L14.0342 8.37334C14.1088 8.76848 14.3009 9.13193 14.5852 9.41627C14.8696 9.70062 15.2331 9.89264 15.6283 9.96728L21.1867 11.0182C21.4162 11.0611 21.6234 11.1828 21.7725 11.3623C21.9216 11.5418 22.0032 11.7678 22.0032 12.0012C22.0032 12.2346 21.9216 12.4606 21.7725 12.6401C21.6234 12.8196 21.4162 12.9413 21.1867 12.9842L15.6283 14.0351C15.2331 14.1098 14.8696 14.3018 14.5852 14.5861C14.3009 14.8705 14.1088 15.2339 14.0342 15.6291L12.9831 21.1868C12.9402 21.4162 12.8185 21.6234 12.639 21.7725C12.4594 21.9216 12.2334 22.0032 12 22.0032C11.7666 22.0032 11.5406 21.9216 11.361 21.7725C11.1815 21.6234 11.0598 21.4162 11.0169 21.1868L9.96584 15.6291C9.89119 15.2339 9.69914 14.8705 9.41476 14.5861C9.13039 14.3018 8.76689 14.1098 8.37171 14.0351L2.81326 12.9842C2.58385 12.9413 2.37664 12.8196 2.22753 12.6401C2.07842 12.4606 1.9968 12.2346 1.9968 12.0012C1.9968 11.7678 2.07842 11.5418 2.22753 11.3623C2.37664 11.1828 2.58385 11.0611 2.81326 11.0182L8.37171 9.96728C8.76689 9.89264 9.13039 9.70062 9.41476 9.41627C9.69914 9.13193 9.89119 8.76848 9.96584 8.37334L11.0169 2.81556Z"
        />
        <circle className="seeking__sparkle-ring" cx="20" cy="4" r="2" />
        <path className="seeking__sparkle-plus" d="M4 18V22M2 20H6" />
      </svg>
    </Reveal>
  )
}
