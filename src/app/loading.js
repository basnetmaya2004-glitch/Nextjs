export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="h-12 w-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>

        <h2 className="mt-4 text-2xl font-bold">
          Loading...
        </h2>

        <p className="text-gray-500">
          Please wait...
        </p>
      </div>
    </div>
  );
}