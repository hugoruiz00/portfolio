import { type Dispatch, type SetStateAction } from 'react';
import { Dialog, DialogDescription, DialogHeader, DialogTitle } from './dialog';
import { IoChevronBack, IoChevronForward } from 'react-icons/io5';
import { Button } from './button';
import { Badge } from './badge';
import { FiExternalLink } from 'react-icons/fi';
import { LuGithub } from 'react-icons/lu';

type ProjectLink = {
  link: string;
  text: string;
};

type Project = {
  title: string;
  description: string;
  detailedDescription: string;
  tags: string[];
  images: string[];
  demoLink: string;
  githubLinks?: ProjectLink[];
};

type Props = {
  project: Project;
  currentImageIndex: number;
  setCurrentImageIndex: Dispatch<SetStateAction<number>>;
  onClose: () => void;
}

export default function ProjectDialog({
  project,
  currentImageIndex,
  setCurrentImageIndex,
  onClose
}: Props) {

  const handleNextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === project.images.length - 1 ? 0 : prev + 1
    );
  }

  const handlePrevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? project.images.length - 1 : prev - 1
    );
  }

  return (
    <Dialog open onOpenChange={onClose}>
      {/* <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto"> */}
        <DialogHeader>
          <DialogTitle>{project.title}</DialogTitle>
          <DialogDescription className="sr-only">
            Detailed view of {project.title}
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* Image Slider */}
          <div className="relative group">
            <img 
              src={project.images[currentImageIndex]}
              loading="lazy"
              alt={`${project.title} - Image ${currentImageIndex + 1}`}
              className="w-full h-64 md:h-96 object-contain rounded-lg"
            />
            {project.images.length > 1 && (
              <>
                <Button
                  variant="secondary"
                  size="icon"
                  className="absolute left-2 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={handlePrevImage}
                >
                  <IoChevronBack className="h-4 w-4" />
                </Button>
                <Button
                  variant="secondary"
                  size="icon"
                  className="absolute right-2 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={handleNextImage}
                >
                  <IoChevronForward className="h-4 w-4" />
                </Button>
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                  {project.images.map((_, idx) => (
                    <button
                      key={idx}
                      className={`w-2 h-2 rounded-full transition-colors ${
                        idx === currentImageIndex ? "bg-primary" : "bg-primary/30"
                      }`}
                      onClick={(e) => {
                        e.stopPropagation();
                        setCurrentImageIndex(idx);
                      }}
                    />
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Description */}
          <div className="space-y-2">
            <h3 className="text-lg font-semibold">About this project</h3>
            <p className="text-muted-foreground leading-relaxed">
              {project.detailedDescription}
            </p>
          </div>

          {/* Technologies */}
          <div className="space-y-2">
            <h3 className="text-lg font-semibold">Technologies Used</h3>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag, tagIndex) => (
                <Badge key={tagIndex} variant="secondary">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="flex gap-4 pt-4">
            {project.demoLink && (
              <Button asChild className="gap-2">
                <a href={project.demoLink} target="_blank" rel="noopener noreferrer">
                  <FiExternalLink className="w-4 h-4" />
                  View project
                </a>
              </Button>
            )}
            {project.githubLinks && (
              project.githubLinks.map(github => (
                <Button variant="outline" asChild className="gap-2">
                  <a href={github.link} target="_blank" rel="noopener noreferrer">
                    <LuGithub className="w-4 h-4" />
                    { github.text }
                  </a>
                </Button>
              ))
            )}
          </div>
        </div>
      {/* </DialogContent> */}
    </Dialog>
  )
}
