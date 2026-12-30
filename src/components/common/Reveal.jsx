import { motion } from 'framer-motion';

const EASE_ROYAL = [0.22, 1, 0.36, 1];

export default function Reveal({
  children,
  delay = 0,
  duration = 0.72,
  y = 24,
  x = 0,
  className = '',
  as = 'div',
  once = true,
  amount = 0.16,
}) {
  const Component = motion[as] || motion.div;

  return (
    <Component
      className={className}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once, amount }}
      transition={{ duration, delay, ease: EASE_ROYAL }}
    >
      {children}
    </Component>
  );
}
