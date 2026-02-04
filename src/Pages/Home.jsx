import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-600 text-white">

      {/* ===== TOP NAVBAR ===== */}
      <header className="flex justify-between items-center px-10 py-5 bg-black/30 backdrop-blur-md">
        <h1 className="text-3xl font-extrabold tracking-wide">
          🎬 MovieBooking
        </h1>

        <div className="flex gap-4">
          <Link
            to="/login"
            className="px-5 py-2 rounded-full bg-white text-black font-semibold hover:bg-gray-200"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="px-5 py-2 rounded-full bg-yellow-400 text-black font-semibold hover:bg-yellow-300"
          >
            Sign Up
          </Link>
        </div>
      </header>

      {/* ===== MAIN CONTENT ===== */}
      <main className="grid grid-cols-1 md:grid-cols-2 gap-12 px-12 py-16 items-center">

        {/* LEFT SIDE (TEXT + CTA) */}
        <div>
          <h2 className="text-5xl font-extrabold mb-6 leading-tight">
            Book Movies <br /> Like a Pro 🍿
          </h2>

          <p className="text-lg text-white/90 mb-8 max-w-lg">
            Explore movies, choose your seats, and enjoy a smooth, colorful booking experience built for you.
          </p>

          <Link
            to="/login"
            className="inline-block bg-black px-8 py-4 rounded-xl text-lg font-semibold hover:bg-gray-900"
          >
            Start Booking
          </Link>
        </div>

        {/* RIGHT SIDE (COLORFUL BOX GRID) */}
        <div className="grid grid-cols-2 gap-6">

          <div className="bg-red-500 rounded-2xl p-6 shadow-xl">
            <h3 className="text-xl font-bold mb-2">🎥 Movies</h3>
            <p className="text-sm">
              Latest & trending films
            </p>
          </div>

          <div className="bg-blue-500 rounded-2xl p-6 shadow-xl">
            <h3 className="text-xl font-bold mb-2">💺 Seats</h3>
            <p className="text-sm">
              Choose your perfect seat
            </p>
          </div>

          <div className="bg-green-500 rounded-2xl p-6 shadow-xl">
            <h3 className="text-xl font-bold mb-2">💳 Payment</h3>
            <p className="text-sm">
              Secure & fast checkout
            </p>
          </div>

          <div className="bg-yellow-400 text-black rounded-2xl p-6 shadow-xl">
            <h3 className="text-xl font-bold mb-2">⭐ Experience</h3>
            <p className="text-sm">
              Smooth & modern UI
            </p>
          </div>

        </div>
      </main>

      {/* ===== FOOTER ===== */}
      <footer className="text-center py-6 bg-black/30">
        © 2026 MovieBooking • All Rights Reserved
      </footer>

    </div>
  );
};

export default Home;
