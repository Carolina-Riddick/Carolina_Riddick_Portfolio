import { Stethoscope, Code2, GraduationCap } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-slate-900">
          About Me
        </h2>
        <p className="text-center text-slate-600 mb-16 text-lg">
          A unique blend of healthcare expertise and technical innovation
        </p>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-8 rounded-2xl border border-emerald-100 hover:shadow-xl transition-shadow">
            <div className="w-14 h-14 bg-emerald-500 rounded-xl flex items-center justify-center mb-6">
              <Stethoscope className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-3 text-slate-900">Healthcare Professional</h3>
            <p className="text-slate-700 leading-relaxed">
              10 years as a Physiotherapist specializing in neurological, sport and motor rehabilitation,
              with expertise in therapeutic intervention and patient care.
            </p>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-8 rounded-2xl border border-blue-100 hover:shadow-xl transition-shadow">
            <div className="w-14 h-14 bg-blue-500 rounded-xl flex items-center justify-center mb-6">
              <Code2 className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-3 text-slate-900">Full Stack Developer</h3>
            <p className="text-slate-700 leading-relaxed">
              Building scalable applications with .NET Core, C#, React, and TypeScript.
              Experience with Docker, PostgreSQL, SQL Server, NoSQL, AWS, and creating VR experiences in Unity.
            </p>
          </div>

          <div className="bg-gradient-to-br from-rose-50 to-pink-50 p-8 rounded-2xl border border-rose-100 hover:shadow-xl transition-shadow">
            <div className="w-14 h-14 bg-rose-500 rounded-xl flex items-center justify-center mb-6">
              <GraduationCap className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-3 text-slate-900">Data Scientist</h3>
            <p className="text-slate-700 leading-relaxed">
              Master's in Big Data for Football Analytics and Diploma in Neuroscience.
              Skilled in Python, ML, MATLAB, numpy, pandas, scikit-learn, and data visualization.
            </p>
          </div>
        </div>

        <div className="bg-slate-50 rounded-2xl p-10 border border-slate-200">
          <h3 className="text-2xl font-bold mb-6 text-slate-900">Education & Specializations</h3>

          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-2 h-2 bg-emerald-500 rounded-full mt-2"></div>
              <div>
                <h4 className="font-bold text-lg text-slate-900">Master's in Big Data Applied to Professional Football (2024)</h4>
                <p className="text-slate-700 mt-2">
                  Web scraping, data analysis, and visualization using Python, StatsBomb, Understat,
                  and Matplotlib. Expertise in shot maps, pass networks, heatmaps, xG analysis, radar charts,
                  and beeswarm plots for tactical decision-making.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
              <div>
                <h4 className="font-bold text-lg text-slate-900">Diploma in Neuroscience (2024)</h4>
                <p className="text-slate-700 mt-2">
                  Machine learning, data visualization, Python, MATLAB, and deep learning
                  applied to biomedical and brain data analysis. Focus on neural patterns and
                  computational neuroscience.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-2 h-2 bg-violet-500 rounded-full mt-2"></div>
              <div>
                <h4 className="font-bold text-lg text-slate-900">Associate Degree in Computer Science (2022)</h4>
                <p className="text-slate-700 mt-2">
                  Foundation in software development, algorithms, data structures, and programming
                  fundamentals. Transitioned from healthcare to technology with focus on building
                  scalable applications and solving complex technical challenges.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-2 h-2 bg-rose-500 rounded-full mt-2"></div>
              <div>
                <h4 className="font-bold text-lg text-slate-900">Physiotherapy Degree</h4>
                <p className="text-slate-700 mt-2">
                  10+ years of clinical experience in neurological rehabilitation, motor recovery,
                  and therapeutic interventions. Specialized in integrating technology with
                  rehabilitation protocols.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
