export default function Badge({ children, variant = 'gold', className = '' }) {
  return <span className={`badge badge--${variant} ${className}`}>{children}</span>;
}

export function DietMark({ isVeg = true, title }) {
  return (
    <span
      className={`diet-mark ${isVeg ? '' : 'diet-mark--nonveg'}`}
      title={title || (isVeg ? 'Vegetarian' : 'Non-Vegetarian')}
      aria-label={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
    />
  );
}
