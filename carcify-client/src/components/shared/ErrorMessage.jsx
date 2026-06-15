const ErrorMessage = ({ message }) => (
  <div className="flex justify-center items-center min-h-[300px]">
    <div className="text-center">
      <p className="text-red-400 text-lg mb-2">Something went wrong</p>
      <p className="text-gray-500 text-sm">{message}</p>
    </div>
  </div>
);

export default ErrorMessage;
