import Reveal from './Reveal'
import ScrollArea from './ScrollArea'
import SeekingTag from './SeekingTag'
import WindowFrame from './WindowFrame'
import fileText from '../assets/file-text.svg'
import photoMe from '../assets/images/photo-me.jpg'
import photoSunnybrook from '../assets/images/photo-sunnybrook.jpg'

function Snapshot({ className, photo, alt, caption, delay }) {
  return (
    <Reveal className={`snapshot-slot ${className}`} delay={delay}>
      <div className="snapshot">
        <div className="snapshot__photo">
          <img src={photo} alt={alt} />
        </div>
        {caption && <p className="snapshot__caption">{caption}</p>}
      </div>
    </Reveal>
  )
}

export default function AboutWindow() {
  return (
    <WindowFrame id="about" variant="about" title="About" icon={fileText} className="about">
      <ScrollArea windowId="about" label="About me">
        <div className="about__canvas">
          <div className="intro">
            <Reveal as="p" className="intro__roles">DESIGNER / MAKER / CURIOUS HUMAN</Reveal>

            <div className="intro__labels">
              <Reveal as="p" className="intro__hello" delay={100}>Hi! I’m</Reveal>
            </div>

            <Reveal as="h1" className="name" aria-label="Lily Bai" delay={250}>
              <span className="name__slot name__slot--first" aria-hidden="true">
                <span className="name__clip name__clip--first">Lily</span>
              </span>
              <span className="name__slot name__slot--last" aria-hidden="true">
                <span className="name__clip name__clip--last">
                  <span className="name__last-text">Bai</span>
                </span>
              </span>
            </Reveal>

            <Reveal as="p" className="intro__program" delay={400}>
              Systems Design Engineering @ UWaterloo
            </Reveal>
            <Reveal as="p" className="intro__tagline" delay={550}>
              ... and I’m interested in all things software and design!
            </Reveal>
          </div>

          <SeekingTag />

          <Reveal className="about__heading marker" fade={false} delay={700}>
            <h2 className="about__heading-text reveal-child">About me</h2>
          </Reveal>

          <Snapshot
            className="snapshot-slot--one"
            photo={photoMe}
            alt="photo"
            delay={850}
          />

          <Reveal className="bio" delay={1000}>
            <p className="bio__lead">At heart, I’m someone who loves to create things.</p>
            <p>
              Growing up, I found that outlet in art; from acrylic painting to clay sculptures, art taught me
              to think creatively, try things even when it meant failing, and keep iterating until something
              felt right. That same curiosity shapes the way I approach engineering today.
            </p>
          </Reveal>

          <Reveal className="impact" delay={1150}>
            <p className="impact__title">
              <span className="marker">I’m passionate about making a meaningful impact.</span>
            </p>
            <p>
              A year ago, I worked as a Software Engineering Intern at PointClickCare, a healthcare software
              company building platforms for vulnerable communities. Seeing the impact that their work made
              reinforced what matters most to me: driving meaningful change.
            </p>
          </Reveal>

          <Reveal as="p" className="story">
            Last summer, I carried that passion into a data research internship at Sunnybrook Research
            Institute, where my days were filled with reformatting, analyzing, and visualizing data to support
            investigation on mutation patterns in breast cancer patients.
          </Reveal>

          <Snapshot
            className="snapshot-slot--two"
            photo={photoSunnybrook}
            alt="Sunnybrook Health Sciences Centre"
            caption="August 2026, Sunnybrook"
          />

          <Reveal as="p" className="outro">
            I’m always looking for new things to build and people to build them with. Reach out if you’d like
            to connect!
          </Reveal>
        </div>
      </ScrollArea>
    </WindowFrame>
  )
}
