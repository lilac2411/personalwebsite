import Reveal from './Reveal'
import ScrollArea from './ScrollArea'
import WindowFrame from './WindowFrame'
import arrowUpRight from '../assets/arrow-up-right.svg'
import folderOpen from '../assets/folder-open-title.svg'
import sparkles from '../assets/sparkles.svg'

const jobs = [
  {
    company: 'Sunnybrook Research Institute',
    role: 'Data Research Intern',
    dates: 'July 2026 - Aug 2026',
    location: 'Toronto, ON',
    postUrl: 'https://lnkd.in/p/ghFbUVWj',
    bullets: [
      <>
        Built <strong>Python scripts</strong> to clean and standardize genomic data across two datasets,
        resolving formatting inconsistencies, duplicate columns, and scale differences
      </>,
      <>
        Applied PCA, UMAP, and k-means clustering to high-dimensional genomic data to identify cancer subtype
        patterns, and visualized mutation patterns across patient cohorts with <strong>Matplotlib</strong> and{' '}
        <strong>pandas</strong>
      </>,
      <>
        Maintained a specimen tracking database for 100+ tissue samples, recording its status, processing
        history, and storage locations
      </>,
    ],
  },
  {
    company: 'PointClickCare',
    role: 'Software Engineering Intern',
    dates: 'July 2025 - Aug 2025',
    location: 'Mississauga, ON',
    postUrl: 'https://lnkd.in/p/gcBCMirk',
    bullets: [
      <>
        Built a <strong>full-stack blog application</strong> with user authentication, post creation and
        management, comments, and other interactive features
      </>,
      <>
        Developed the backend with <strong>Java</strong> and <strong>Spring Boot</strong>, implementing{' '}
        <strong>RESTful APIs</strong> in an MVC structure and designing relational <strong>SQL</strong>{' '}
        databases for persistent, scalable data storage
      </>,
      <>
        Built responsive, user-friendly interfaces with <strong>React</strong> and Material UI, connecting
        them to the backend and testing endpoints with Postman
      </>,
    ],
  },
]

export default function ExperienceWindow() {
  return (
    <WindowFrame
      id="experience"
      variant="experience"
      title="Experience"
      icon={folderOpen}
      className="experience"
    >
      <ScrollArea windowId="experience" label="Work experience">
        <div className="experience__content">
          <Reveal as="h2" className="experience__heading">My work experience so far</Reveal>

          {jobs.map((job, index) => (
            <Reveal as="article" className="job" key={job.company} delay={200 + index * 150}>
              <div className="job__badge" aria-hidden="true">
                <span className="job__badge-card">
                  <img src={sparkles} alt="" />
                </span>
              </div>

              <div className="job__body">
                <h3 className="job__company">{job.company}</h3>
                <p className="job__role marker">{job.role}</p>
                <p className="job__meta">
                  {job.dates}
                  <br />
                  {job.location}
                </p>
                <ul className="job__bullets">
                  {job.bullets.map((bullet, i) => (
                    <li key={i}>{bullet}</li>
                  ))}
                </ul>
              </div>

              <a
                className="job__link"
                href={job.postUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Read my LinkedIn post about ${job.company} (opens in a new tab)`}
              >
                <img src={arrowUpRight} alt="" />
              </a>
            </Reveal>
          ))}

          <Reveal as="p" className="experience__note">currently seeking summer 2027 roles</Reveal>
        </div>
      </ScrollArea>
    </WindowFrame>
  )
}
