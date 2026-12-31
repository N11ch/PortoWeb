export default function Logo({ className = 'w-9 h-9', isDarkMode = false }) {
  const spineDeep = isDarkMode ? '#3b76a8' : '#0e2a47';
  const midIndigo = isDarkMode ? '#5b9bd1' : '#1c4e7a';
  const skyIndigo = isDarkMode ? '#9fc7e8' : '#3d79aa';
  const foldShadow = isDarkMode ? '#071525' : '#061526';
  const vermilion = isDarkMode ? '#e65245' : '#d13b2e';

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Nicholas Kenji (NK) Logo"
    >
      {/* N: Left Vertical Origami Pillar */}
      <polygon points="6,11 11.5,9 11.5,39 6,37" fill={spineDeep} />
      {/* N: Folded Diagonal Ribbon */}
      <polygon points="6,11 11.5,9 26.5,37 21,39" fill={midIndigo} />
      {/* Subtle Crease Shadow where N meets Center Pillar */}
      <polygon points="18,31.5 21,37 21,29" fill={foldShadow} opacity="0.35" />

      {/* Shared N / K Center Origami Pillar */}
      <polygon points="21,9 26.5,11 26.5,39 21,37" fill={spineDeep} />

      {/* K: Lower Folded Leg */}
      <polygon points="26.5,24.5 31.5,23 41.5,39 35,39" fill={midIndigo} />
      {/* Fold Shadow under K Upper Wing */}
      <polygon points="26.5,24.5 31.5,23 29.5,29.5" fill={foldShadow} opacity="0.4" />

      {/* K: Upper Sweeping Wave Wing */}
      <polygon points="26.5,25 40.5,9 42,14.5 26.5,30" fill={skyIndigo} />

      {/* Vermilion Red Origami Fold Accent */}
      <polygon points="26.5,21.5 31.5,24.8 26.5,28" fill={vermilion} />
    </svg>
  );
}
