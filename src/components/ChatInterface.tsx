export default function ChatInterface() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center px-8 py-12 bg-white">
      <div className="text-center space-y-8 max-w-2xl">
        {/* AI Avatar */}
        <div className="relative">
          <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-400 flex items-center justify-center shadow-lg">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-500 flex items-center justify-center">
              <span className="text-white text-2xl">M</span>
            </div>
          </div>
          <div className="absolute inset-0 w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-emerald-400/20 via-teal-400/20 to-cyan-300/20 blur-xl"></div>
        </div>

        {/* Greeting */}
        <div className="space-y-2">
          <h1 className="text-4xl text-gray-800">
            Hallo daar,{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-rose-600 bg-clip-text text-transparent italic">
              Technicus
            </span>
          </h1>
          <p className="text-xl text-gray-600">
            <span className="italic bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
              Klaar om uw technische problemen op te lossen?
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}