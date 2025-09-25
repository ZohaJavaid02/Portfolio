import React from 'react';
import { GraduationCap, Target, BookOpen } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section title */}
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              About Me
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Passionate about technology and continuous learning, I'm on a journey to become a skilled software developer.
            </p>
          </div>

          <div className="flex flex-col md:flex-row gap-12 items-start">
            {/* Left side - Personal info and education */}
            <div className="animate-fade-in-left flex-1">
              <div>
                <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
                  Hello! I'm Zoha Javaid
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                  I'm an Engineering Student specializing in Computer Science and Engineering with a focus on Artificial Intelligence. 
                  Currently pursuing my BTech at Pranveer Singh Institute of Technology with a CGPA of 8.14.
                </p>
                <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                  As an aspiring software developer, I have strong problem-solving skills and a passion for building scalable, 
                  efficient solutions. I'm committed to continuous learning, teamwork, and delivering impactful results that 
                  align with organizational goals.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Target className="text-blue-600 dark:text-blue-400" size={20} />
                    <span className="text-gray-700 dark:text-gray-300">
                      <strong>Goal:</strong> To become a skilled full-stack developer
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <BookOpen className="text-blue-600 dark:text-blue-400" size={20} />
                    <span className="text-gray-700 dark:text-gray-300">
                      <strong>Interests:</strong> Operating Systems, Software Engineering, Database Management
                    </span>
                  </div>
                </div>
              </div>
              {/* Education section below personal info */}
              <div className="mt-12">
                <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-8">
                  Educational Journey
                </h3>
                <div className="space-y-6">
                  {/* BTech */}
                  <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg border-l-4 border-blue-600 hover-lift animate-slide-in-bottom">
                    <div className="flex items-start gap-4">
                      <GraduationCap className="text-blue-600 dark:text-blue-400 mt-1 animate-rotate-in animation-delay-300" size={24} />
                      <div>
                        <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                          Bachelor of Technology
                        </h4>
                        <p className="text-blue-600 dark:text-blue-400 font-medium">
                          Computer Science and Engineering (AI)
                        </p>
                        <p className="text-gray-600 dark:text-gray-400 mt-1">
                          Pranveer Singh Institute of Technology
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">
                          Current CGPA: 8.14
                        </p>
                      </div>
                    </div>
                  </div>
                  {/* Intermediate */}
                  <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg border-l-4 border-green-600 hover-lift animate-slide-in-bottom animation-delay-200">
                    <div className="flex items-start gap-4">
                      <GraduationCap className="text-green-600 dark:text-green-400 mt-1 animate-rotate-in animation-delay-500" size={24} />
                      <div>
                        <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                          Intermediate
                        </h4>
                        <p className="text-green-600 dark:text-green-400 font-medium">
                          Bright Angels Intermediate College
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">
                          Aggregate: 85.0%
                        </p>
                      </div>
                    </div>
                  </div>
                  {/* High School */}
                  <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg border-l-4 border-purple-600 hover-lift animate-slide-in-bottom animation-delay-500">
                    <div className="flex items-start gap-4">
                      <GraduationCap className="text-purple-600 dark:text-purple-400 mt-1 animate-rotate-in animation-delay-700" size={24} />
                      <div>
                        <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                          High School
                        </h4>
                        <p className="text-purple-600 dark:text-purple-400 font-medium">
                          Bright Angels Intermediate College
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">
                          Aggregate: 87.0%
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;