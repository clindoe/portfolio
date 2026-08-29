const experiences = [
  {
    role: 'Data Analytics & Research Intern',
    company: 'Embrace Relief Foundation',
    period: 'May 2025 – Aug 2025',
    type: 'Nonprofit / Analytics',
    bullets: [
      'Built interactive dashboards using Python and Tableau to visualize KPIs across health, education, and relief programs; delivered insights that informed strategic resource allocation.',
      'Automated data cleaning workflows with Python, reducing manual processing effort by 30%.',
      'Conducted EDA on donor behavior and program outcomes, surfacing actionable trends for leadership.',
    ],
    tags: ['Python', 'Tableau', 'Pandas', 'EDA'],
  },
  {
    role: 'Data Science Intern',
    company: 'BSRM',
    period: 'Jun 2024 – Sep 2024',
    type: 'Manufacturing / Data Science',
    bullets: [
      'Analyzed production and logistics data using Python to uncover trends in steel output and delivery delays.',
      'Developed Tableau dashboards to track operational KPIs, improving reporting speed by 40%.',
      'Optimized material allocation models, contributing to a 10% reduction in waste.',
    ],
    tags: ['Python', 'Tableau', 'Data Analysis', 'KPIs'],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <p className="font-mono text-sm text-accent dark:text-teal-400 mb-3">
          <span className="text-accent/60 dark:text-teal-400/50">04.</span> Experience
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-slate-100 mb-12">Where I've worked</h2>

        <div className="space-y-6">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="bg-white dark:bg-slate-900/60 border border-gray-100 dark:border-white/10 rounded-xl p-6 md:p-8 shadow-sm dark:shadow-none hover:dark:border-teal-400/30 transition-colors duration-200"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-slate-100">{exp.role}</h3>
                  <p className="text-accent dark:text-teal-400 font-medium text-sm mt-0.5">{exp.company}</p>
                  <p className="text-gray-400 dark:text-slate-500 text-xs mt-0.5">{exp.type}</p>
                </div>
                <span className="font-mono text-sm text-gray-400 dark:text-slate-500 font-medium whitespace-nowrap mt-1 md:mt-0">
                  {exp.period}
                </span>
              </div>

              <ul className="space-y-2 mb-5">
                {exp.bullets.map((bullet, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-gray-600 dark:text-slate-400 text-sm leading-relaxed">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent dark:bg-teal-400 flex-shrink-0" />
                    {bullet}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {exp.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-xs px-2.5 py-1 bg-accent/10 dark:bg-teal-400/10 text-accent dark:text-teal-400 rounded-md font-medium"
                  >
                    {tag}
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
