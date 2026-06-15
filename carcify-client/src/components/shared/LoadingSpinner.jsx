const LoadingSpinner = ({ fullScreen = false }) => {
  if (fullScreen) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-car-gray">
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 border-4 border-car-border border-t-primary rounded-full animate-spin" />
          <p className="text-car-muted text-sm">Loading...</p>
        </div>
      </div>
    );
  }
  return (
    <div className="flex justify-center items-center min-h-[300px]">
      <div className="w-10 h-10 border-4 border-car-border border-t-primary rounded-full animate-spin" />
    </div>
  );
};

export default LoadingSpinner;
