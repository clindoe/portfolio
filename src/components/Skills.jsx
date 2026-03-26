const skillGroups = [
  {
    category: 'Languages',
    skills: ['Python', 'Java', 'JavaScript', 'SQL', 'HTML/CSS', 'R'],
  },
  {
    category: 'Frameworks & Libraries',
    skills: ['Django', 'FastAPI', 'React', 'Node.js', 'scikit-learn', 'TensorFlow', 'Keras', 'NLTK', 'Pandas', 'NumPy'],
  },
  {
    category: 'Databases',
    skills: ['MySQL', 'PostgreSQL', 'MongoDB'],
  },
  {
    category: 'Tools & Platforms',
    skills: ['Git', 'Streamlit', 'Tableau', 'Jupyter Notebook', 'REST APIs', 'Matplotlib', 'Seaborn'],
  },
]

const stats = [
  { label: 'Internships', value: '2' },
  { label: 'Projects', value: '5+' },
  { label: 'GPA', value: '3.7' },
  { label: "Dean's List", value: '6x' },
]

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <p className="text-accent text-sm font-semibold tracking-widest uppercase mb-3">Skills</p>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">What I work with</h2>
        <p className="text-gray-500 text-base mb-12 max-w-xl">
          A snapshot of my technical toolkit, built through coursework, internships, and personal projects.
        </p>

        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-accent/5 border border-accent/10 rounded-xl p-5 text-center"
            >
              <p className="text-3xl font-bold text-accent mb-1">{stat.value}</p>
              <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Skill groups */}
        <div className="grid md:grid-cols-2 gap-6">
          {skillGroups.map((group) => (
            <div
              key={group.category}
              className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm"
            >
              <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-sm px-3 py-1.5 bg-gray-50 border border-gray-200 rounded-md text-gray-700 font-medium hover:border-accent hover:text-accent transition-colors duration-200 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
