const coursework = [
  { name: 'Data Structures', tag: 'CS Core' },
  { name: 'Computer Architecture', tag: 'CS Core' },
  { name: 'Design & Analysis of Algorithms', tag: 'CS Core' },
  { name: 'Software Methodology', tag: 'CS Core' },
  { name: 'Discrete Structures II', tag: 'CS Core' },
  { name: 'Intro to Artificial Intelligence', tag: 'AI / ML' },
  { name: 'Deep Learning', tag: 'AI / ML' },
  { name: 'Intro to Data Science', tag: 'Data' },
  { name: 'Data 101', tag: 'Data' },
  { name: 'Data Management for Data Science', tag: 'Data' },
  { name: 'Principles of Info & Data Management', tag: 'Data' },
  { name: 'Survey of Probability & Statistics', tag: 'Math' },
  { name: 'Statistics II', tag: 'Math' },
  { name: 'Applied Linear Algebra', tag: 'Math' },
]

export default function About() {
  return (
    <section id="about" className="py-24 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <p className="text-accent text-sm font-semibold tracking-widest uppercase mb-3">About</p>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12">Who I am</h2>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left: Bio */}
          <div>
            <p className="text-gray-600 text-base leading-relaxed mb-6">
              I'm a Computer Science student at Rutgers University with a strong foundation in
              data science, machine learning, and full-stack development. I enjoy building things
              that solve real problems: whether that's an ML model that classifies vehicle images
              with 99% accuracy, an auction platform backed by a relational database, or analytics
              dashboards that help organizations make better decisions.
            </p>
            <p className="text-gray-600 text-base leading-relaxed">
              I've applied my skills in two internships, analyzing production data at BSRM and
              building dashboards for a nonprofit. I'm looking for roles in data science, computer
              science, or AI integration where I can work closely with data and build things that matter.
            </p>
          </div>

          {/* Right: Education + Coursework */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="mt-1 w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 text-base">Rutgers University</h3>
                  <p className="text-gray-500 text-sm mt-0.5">B.S. Computer Science · GPA 3.7</p>
                  <p className="text-gray-400 text-sm">New Brunswick, NJ · Expected Jan 2027</p>
                </div>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold text-gray-700 mb-3">Relevant Coursework</p>
              {['CS Core', 'AI / ML', 'Data', 'Math'].map((tag) => (
                <div key={tag} className="mb-3">
                  <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-2">{tag}</p>
                  <div className="flex flex-wrap gap-2">
                    {coursework.filter((c) => c.tag === tag).map((course) => (
                      <span
                        key={course.name}
                        className="text-xs px-3 py-1.5 bg-white border border-gray-200 rounded-full text-gray-600 font-medium"
                      >
                        {course.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
