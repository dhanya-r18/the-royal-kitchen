export default function OrnamentDivider({ light = false, align = 'center', className = '' }) {
  const classes = [
    'ornament',
    light ? 'ornament--light' : '',
    align === 'left' ? 'ornament--left' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes} aria-hidden="true">
      <span className="ornament__line" />
      <span className="ornament__diamond" />
      <span className="ornament__line" />
    </div>
  );
}
