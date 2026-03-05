type LogoProps = {
  variant?: 'default' | 'icon';
  size?: 'sm' | 'md' | 'lg';
};

const LOGO_SIZE = {
  sm: 36,
  md: 42,
  lg: 48,
};

const FONT_SIZE = {
  sm: 'text-2xl',
  md: 'text-3xl',
  lg: 'text-4xl'
}

const Icon = ({ size = 'md' }: { size: LogoProps['size'] }) => {
  return (
    <svg
      width={LOGO_SIZE[size]}
      xmlns="http://www.w3.org/2000/svg"
      id="Logo"
      viewBox="0 0 625.02 625.02"
    >
      <defs />
      <rect fill="var(--primary)" width="625.02" height="625.02" rx="157.4" />
      <path
        fill="white"
        d="M655.94,357.28H385.16a73.65,73.65,0,0,0-73.65,73.65v86.82c5-14.59,24-47.64,56.55-47.64H638.84a73.64,73.64,0,0,0,73.65-73.65V309.64C707.46,324.24,688.49,357.28,655.94,357.28Z"
        transform="translate(-199.49 -199.49)"
      />
      <path
        fill="white"
        d="M569.64,553.89H385.16a73.64,73.64,0,0,0-73.65,73.65v86.82c5-14.6,24-47.64,56.55-47.64H552.54a73.65,73.65,0,0,0,73.65-73.65V506.25C621.16,520.84,602.19,553.89,569.64,553.89Z"
        transform="translate(-199.49 -199.49)"
      />
    </svg>
  );
};

export const Logo = ({ variant = 'default', size = 'md' }: LogoProps) => {
  return variant === 'icon' ? (
    <Icon size={size} />
  ) : (
    <div className="flex gap-4 items-center">
      <Icon size={size} />
      <div className={`${FONT_SIZE[size]} font-bold`}>Flow</div>
    </div>
  );
};
