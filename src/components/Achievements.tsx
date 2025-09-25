import React from 'react';
import { Award, BookOpen, Cloud, Trophy } from 'lucide-react';

const Achievements: React.FC = () => {
  const achievements = [
    {
      title: "AWS APAC Solutions Architecture Virtual Experience",
      organization: "Forage",
      description: "Completed comprehensive virtual experience program focusing on AWS cloud solutions architecture and best practices.",
      icon: <Cloud className="text-orange-600" size={24} />,
      category: "Cloud Computing",
      year: "2024"
    },
    {
      title: "JavaScript Certification",
      organization: "Infosys SpringBoard",
      description: "Successfully completed JavaScript programming course covering modern ES6+ features, DOM manipulation, and asynchronous programming.",
      icon: <BookOpen className="text-yellow-600" size={24} />,
      category: "Programming",
      year: "2024"
    },
    {
      title: "Programming Fundamentals Using Python Part-1 & 2",
      organization: "Certification Program",
      description: "Comprehensive certification covering Python basics, data structures, algorithms, and object-oriented programming concepts.",
      icon: <Award className="text-blue-600" size={24} />,
      category: "Programming",
      year: "2023"
    },
    {
      title: "Academic Excellence",
      organization: "Pranveer Singh Institute of Technology",
  description: "Maintaining a strong CGPA of 8.14 in Computer Science and Engineering (AI) program.",
      icon: <Trophy className="text-green-600" size={24} />,
      category: "Academic",
      year: "Ongoing"
    },
    {
      title: "High School Academic Achievement",
      organization: "Bright Angels Intermediate College",
      description: "Achieved 87.0% aggregate in High School examinations, demonstrating consistent academic performance.",
      icon: <Award className="text-purple-600" size={24} />,
      category: "Academic",
      year: "2021"
    },
    {
      title: "Intermediate Academic Excellence",
      organization: "Bright Angels Intermediate College",
      description: "Secured 85.0% aggregate in Intermediate examinations, maintaining high academic standards.",
      icon: <Trophy className="text-indigo-600" size={24} />,
      category: "Academic",
      year: "2019"
    }
  ];

  const stats = [
  { number: "8.14", label: "Current CGPA", suffix: "/10" },
    { number: "6+", label: "Projects", suffix: "" },
    { number: "3+", label: "Certifications", suffix: "" },
    { number: "85%+", label: "Academic Average", suffix: "" }
  ];

  return (
    <section id="achievements" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          {/* Section title */}
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Achievements & Certifications
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Recognition of my dedication to learning, academic excellence, and professional development in technology.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center bg-white dark:bg-gray-900 rounded-lg p-6 shadow-lg hover:shadow-xl hover-lift hover-glow transition-all duration-300 animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2 animate-scale-in animation-delay-300">
                  {stat.number}
                  <span className="text-lg text-gray-500 dark:text-gray-400">{stat.suffix}</span>
                </div>
                <p className="text-gray-600 dark:text-gray-400 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Achievements grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {achievements.map((achievement, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-900 rounded-lg shadow-lg overflow-hidden hover:shadow-xl hover-lift hover-glow transition-all duration-300 animate-fade-in-up"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                {/* Achievement header */}
                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-between mb-4">
                    <div className="animate-rotate-in animation-delay-300 hover-rotate">
                      {achievement.icon}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        achievement.category === 'Cloud Computing' ? 'bg-orange-100 text-orange-800 dark:bg-orange-800 dark:text-orange-100' :
                        achievement.category === 'Programming' ? 'bg-blue-100 text-blue-800 dark:bg-blue-800 dark:text-blue-100' :
                        'bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100'
                      } animate-scale-in animation-delay-500`}>
                        {achievement.category}
                      </span>
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        {achievement.year}
                      </span>
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    {achievement.title}
                  </h3>
                  <p className="text-blue-600 dark:text-blue-400 font-medium text-sm mb-3">
                    {achievement.organization}
                  </p>
                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                    {achievement.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;