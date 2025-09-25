import React from 'react';
import { Code2, Database, Wrench, Users, Brain, Target } from 'lucide-react';

const Skills: React.FC = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: <Code2 className="text-blue-600" size={24} />,
      skills: [
        { name: "C/C++", level: 85 },
        { name: "Python", level: 80 },
        { name: "JavaScript", level: 90 },
        { name: "SQL", level: 75 }
      ]
    },
    {
      title: "Frameworks & Libraries",
      icon: <Database className="text-green-600" size={24} />,
      skills: [
        { name: "ReactJS", level: 85 },
        { name: "NodeJS", level: 80 },
        { name: "ExpressJS", level: 75 },
        { name: "Tailwind CSS", level: 90 }
      ]
    },
    {
      title: "Tools & Technologies",
      icon: <Wrench className="text-purple-600" size={24} />,
      skills: [
        { name: "VS Code", level: 95 },
        { name: "Jupyter Notebook", level: 80 },
        { name: "MySQL", level: 75 },
        { name: "Git & GitHub", level: 85 }
      ]
    }
  ];

  const softSkills = [
    { name: "Problem Solving", icon: <Brain className="text-orange-600" size={20} /> },
    { name: "Task Prioritization", icon: <Target className="text-red-600" size={20} /> },
    { name: "Team Collaboration", icon: <Users className="text-cyan-600" size={20} /> },
    { name: "Leadership", icon: <Target className="text-indigo-600" size={20} /> },
    { name: "Adaptability", icon: <Brain className="text-pink-600" size={20} /> },
    { name: "Active Listening", icon: <Users className="text-teal-600" size={20} /> },
    { name: "Presentation", icon: <Target className="text-yellow-600" size={20} /> },
    { name: "Continuous Learning", icon: <Brain className="text-green-600" size={20} /> }
  ];

  return (
    <section id="skills" className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          {/* Section title */}
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Skills & Expertise
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              A comprehensive overview of my technical skills and soft skills that drive my development journey.
            </p>
          </div>

          {/* Technical Skills */}
          <div className="mb-16">
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-8 text-center">
              Technical Skills
            </h3>
            <div className="grid md:grid-cols-3 gap-8">
              {skillCategories.map((category, index) => (
                <div
                  key={index}
                  className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 shadow-lg hover:shadow-xl hover-lift hover-glow transition-all duration-300 animate-fade-in-up"
                  style={{ animationDelay: `${index * 200}ms` }}
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="animate-rotate-in animation-delay-300 hover-rotate">
                      {category.icon}
                    </div>
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                      {category.title}
                    </h4>
                  </div>
                  <div className="space-y-4">
                    {category.skills.map((skill, skillIndex) => (
                      <div key={skillIndex}>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-gray-700 dark:text-gray-300 font-medium">
                            {skill.name}
                          </span>
                          <span className="text-gray-500 dark:text-gray-500 text-sm">
                            {skill.level}%
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                          <div
                            className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full animate-progress hover-glow"
                            style={{ 
                              '--progress-width': `${skill.level}%`,
                              animationDelay: `${skillIndex * 200 + index * 400}ms`
                            } as React.CSSProperties}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Soft Skills */}
          <div>
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-8 text-center">
              Soft Skills
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {softSkills.map((skill, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700 rounded-lg p-4 text-center hover:shadow-lg hover-lift hover-glow transition-all duration-300 animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex justify-center mb-3 animate-rotate-in animation-delay-300 hover-rotate">
                    {skill.icon}
                  </div>
                  <h4 className="text-sm font-medium text-gray-800 dark:text-gray-200">
                    {skill.name}
                  </h4>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Skills;