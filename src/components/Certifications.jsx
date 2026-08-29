const certifications = [
  {
    title: 'Google Advanced Data Analytics Certificate',
    issuer: 'Google',
    date: '2026',
    description:
      'Professional certificate covering the full data analytics workflow: statistics, Python (Pandas, NumPy), EDA, regression, and machine learning, using the PACE framework. Capstone: Employee Attrition Prediction & Retention Strategy.',
    file: '/Google-Advanced-Data-Analytics.pdf',
  },
]

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <p className="font-mono text-sm text-accent dark:text-teal-400 mb-3">
          <span className="text-accent/60 dark:text-teal-400/50">02.</span> Certifications
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-slate-100 mb-12">Credentials</h2>

        <div className="grid md:grid-cols-2 gap-6">
          {certifications.map((cert) => (
            <div
              key={cert.title}
              className="bg-white dark:bg-slate-900/60 border border-gray-100 dark:border-white/10 rounded-xl p-6 shadow-sm dark:shadow-none flex items-start gap-4 hover:shadow-md dark:hover:border-teal-400/30 transition-all duration-200"
            >
              <div className="w-12 h-12 rounded-xl bg-accent/10 dark:bg-teal-400/10 flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-accent dark:text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="text-base font-semibold text-gray-900 dark:text-slate-100">{cert.title}</h3>
                <p className="text-accent dark:text-teal-400 text-sm font-medium mt-0.5">{cert.issuer} · {cert.date}</p>
                <p className="text-gray-500 dark:text-slate-400 text-sm mt-2 leading-relaxed">{cert.description}</p>
                <a
                  href={cert.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-accent dark:text-teal-400 hover:text-teal-700 dark:hover:text-teal-300 transition-colors duration-200 font-medium mt-4"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  View Certificate
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
