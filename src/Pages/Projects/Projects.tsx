import { FaGithub, FaExternalLinkAlt, FaCode } from 'react-icons/fa';
import { projects } from '../../data/projects';

const Projects: React.FC = () => {
  return (
    <div className="p-4 sm:p-8 text-softWhite font-poppins min-h-full flex flex-col border-r-0 lg:border-r-2 border-b-2 rounded-br-2xl border-gray-50">
      <div className="flex flex-col items-center mb-10">
        <h1 className="text-3xl sm:text-4xl font-bold text-myOrange mb-2">My Projects</h1>
        <p className="text-steelGray max-w-2xl text-center text-sm sm:text-base">
          A few things I've built. More on the way!
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <div
            key={project.title}
            className="bg-midGray border border-gray-700 rounded-2xl overflow-hidden shadow-lg flex flex-col hover:border-myOrange transition-colors duration-300"
          >
            {/* Image */}
            <div className="w-full aspect-video bg-[#1C1C1C] flex items-center justify-center overflow-hidden shrink-0">
              {project.image ? (
                <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
              ) : (
                <FaCode className="text-5xl text-steelGray" aria-hidden="true" />
              )}
            </div>

            {/* Content */}
            <div className="p-5 flex flex-col flex-1">
              <h3 className="text-lg font-semibold text-warmAmber mb-2">{project.title}</h3>
              <p className="text-steelGray text-sm mb-4 flex-1">{project.description}</p>

              {project.tags && project.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] uppercase tracking-wide bg-[#1C1C1C] text-steelGray px-2 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <div className="flex gap-4 mt-auto pt-3 border-t border-gray-700/40">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-sm text-softWhite hover:text-myOrange transition-colors duration-300"
                  >
                    <FaExternalLinkAlt aria-hidden="true" /> Live
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-sm text-softWhite hover:text-myOrange transition-colors duration-300"
                  >
                    <FaGithub aria-hidden="true" /> GitHub
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
