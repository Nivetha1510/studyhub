import { Link } from "react-router-dom";

function Courses() {
  const courses = [
    {
      id: 1,
      name: "Python Full Stack",
      description: "Learn Python, Django, React and databases.",
    },
    {
      id: 2,
      name: "React Development",
      description: "Build modern web applications using React.",
    },
    {
      id: 3,
      name: "Django Development",
      description: "Create powerful backend applications using Django.",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto p-8">
      
      <h1 className="text-4xl font-bold text-center">
        Our Courses
      </h1>

      <div className="grid md:grid-cols-3 gap-6 mt-10">
        
        {courses.map((course) => (
          <div
            key={course.id}
            className="bg-white p-6 rounded-xl shadow-md"
          >
            <h2 className="text-2xl font-bold">
              {course.name}
            </h2>

            <p className="text-gray-600 mt-3">
              {course.description}
            </p>

            <Link
              to={`/course/${course.id}`}
              className="inline-block bg-blue-600 text-white px-4 py-2 rounded-lg mt-5"
            >
              View Details
            </Link>
          </div>
        ))}

      </div>
    </div>
  );
}

export default Courses;