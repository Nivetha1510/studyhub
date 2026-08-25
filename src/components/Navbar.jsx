import { Link } from "react-router-dom";
function Navbar() {
  return (
    <nav className="bg-blue-600 text-white px-6 py-4"><div className="max-w-6xl mx-auto flex justify-between items-center"><h1 className="text-2xl font-bold">          StudyHub
        </h1><div className="flex gap-6"><Link to="/">            Home
          </Link><Link to="/courses">            Courses
          </Link><Link to="/about">            About
          </Link><Link to="/contact">            Contact
          </Link></div></div></nav>  );
}
export default Navbar;