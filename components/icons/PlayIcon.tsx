type TPlayIconProps = {
  size?: number;
};

const PlayIcon = ({ size = 60 }: TPlayIconProps) => (
  <svg width={size} height={size} viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path
      d="M0 30C0 13.4315 13.4315 0 30 0C46.5685 0 60 13.4315 60 30C60 46.5685 46.5685 60 30 60C13.4315 60 0 46.5685 0 30Z"
      fill="#FFBB27"
    />
    <path d="M41 30L24.5 39.5263L24.5 20.4737L41 30Z" fill="#2A2A2A" />
  </svg>
);

export default PlayIcon;
