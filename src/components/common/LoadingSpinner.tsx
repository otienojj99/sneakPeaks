interface LoadingSpinnerProps {
  fullScreen?: boolean;
  className?: string;
  label?: string;
}

const LoadingSpinner = ({
  fullScreen = true,
  className = "",
  label = "Loading",
}: LoadingSpinnerProps) => {
  return (
    <div
      role="status"
      aria-label={label}
      className={`flex items-center justify-center ${
        fullScreen ? "min-h-screen" : "min-h-[160px]"
      } ${className}`}
    >
      <div aria-hidden="true" className="relative h-14 w-14">
        <span className="absolute inset-0 rounded-full border-2 border-[#E5E1DC]" />
        <span className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-r-[#14151A] border-t-[#14151A]" />
        <span className="absolute inset-[9px] animate-pulse rounded-full bg-[#14151A]/10" />
      </div>
    </div>
  );
};

export default LoadingSpinner;
