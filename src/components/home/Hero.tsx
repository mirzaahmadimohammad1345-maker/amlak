import { useReducedMotion } from '../../lib/useReducedMotion';
import { ScrollHero } from './hero/ScrollHero';
import { StaticHero } from './hero/StaticHero';

export function Hero() {
  const reducedMotion = useReducedMotion();
  return reducedMotion ? <StaticHero /> : <ScrollHero />;
}
