import {
  FaReact,
  FaNodeJs,
  FaJava,
  FaPython,
  FaDatabase,
  FaLaptopCode,
} from "react-icons/fa";

import {
  SiMongodb,
  SiJavascript,
} from "react-icons/si";

const categories = [
  {
    name: "React",
    icon: <FaReact size={30} />,
    color: "from-cyan-500 to-blue-500",
  },
  {
    name: "JavaScript",
    icon: <SiJavascript size={30} />,
    color: "from-yellow-400 to-orange-500",
  },
  {
    name: "Node.js",
    icon: <FaNodeJs size={30} />,
    color: "from-green-500 to-emerald-600",
  },
  {
    name: "MongoDB",
    icon: <SiMongodb size={30} />,
    color: "from-green-600 to-lime-500",
  },
  {
    name: "Java",
    icon: <FaJava size={30} />,
    color: "from-red-500 to-orange-500",
  },
  {
    name: "Python",
    icon: <FaPython size={30} />,
    color: "from-blue-500 to-indigo-600",
  },
  {
    name: "Database",
    icon: <FaDatabase size={30} />,
    color: "from-violet-500 to-purple-600",
  },
  {
    name: "Programming",
    icon: <FaLaptopCode size={30} />,
    color: "from-pink-500 to-fuchsia-600",
  },
];

function Categories() {
  return (
    <section className="mt-20">

      <div className="mb-8">

        <h2 className="text-4xl font-bold text-white">
          🏷 Browse Categories
        </h2>

        <p className="mt-2 text-slate-400">
          Explore blogs by technology and programming topics.
        </p>

      </div>

      <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">

        {categories.map((category) => (

          <div
            key={category.name}
            className="group cursor-pointer rounded-3xl border border-slate-700 bg-slate-900 p-8 text-center transition duration-300 hover:-translate-y-2 hover:border-violet-500 hover:shadow-2xl hover:shadow-violet-500/20"
          >

            <div
              className={`mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r ${category.color} text-white transition duration-300 group-hover:scale-110`}
            >
              {category.icon}
            </div>

            <h3 className="mt-5 text-xl font-semibold text-white">
              {category.name}
            </h3>

            <p className="mt-2 text-sm text-slate-400">
              Explore articles
            </p>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Categories;