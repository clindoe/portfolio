const achievements = [
  {
    title: "Dean's List",
    subtitle: 'Fall 2023 – Spring 2026',
    detail: '6 consecutive semesters',
    description:
      'Maintained academic excellence across every semester at Rutgers University, earning a place on the Dean\'s List without interruption since Fall 2023.',
    icon: (
      <svg className="w-6 h-6 text-accent dark:text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
  },
  {
    title: 'GPA 3.7 / 4.0',
    subtitle: 'Rutgers University',
    detail: 'B.S. Computer Science',
    description:
      'Consistently strong academic performance across rigorous CS coursework including Data Structures & Algorithms, Deep Learning, Database Systems, and Intro to AI.',
    icon: (
      <svg className="w-6 h-6 text-accent dark:text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0112 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
      </svg>
    ),
  },
  {
    title: '99.05% Model Accuracy',
    subtitle: 'Vehicle Image Classifier',
    detail: 'CNN + MobileNetV2',
    description:
      'Achieved near-perfect test accuracy on a 7-class vehicle image classification task using transfer learning with MobileNetV2 on a 5,600-image dataset.',
    icon: (
      <svg className="w-6 h-6 text-accent dark:text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
  {
    title: '40% Reporting Speed Gain',
    subtitle: 'BSRM Internship',
    detail: 'Tableau Dashboards',
    description:
      'Redesigned KPI reporting dashboards at BSRM, cutting report generation time by 40% and enabling faster data-driven decisions for operations teams.',
    icon: (
      <svg className="w-6 h-6 text-accent dark:text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
]

const semesters = [
  'Fall 2023', 'Spring 2024', 'Fall 2024', 'Spring 2025', 'Fall 2025', 'Spring 2026',
]

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <p className="font-mono text-sm text-accent dark:text-teal-400 mb-3">
          <span className="text-accent/60 dark:text-teal-400/50">06.</span> Achievements
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-slate-100 mb-12">By the numbers</h2>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {achievements.map((item) => (
            <div
              key={item.title}
              className="bg-white dark:bg-slate-900/60 border border-gray-100 dark:border-white/10 rounded-xl p-6 shadow-sm dark:shadow-none flex items-start gap-4"
            >
              <div className="w-12 h-12 rounded-xl bg-accent/10 dark:bg-teal-400/10 flex items-center justify-center flex-shrink-0">
                {item.icon}
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-base font-semibold text-gray-900 dark:text-slate-100">{item.title}</h3>
                  <span className="font-mono text-xs px-2 py-0.5 bg-accent/10 dark:bg-teal-400/10 text-accent dark:text-teal-400 rounded-full font-medium">
                    {item.detail}
                  </span>
                </div>
                <p className="text-accent dark:text-teal-400 text-sm font-medium mt-0.5">{item.subtitle}</p>
                <p className="text-gray-500 dark:text-slate-400 text-sm mt-2 leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Dean's List timeline */}
        <div className="bg-white dark:bg-slate-900/60 border border-gray-100 dark:border-white/10 rounded-xl p-6 shadow-sm dark:shadow-none">
          <h3 className="text-sm font-semibold text-gray-400 dark:text-slate-500 uppercase tracking-wider mb-4">
            Dean's List: Semester Breakdown
          </h3>
          <div className="flex flex-wrap gap-3">
            {semesters.map((s) => (
              <div
                key={s}
                className="flex items-center gap-2 px-3 py-2 bg-accent/5 dark:bg-teal-400/5 border border-accent/20 dark:border-teal-400/20 rounded-lg"
              >
                <div className="w-2 h-2 rounded-full bg-accent dark:bg-teal-400" />
                <span className="font-mono text-sm text-gray-700 dark:text-slate-300 font-medium">{s}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
