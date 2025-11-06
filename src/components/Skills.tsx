import { Database, Brain, Activity, BarChart3, Cog } from 'lucide-react';

const skillCategories = [
  {
    title: 'Software Development',
    icon: Cog,
    color: 'emerald',
    skills: [
      '.NET Core & C#',
      'React & TypeScript',
      'Docker & AWS',
      'PostgreSQL & LINQ',
      'Unity & C# (VR)',
    ]
  },
  {
    title: 'Data Science & Analytics',
    icon: BarChart3,
    color: 'blue',
    skills: [
      'Python',
      'Machine Learning',
      'Matplotlib & Seaborn',
      'MATLAB',
      'StatsBomb & Understat',
    ]
  },
  {
    title: 'Neuroscience & Health Tech',
    icon: Brain,
    color: 'rose',
    skills: [
      'Neural Data Analysis',
      'Deep Learning (Biomedical)',
      'VR Rehabilitation',
      'Bionic Prosthetics',
      'Clinical Assessment',
    ]
  },
  {
    title: 'Healthcare & Rehabilitation',
    icon: Activity,
    color: 'amber',
    skills: [
      'Neurorehabilitation (Stroke, Parkinson\'s, SCI, TBI)',
      'Orthopaedic Rehab (ACL, Joint Replacement, Sports Injury)',
      'Vestibular & Pelvic Floor Rehabilitation',
      'Respiratory System (COVID-19, COPD, Pneumonia)',
      'Motion Capture & Gait Analysis',
      'EMG Biofeedback & Myoware Sensors',
      'Manual Therapy (Dry Needling, Acupuncture, Taping)',
      'VR/AR Rehabilitation with Unity',
    ]
  },
  {
    title: 'Sports Analytics',
    icon: Database,
    color: 'teal',
    skills: [
      'Web Scraping',
      'xG & Performance Metrics',
      'Tactical Analysis',
      'Player Evaluation',
      'Match Reporting',
    ]
  },
];

const colorClasses = {
  emerald: {
    bg: 'from-emerald-50 to-teal-50',
    border: 'border-emerald-100',
    icon: 'bg-emerald-500',
    bar: 'bg-emerald-500',
    text: 'text-emerald-700'
  },
  blue: {
    bg: 'from-blue-50 to-cyan-50',
    border: 'border-blue-100',
    icon: 'bg-blue-500',
    bar: 'bg-blue-500',
    text: 'text-blue-700'
  },
  rose: {
    bg: 'from-rose-50 to-pink-50',
    border: 'border-rose-100',
    icon: 'bg-rose-500',
    bar: 'bg-rose-500',
    text: 'text-rose-700'
  },
  amber: {
    bg: 'from-amber-50 to-orange-50',
    border: 'border-amber-100',
    icon: 'bg-amber-500',
    bar: 'bg-amber-500',
    text: 'text-amber-700'
  },
  teal: {
    bg: 'from-teal-50 to-cyan-50',
    border: 'border-teal-100',
    icon: 'bg-teal-500',
    bar: 'bg-teal-500',
    text: 'text-teal-700'
  }
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-slate-900">
          Skills & Expertise
        </h2>
        <p className="text-center text-slate-600 mb-16 text-lg">
          Multidisciplinary skill set spanning healthcare, technology, and data science
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category) => {
            const Icon = category.icon;
            const colors = colorClasses[category.color as keyof typeof colorClasses];

            return (
              <div
                key={category.title}
                className={`bg-gradient-to-br ${colors.bg} p-6 rounded-2xl border ${colors.border} hover:shadow-xl transition-all`}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className={`w-12 h-12 ${colors.icon} rounded-xl flex items-center justify-center`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">{category.title}</h3>
                </div>

                <div className="space-y-3">
                  {category.skills.map((skill) => (
                    <div key={skill} className="flex items-center gap-3">
                      <div className={`w-2 h-2 ${colors.icon} rounded-full flex-shrink-0`}></div>
                      <span className="text-sm font-medium text-slate-700">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
