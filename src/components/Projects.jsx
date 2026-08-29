import { useState } from 'react'

const projects = [
  {
    title: 'Employee Attrition Prediction & Retention Strategy',
    description:
      'Analyzed 15,000 employee records to uncover why the company was losing 1 in 6 employees every year. Built and evaluated 4 classification models across multiple metrics, reaching 96% accuracy in identifying the key drivers of attrition. Presented retention recommendations based on the best-performing model using the PACE framework, as the capstone for the Google Advanced Data Analytics Certificate.',
    tags: ['ML', 'Python', 'scikit-learn', 'Pandas', 'EDA', 'PACE Framework'],
    category: ['ML', 'Analytics'],
    github: 'https://github.com/mdajmain/salifort-motors-attrition',
    live: null,
  },
  {
    title: 'Credit Card Fraud Analytics Pipeline',
    description:
      'Production-grade ELT pipeline on AWS processing 1.85M credit card transactions end-to-end. Medallion architecture (Bronze → Silver → Gold) using PySpark on AWS Glue, Athena SQL analytics, CloudWatch monitoring, and CloudFormation IaC. Detects fraud anomalies (0.52% fraud rate) and serves live dashboards on Streamlit and Tableau Public.',
    tags: ['AWS', 'PySpark', 'Python', 'Glue', 'Athena', 'Streamlit', 'Tableau', 'CloudFormation'],
    category: ['Analytics', 'Data Eng'],
    github: 'https://github.com/mdajmain/credit-card-transaction-analytics',
    live: 'https://credit-card-transaction-analytics.streamlit.app/',
  },
  {
    title: 'Vehicle Image Classifier',
    description:
      'CNN-based image classifier achieving 99.05% test accuracy across 7 vehicle categories using MobileNetV2 transfer learning on a 5,600-image dataset. Exposed predictions through a REST API with an interactive Streamlit dashboard.',
    tags: ['ML', 'Python', 'TensorFlow', 'Keras', 'Streamlit', 'REST API'],
    category: ['ML'],
    github: 'https://github.com/mdajmain/vehicle-image-classification',
    live: 'https://vehicle-image-classification-j7.streamlit.app/',
  },
  {
    title: 'Fake News / Spam Detection API',
    description:
      'NLP classification system with a FastAPI backend serving real-time predictions with confidence scores. Built preprocessing pipeline (tokenization, stopword removal, POS tagging, lemmatization) and compared Multinomial NB, Bernoulli NB, and Logistic Regression; selected LR + TF-IDF for best performance.',
    tags: ['ML', 'Python', 'FastAPI', 'scikit-learn', 'NLTK', 'Streamlit'],
    category: ['ML'],
    github: 'https://github.com/mdajmain/ML-classses/tree/main/FakeNewsDetection',
    live: 'https://fakenewsdetectionbyajmainadil.streamlit.app/',
  },
  {
    title: 'BuyMe – Online Auction System',
    description:
      'Full-stack role-based auction platform with buyer, seller, and customer rep roles. Built with Java Servlets and JSP, MySQL schema with JDBC PreparedStatement and manual transactions, plus session-secured role-based access control.',
    tags: ['Full-Stack', 'Java', 'JSP', 'MySQL', 'JDBC'],
    category: ['Full-Stack'],
    github: 'https://github.com/mdajmain/CS336',
    live: null,
  },
  {
    title: 'Nobel Prize Data Analysis',
    description:
      'Exploratory analysis of the Nobel Prize dataset (1901–2023) uncovering trends in gender, geography, and award categories. Answered questions like which decade had the highest ratio of US-born laureates and who was the first female winner.',
    tags: ['Analytics', 'Python', 'Pandas', 'Seaborn', 'Jupyter'],
    category: ['Analytics'],
    github: 'https://github.com/mdajmain/nobel-prize-analysis',
    live: null,
  },
  {
    title: 'Workout Tracker',
    description:
      'Full-stack web application to log and track workout sessions. Lets users record exercises, sets, reps, and weights over time to monitor progress.',
    tags: ['Full-Stack', 'JavaScript'],
    category: ['Full-Stack'],
    github: 'https://github.com/mdajmain/WorkoutTracker',
    live: 'https://workout-tracker-flame-delta.vercel.app/',
  },
]

const filters = ['All', 'ML', 'Full-Stack', 'Analytics', 'Data Eng']

export default function Projects() {
  const [active, setActive] = useState('All')

  const filtered =
    active === 'All' ? projects : projects.filter((p) => p.category.includes(active))

  return (
    <section id="projects" className="py-24 px-6 bg-gray-50 dark:bg-slate-900">
      <div className="max-w-6xl mx-auto">
        <p className="font-mono text-sm text-accent dark:text-teal-400 mb-3">
          <span className="text-accent/60 dark:text-teal-400/50">05.</span> Projects
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-slate-100 mb-4">Things I've built</h2>
        <p className="text-gray-500 dark:text-slate-400 text-base mb-8 max-w-xl">
          A mix of machine learning, data analysis, and full-stack work.
        </p>

        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2 mb-10">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`font-mono text-sm px-4 py-2 rounded-md font-medium transition-colors duration-200 ${
                active === f
                  ? 'bg-accent dark:bg-teal-400 text-white dark:text-slate-950'
                  : 'bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-slate-400 hover:bg-gray-200 dark:hover:bg-white/10'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Project cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => (
            <div
              key={project.title}
              className="bg-white dark:bg-slate-900/60 border border-gray-100 dark:border-white/10 rounded-xl p-6 shadow-sm dark:shadow-none flex flex-col justify-between hover:shadow-md dark:hover:border-teal-400/30 transition-all duration-200"
            >
              <div>
                <h3 className="text-base font-semibold text-gray-900 dark:text-slate-100 mb-2">{project.title}</h3>
                <p className="text-gray-500 dark:text-slate-400 text-sm leading-relaxed mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-xs px-2 py-1 bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded text-gray-500 dark:text-slate-400 font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-4 pt-2 border-t border-gray-50 dark:border-white/10">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-sm text-gray-500 dark:text-slate-400 hover:text-gray-900 dark:hover:text-slate-100 transition-colors duration-200 font-medium"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                    </svg>
                    Code
                  </a>
                )}
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-sm text-accent dark:text-teal-400 hover:text-teal-700 dark:hover:text-teal-300 transition-colors duration-200 font-medium"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
