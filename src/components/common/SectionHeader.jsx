import OrnamentDivider from './OrnamentDivider';
import Reveal from './Reveal';

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  dark = false,
  className = '',
}) {
  const classes = [
    'section-header',
    align === 'left' ? 'section-header--left' : '',
    dark ? 'section-header--dark' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Reveal className={classes}>
      {eyebrow && (
        <span
          className={`eyebrow ${dark ? 'eyebrow--light' : ''} ${
            align === 'left' ? 'eyebrow--left' : ''
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2 className="section-header__title">{title}</h2>
      <OrnamentDivider light={dark} align={align} />
      {subtitle && <p className="section-header__subtitle">{subtitle}</p>}
    </Reveal>
  );
}
