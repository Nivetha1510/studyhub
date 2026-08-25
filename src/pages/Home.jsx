import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <section className="bg-blue-100 py-20">
        <div className="max-w-6xl mx-auto text-center">
          
          <h1 className="text-5xl font-bold text-blue-700">
            Learn. Build. Grow.
          </h1>

          <p className="text-xl text-gray-600 mt-5">
            Learn modern technologies with StudyHub.
          </p>

          <Link
            to="/courses"
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg mt-8"
          >
            Explore Courses
          </Link>

        </div>
      </section>
    </div>
  );
}

export default Home;