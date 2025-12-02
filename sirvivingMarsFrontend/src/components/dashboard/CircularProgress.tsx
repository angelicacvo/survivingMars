interface CircularProgressProps {
  value: number;
  size?: number;
  strokeWidth?: number;
  status: 'normal' | 'low' | 'critical';
}

export function CircularProgress({ 
  value, 
  size = 100, 
  strokeWidth = 8,
  status 
}: CircularProgressProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (value / 100) * circumference;

  const getStatusColor = () => {
    switch (status) {
      case 'critical': return 'stroke-destructive';
      case 'low': return 'stroke-warning';
      default: return 'stroke-success';
    }
  };

  const getGlowColor = () => {
    switch (status) {
      case 'critical': return 'drop-shadow-[0_0_8px_hsl(var(--destructive))]';
      case 'low': return 'drop-shadow-[0_0_8px_hsl(var(--warning))]';
      default: return 'drop-shadow-[0_0_8px_hsl(var(--success))]';
    }
  };

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg
        className={`transform -rotate-90 ${getGlowColor()}`}
        width={size}
        height={size}
      >
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="hsl(var(--muted))"
          strokeWidth={strokeWidth}
        />
        {/* Progress circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          className={`${getStatusColor()} transition-all duration-500`}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-lg font-bold text-foreground">
          {Math.round(value)}%
        </span>
      </div>
    </div>
  );
}
