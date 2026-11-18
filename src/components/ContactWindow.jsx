import WindowFrame from './WindowFrame'
import mailDark from '../assets/mail-dark.svg'

export default function ContactWindow() {
  return (
    <WindowFrame id="contact" variant="contact" title="Contact" icon={mailDark} iconFlipped className="contact">
      {/* TODO: link Resume once the PDF is added to the project (e.g. public/resume.pdf). */}
      <p className="contact__resume">Resume ↗</p>
      <p className="contact__heading">Reach out!</p>
      <a className="contact__email" href="mailto:lily.bai@uwaterloo.ca">
        lily.bai@uwaterloo.ca ↗
      </a>
      <div className="contact__social">
        <a
          href="https://www.linkedin.com/in/lily-bai/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn (opens in a new tab)"
        >
          LinkedIn ↗
        </a>
        <a
          href="https://github.com/lilac2411"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub (opens in a new tab)"
        >
          GitHub ↗
        </a>
      </div>
      <p className="contact__note">Always open to new opportunities!</p>
    </WindowFrame>
  )
}
