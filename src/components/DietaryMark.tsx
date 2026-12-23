import type { DietaryType } from '../data/menu';

interface DietaryMarkProps {
  dietary: DietaryType;
  size?: 'sm' | 'md';
}

function SingleSquare({ type, size }: { type: 'Veg' | 'Non-Veg'; size: 'sm' | 'md' }) {
  const isVeg = type === 'Veg';
  const boxClass = size === 'sm' ? 'h-3.5 w-3.5 rounded-[3px]' : 'h-4 w-4 rounded-[3px]';
  const dotClass = size === 'sm' ? 'h-1.5 w-1.5' : 'h-2 w-2';
  const colorBorder = isVeg ? 'border-[#15803D]' : 'border-[#B91C1C]';
  const colorDot = isVeg ? 'bg-[#15803D]' : 'bg-[#B91C1C]';

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center border-[1.5px] bg-white ${boxClass} ${colorBorder}`}
      title={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
      aria-label={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
    >
      <span className={`block rounded-full ${dotClass} ${colorDot}`} />
    </span>
  );
}

export function DietaryMark({ dietary, size = 'md' }: DietaryMarkProps) {
  if (dietary === 'Custom') {
    return (
      <span className="inline-flex shrink-0 items-center gap-1" aria-label="Available in Veg and Non-Veg">
        <SingleSquare type="Veg" size={size} />
        <SingleSquare type="Non-Veg" size={size} />
      </span>
    );
  }
  return <SingleSquare type={dietary} size={size} />;
}
