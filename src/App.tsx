import { useState } from 'react'
import profileImage from "./assets/profile.jpg";
import { Button } from './components/button';
import { LuGithub, LuLinkedin } from 'react-icons/lu';
import { HiOutlineMail } from 'react-icons/hi';
import { FiExternalLink } from 'react-icons/fi';
import { education, experiences, projects, skills } from './data/info';
import { Card } from './components/card';
import { Badge } from './components/badge';
import { lazy, Suspense } from "react";

const ProjectDialog = lazy(() => import("./components/projectDialog"));

function App() {
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const handleProjectClick = (index: number) => {
    setSelectedProject(index);
    setCurrentImageIndex(0);
  };

  const handleCloseDialog = () => {
    setSelectedProject(null);
    setCurrentImageIndex(0);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/20">
      {/* Profile Section */}
      <section className="container mx-auto px-4 py-16 md:py-28">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto space-y-8 animate-in fade-in duration-700">
          <img
            src={profileImage}
            alt="Profile"
            className="w-32 h-32 rounded-full object-cover shadow-lg ring-4 ring-background"
          />
          <div className="space-y-4">
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
              Hello, I'm <span className="text-accent">Hugo Ruiz</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground font-light max-w-2xl">
              
            </p>
          </div>
          <div className="flex gap-4">
            <Button variant="default" size="lg" className="gap-2" asChild>
              <a href="mailto:hugo.ruiz.pz@gmail.com">
                <HiOutlineMail className="w-4.5 h-4.5" />
                Get in Touch
              </a>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href="#projects">View Work</a>
            </Button>
          </div>
          <div className="flex gap-4 pt-4">
            <a
              href="https://github.com/hugoruiz00"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-accent transition-colors"
            >
              <LuGithub className="w-6 h-6" />
            </a>
            <a
              href="https://www.linkedin.com/in/hugo-ruiz-388193214/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-accent transition-colors"
            >
              <LuLinkedin className="w-6 h-6" />
            </a>
            <a
              href="mailto:hugo.ruiz.pz@gmail.com"
              className="text-muted-foreground hover:text-accent transition-colors"
            >
              <HiOutlineMail className="w-6.5 h-6.5" />
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto space-y-6">
          <h2 className="text-3xl font-bold">About Me</h2>
          <div className="prose prose-lg text-muted-foreground">
            <p>
              I am a software engineer with over 3 years of experience building APIs, system architectures, and web and mobile applications using PHP, Laravel, Node, React Native, MySQL and Servers.
            </p>
            <p>
              I have also developed personal projects that address real world needs, reaching a user base of several hundred people.  
            </p>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-3xl mx-auto space-y-12">
          <h2 className="text-3xl font-bold">Experience</h2>
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                <div className="space-y-2">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                    <h3 className="text-xl font-semibold">{exp.title}</h3>
                    <span className="text-sm text-muted-foreground">{exp.period}</span>
                  </div>
                  <p className="text-accent font-medium">{exp.company}</p>
                  {exp.description.map((description, idx) => (
                    <p key={idx} className="text-muted-foreground">{description}</p>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section className="container mx-auto px-4 pb-16 bg-gradient-to-b from-transparent to-secondary/30">
        <div className="max-w-3xl mx-auto space-y-12">
          <h2 className="text-3xl font-bold">Education</h2>
          <div className="space-y-8">
            {education.map((edu, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                <div className="space-y-2">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                    <h3 className="text-xl font-semibold">{edu.degree}</h3>
                    <span className="text-sm text-muted-foreground">{edu.period}</span>
                  </div>
                  <p className="text-accent font-medium">{edu.university}</p>
                  <p className="text-muted-foreground">{edu.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto space-y-12">
          <h2 className="text-3xl font-bold">Projects</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <Card 
                key={index} 
                className="overflow-hidden hover:shadow-lg transition-all hover:-translate-y-1 group cursor-pointer"
                onClick={() => handleProjectClick(index)}
              >
                <img 
                  src={project.images[0]} 
                  loading="lazy"
                  alt={project.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6 space-y-4">
                  <div className="flex items-start justify-between">
                    <h3 className="text-xl font-semibold group-hover:text-accent transition-colors">
                      {project.title}
                    </h3>
                    <FiExternalLink className="w-5 h-5 text-muted-foreground group-hover:text-accent transition-colors" />
                  </div>
                  <p className="text-muted-foreground">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, tagIndex) => (
                      <Badge key={tagIndex} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Project Details Dialog */}
      {selectedProject !== null && (
        <Suspense fallback={null}>
          <ProjectDialog
            project={projects[selectedProject]}
            currentImageIndex={currentImageIndex}
            setCurrentImageIndex={setCurrentImageIndex}
            onClose={handleCloseDialog}
          />
        </Suspense>
      )}
      
      {/* Skills Section */}
      <section className="container mx-auto px-4 pb-20 bg-gradient-to-b from-transparent to-secondary/30">
        <div className="max-w-6xl mx-auto space-y-12">
          <h2 className="text-3xl font-bold">Skills</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category} className="space-y-4">
                <h3 className="text-lg font-semibold text-accent">{category}</h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill, index) => (
                    <Badge key={index} variant="outline" className="text-sm">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


    </div>
  )
}

export default App

