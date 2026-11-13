import Reveal from './Reveal'
import ScrollArea from './ScrollArea'
import WindowFrame from './WindowFrame'
import arrowUpRight from '../assets/arrow-up-right-dark.svg'
import folderOpen from '../assets/folder-open-title.svg'
import { PROJECTS } from '../data/projects'

export default function ProjectsWindow() {
  return (
    <WindowFrame id="projects" variant="projects" title="Projects" icon={folderOpen} className="projects">
      <ScrollArea windowId="projects" label="Projects">
        <div className="projects__content">
          <Reveal as="h2" className="projects__heading">A few projects I’ve made</Reveal>

          <ul className="projects__grid">
            {PROJECTS.map((project, index) => (
              <Reveal as="li" className="project" key={project.name} delay={150 + index * 120}>
                {/* The picture is a second, mouse-only link to the same page. */}
                <a
                  className="project__artwork"
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  <img
                    src={project.image}
                    alt=""
                    loading="lazy"
                    style={{ objectPosition: project.imagePosition ?? 'center' }}
                  />
                </a>

                <div className="project__heading">
                  <h3 className="project__name">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.name} (opens in a new tab)`}
                    >
                      {project.name}
                    </a>
                  </h3>
                  <span className="project__meta">{project.meta}</span>
                  <img className="project__arrow" src={arrowUpRight} alt="" />
                </div>

                <ul className="project__bullets">
                  {project.bullets.map((bullet, i) => (
                    <li key={i}>{bullet}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </ul>
        </div>
      </ScrollArea>
    </WindowFrame>
  )
}
