import WindowFrame from './WindowFrame'
import { ArrowUpRightIcon, FileDownIcon, GitHubIcon, LinkedInIcon } from './icons'
import mailDark from '../assets/mail-dark.svg'

// The resume is any PDF in `src/assets/` with "resume" in its name (for example
// `ResumeLilyBaiNov.pdf`). To update it, replace that file. If there is none, the
// button is shown but switched off, so visitors never hit a dead link.
const pdfFiles = import.meta.glob('../assets/*.pdf', { eager: true, query: '?url', import: 'default' })
const resumeUrl = Object.entries(pdfFiles).find(([path]) => /resume/i.test(path))?.[1]

export default function ContactWindow() {
  return (
    <WindowFrame id="contact" variant="contact" title="Contact" icon={mailDark} iconFlipped className="contact">
      <div className="contact__body">
        <p className="contact__heading">Reach out!</p>

        <a className="contact__email" href="mailto:lily.bai@uwaterloo.ca">
          <span className="contact__email-text">lily.bai@uwaterloo.ca</span>
          <ArrowUpRightIcon size={16} />
        </a>

        <div className="contact__links">
          <a
            className="contact__icon-link contact__icon-link--linkedin"
            href="https://www.linkedin.com/in/lily-bai/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn (opens in a new tab)"
          >
            <LinkedInIcon size={16} />
          </a>
          <a
            className="contact__icon-link contact__icon-link--github"
            href="https://github.com/lilac2411"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub (opens in a new tab)"
          >
            <GitHubIcon size={16} />
          </a>
          {resumeUrl ? (
            <a
              className="contact__resume"
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="resume.pdf (opens in a new tab)"
            >
              <FileDownIcon size={16} />
              resume.pdf
            </a>
          ) : (
            <span className="contact__resume" aria-disabled="true" title="Coming soon">
              <FileDownIcon size={16} />
              resume.pdf
            </span>
          )}
        </div>

        <p className="contact__note">Always open to new opportunities!</p>
      </div>
    </WindowFrame>
  )
}
