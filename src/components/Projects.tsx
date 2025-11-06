import { ExternalLink, Github, Brain, Activity, BarChart3, Cpu, Eye, Smartphone, Zap, Volume2 } from 'lucide-react';

const projects = [
  {
    title: 'Parkinson\'s VR Rehabilitation App',
    category: 'Health Tech × VR',
    description: 'Immersive VR environment designed to improve motor skills and coordination in individuals with Parkinson\'s disease. Features two-level gameplay with object placement, manipulation, and platform navigation exercises.',
    technologies: ['Unity', 'C#', 'VR', 'XR Toolkit', 'Motor Rehabilitation'],
    icon: Activity,
    gradient: 'from-emerald-500 to-teal-600',
    image: 'https://images.pexels.com/photos/3945683/pexels-photo-3945683.jpeg?auto=compress&cs=tinysrgb&w=800',
    github: 'https://github.com/Carolina-Riddick/Parkinson-App-Virtual-Reality'
  },
  {
    title: 'Motion Capture System',
    category: 'Computer Vision × Unity',
    description: 'Real-time body tracking system using MediaPipe and Python to extract 33 unique body landmarks at 306 FPS. Visualizes motion capture data as interactive spheres in Unity environment for biomechanical analysis.',
    technologies: ['MediaPipe', 'Python', 'Unity', 'C#', 'OpenCV'],
    icon: Activity,
    gradient: 'from-blue-500 to-cyan-600',
    image: 'https://images.pexels.com/photos/3759657/pexels-photo-3759657.jpeg?auto=compress&cs=tinysrgb&w=800',
    github: 'https://github.com/Carolina-Riddick/MotionCapturePythonUnity'
  },
  {
    title: '3D Hand Tracking System',
    category: 'Computer Vision × 3D Interaction',
    description: 'Advanced hand gesture tracking integrating Python OpenCV, CVZone, and Unity for real-time 3D object interaction using hand movements in a 3D environment.',
    technologies: ['Unity', 'Python', 'OpenCV', 'CVZone', 'C#'],
    icon: Eye,
    gradient: 'from-rose-500 to-pink-600',
    image: 'https://images.pexels.com/photos/3997467/pexels-photo-3997467.jpeg?auto=compress&cs=tinysrgb&w=800',
    github: 'https://github.com/Carolina-Riddick/3D-HandTracking-Unity-Python-OpenCV'
  },
  {
    title: 'fMRI Brain Analysis with GLM',
    category: 'Neuroscience × Data Science',
    description: 'Comprehensive fMRI data analysis using General Linear Model (GLM) and Default Mode Network (DMN) visualization. Analyzes brain activation patterns with statistical mapping and cluster filtering on preprocessed imaging data.',
    technologies: ['Python', 'Nilearn', 'Jupyter', 'Statistical Analysis', 'Brain Atlases'],
    icon: Brain,
    gradient: 'from-violet-500 to-purple-600',
    image: 'https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg?auto=compress&cs=tinysrgb&w=800',
    github: 'https://github.com/Carolina-Riddick/fMRI-Analysis-Using-GLM-and-DMN-Visualization'
  },
  {
    title: 'Breast Cancer Prediction Model',
    category: 'Machine Learning × Healthcare',
    description: 'Binary classification ML model using Logistic Regression for predicting breast cancer tumor classification. Includes comprehensive model evaluation, confusion matrix analysis, and feature importance visualization.',
    technologies: ['Python', 'Scikit-learn', 'Pandas', 'Matplotlib', 'Seaborn'],
    icon: Brain,
    gradient: 'from-rose-500 to-pink-600',
    image: 'https://images.pexels.com/photos/5632399/pexels-photo-5632399.jpeg?auto=compress&cs=tinysrgb&w=800',
    github: 'https://github.com/Carolina-Riddick/Predicting_Breast_Cancer_Using_Machine_Learning'
  },
  {
    title: 'Football Shot Pattern Analysis',
    category: 'Sports Data Science',
    description: 'Exploratory data analysis of football shooting behaviour using StatsBomb data. Visualizes spatial distribution of shots, analyzes shot outcomes, and identifies statistical trends in goal-scoring patterns.',
    technologies: ['Python', 'StatsBomb', 'Data Analysis', 'Visualization', 'Jupyter'],
    icon: BarChart3,
    gradient: 'from-amber-500 to-orange-600',
    image: 'https://images.pexels.com/photos/3873286/pexels-photo-3873286.jpeg?auto=compress&cs=tinysrgb&w=800',
    github: 'https://github.com/Carolina-Riddick/exploring-football-shot-patterns'
  },
  {
    title: 'Signal Denoising with Adversarial Learning',
    category: 'Biomedical Signal Processing',
    description: 'Advanced signal denoising model using adversarial learning for ECG and EEG signals. Compares results against wavelet denoising and LSTM networks, specialized for complex nonstationary biomedical signals.',
    technologies: ['Python', 'MATLAB', 'Adversarial Learning', 'Signal Processing', 'Neural Networks'],
    icon: Volume2,
    gradient: 'from-cyan-500 to-blue-600',
    image: 'https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg?auto=compress&cs=tinysrgb&w=800',
    github: 'https://github.com/Carolina-Riddick/Denoise-Signals-with-Adversarial-Learning-Denoiser-Model'
  },
  {
    title: 'Brain MRI Segmentation - Python',
    category: 'Medical Image Analysis',
    description: 'Python-based brain MRI segmentation and analysis using nibabel, nilearn, and scikit-image. Performs Otsu thresholding segmentation, computes brain volume measurements, and visualizes brain slices.',
    technologies: ['Python', 'nibabel', 'nilearn', 'scikit-image', 'Medical Imaging'],
    icon: Brain,
    gradient: 'from-pink-500 to-rose-600',
    image: 'https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg?auto=compress&cs=tinysrgb&w=800',
    github: 'https://github.com/Carolina-Riddick/Segment-Analyze-Brain-MRI-Scan-with-Python'
  },
  {
    title: 'Brain MRI Segmentation - MATLAB',
    category: 'Medical Image Analysis',
    description: 'MATLAB-based advanced brain MRI segmentation using MONAI Label and wholeBrainSeg UNEST model. Preprocesses MRI data with MNI305 atlas registration and calculates regional brain volumes.',
    technologies: ['MATLAB', 'MONAI Label', 'Medical Imaging', 'Image Registration', 'AI'],
    icon: Brain,
    gradient: 'from-purple-500 to-pink-600',
    image: 'https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg?auto=compress&cs=tinysrgb&w=800',
    github: 'https://github.com/Carolina-Riddick/Segment-and-Analyze-Brain-MRI-Scan-Using-AI-Mathlab'
  },
  {
    title: '3D Rotation Matrices Visualization',
    category: 'Mathematics × Visualization',
    description: 'Interactive visual explanation of 3D rotation matrices demonstrating rotations around X, Y, Z axes. Includes 3D plots showing coordinate system transformations with mathematical explanations.',
    technologies: ['Python', 'Jupyter', 'Matplotlib', 'Linear Algebra', 'Visualization'],
    icon: Zap,
    gradient: 'from-indigo-500 to-blue-600',
    image: 'https://images.pexels.com/photos/3759657/pexels-photo-3759657.jpeg?auto=compress&cs=tinysrgb&w=800',
    github: 'https://github.com/Carolina-Riddick/2D-3D-Rotation-Matrices-Explained-Visually'
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-slate-900">
          Featured Projects
        </h2>
        <p className="text-center text-slate-600 mb-16 text-lg">
          Innovative solutions at the intersection of health, technology, and data
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => {
            const Icon = project.icon;

            return (
              <div
                key={project.title}
                className="group bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-slate-300 hover:shadow-2xl transition-all duration-300"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-80 group-hover:opacity-70 transition-opacity`}></div>
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-2">
                    <Icon className="w-5 h-5 text-slate-700" />
                  </div>
                </div>

                <div className="p-6">
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    {project.category}
                  </span>
                  <h3 className="text-xl font-bold mt-2 mb-3 text-slate-900 group-hover:text-emerald-600 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-600 mb-4 leading-relaxed text-sm">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 bg-slate-100 text-slate-700 text-xs rounded-lg border border-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-3 pt-4 border-t border-slate-100">
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm font-medium text-emerald-600 hover:text-emerald-700 transition-colors">
                        <Github className="w-4 h-4" />
                        Repository
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
