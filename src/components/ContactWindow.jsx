import WindowFrame from './WindowFrame'
import mailDark from '../assets/mail-dark.svg'

export default function ContactWindow() {
  return (
    <WindowFrame id="contact" variant="contact" title="Contact" icon={mailDark} iconFlipped className="contact">
      {/* TODO: link Resume, LinkedIn and GitHub once the URLs are known. */}
      <p className="contact__resume">Resume ↗</p>
      <p className="contact__heading">Reach out!</p>
      <a className="contact__email" href="mailto:lily.bai@uwaterloo.ca">
        lily.bai@uwaterloo.ca ↗
      </a>
      <div className="contact__social">
        <span>LinkedIn ↗</span>
        <span>GitHub ↗</span>
      </div>
      <p className="contact__note">Always open to new opportunities!</p>
    </WindowFrame>
  )
}
