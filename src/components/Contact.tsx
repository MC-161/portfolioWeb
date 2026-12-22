import { OFF_KEYBOARD, PROFILE } from '../data';
import { trackCv } from '../track';
import { Icon } from './Icon';

export default function Contact() {
  return (
    <footer className="contact" id="contact">
      <div className="contact__card aura aura--blue reveal">
        <div className="contact__main">
        <span className="pill pill--accent">Available now</span>
        <h2 className="contact__title">Hiring a graduate engineer? I’d like to hear about the role.</h2>
        <a className="contact__email" href={`mailto:${PROFILE.email}`}>{PROFILE.email}<Icon name="arrow" /></a>
        <p className="contact__links">
          <a className="btn btn--dark" href={PROFILE.cv} download onClick={() => trackCv('contact')}><Icon name="download" />Download CV</a>
          <a className="btn btn--glass" href={PROFILE.linkedin} target="_blank" rel="noreferrer"><Icon name="linkedin" />LinkedIn</a>
          <a className="btn btn--glass" href={PROFILE.github} target="_blank" rel="noreferrer"><Icon name="github" />GitHub</a>
        </p>
        </div>
        <ul className="contact__facts">
          <li><span>Looking for</span><b>Graduate roles, London</b></li>
          <li><span>Degree</span><b>First Class BSc CS</b></li>
          <li><span>Graduated</span><b>2026</b></li>
          <li><span>Last role</span><b>American Express</b></li>
        </ul>
      </div>
      <div className="contact__foot">
        <p>{OFF_KEYBOARD}</p>
        <p>© {new Date().getFullYear()} Mahfuz Chowdhury</p>
      </div>
    </footer>
  );
}
