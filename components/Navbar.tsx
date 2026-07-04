export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-md shadow-sm z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">
        <div className="text-2xl font-bold text-blue-900">
          Ultimate Medics
        </div>

        <ul className="hidden md:flex gap-8 font-medium text-gray-700">
          <li>Home</li>
          <li>Countries</li>
          <li>Universities</li>
          <li>UMSAT</li>
          <li>Blog</li>
          <li>Contact</li>
        </ul>

        <button className="bg-blue-700 text-white px-6 py-3 rounded-full">
          Book Counselling
        </button>
      </div>
    </nav>
  );
}