import { FaGithub, FaExternalLinkAlt, FaCode, FaDownload } from 'react-icons/fa';
import { projects, type Project } from '../../data/projects';

const linkClass =
  'flex items-center gap-1.5 text-sm text-softWhite hover:text-myOrange transition-colors duration-300';

const ProjectImage: React.FC<{ project: Project; className?: string }> = ({ project, className = '' }) => (
  <div
    className={`bg-[#1C1C1C] flex items-center justify-center overflow-hidden shrink-0 ${className}`}
  >
    {project.image ? (
      <img
        src={project.image}
        alt={project.imageAlt ?? `${project.title} screenshot`}
        className="w-full h-full object-cover"
      />
    ) : (
      <FaCode className="text-5xl text-steelGray" aria-hidden="true" />
    )}
  </div>
);

const Tags: React.FC<{ tags?: string[] }> = ({ tags }) =>
  tags && tags.length > 0 ? (
    <ul className="flex flex-wrap gap-2 mb-4" aria-label="Technologies">
      {tags.map((tag) => (
        <li
          key={tag}
          className="text-[10px] uppercase tracking-wide bg-[#1C1C1C] text-steelGray px-2 py-1 rounded-full"
        >
          {tag}
        </li>
      ))}
    </ul>
  ) : null;

const ProjectLinks: React.FC<{ project: Project }> = ({ project }) => (
  <div className="flex flex-wrap gap-4 mt-auto pt-3 border-t border-gray-700/40">
    {project.releasesUrl && (
      <a href={project.releasesUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
        <FaDownload aria-hidden="true" /> Download / Releases
      </a>
    )}
    {project.liveUrl && (
      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
        <FaExternalLinkAlt aria-hidden="true" /> Live
      </a>
    )}
    {project.githubUrl && (
      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
        <FaGithub aria-hidden="true" /> GitHub
      </a>
    )}
  </div>
);

const cardClass =
  'bg-midGray border border-gray-700 rounded-2xl overflow-hidden shadow-lg flex hover:border-myOrange transition-colors duration-300';

const FeaturedCard: React.FC<{ project: Project }> = ({ project }) => (
  <article className={`${cardClass} flex-col ${project.image ? '' : 'lg:flex-row'} sm:col-span-2 lg:col-span-3`}>
    {project.image ? (
      // Wide app screenshot: show it whole, full width, at its natural aspect ratio.
      <img
        src={project.image}
        alt={project.imageAlt ?? `${project.title} screenshot`}
        width={project.imageWidth}
        height={project.imageHeight}
        decoding="async"
        className="w-full h-auto block bg-[#0D0D0D] border-b border-gray-700"
      />
    ) : (
      <ProjectImage project={project} className="w-full lg:w-1/3 aspect-video lg:aspect-auto" />
    )}
    <div className="p-5 sm:p-6 flex flex-col flex-1">
      <p className="text-[10px] uppercase tracking-widest text-myOrange font-semibold mb-1">Featured</p>
      <h3 className="text-2xl font-semibold text-warmAmber mb-2">{project.title}</h3>
      <p className="text-softWhite mb-4">{project.description}</p>

      {project.features && project.features.length > 0 && (
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3 mb-5">
          {project.features.map(({ label, description, Icon }) => (
            <li key={label} className="flex items-start gap-3">
              <Icon className="text-myOrange text-lg shrink-0 mt-1" aria-hidden="true" />
              <div>
                <p className="text-softWhite text-sm font-semibold">{label}</p>
                <p className="text-steelGray text-sm">{description}</p>
              </div>
            </li>
          ))}
        </ul>
      )}

      <Tags tags={project.tags} />
      <ProjectLinks project={project} />
    </div>
  </article>
);

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => (
  <article className={`${cardClass} flex-col`}>
    <ProjectImage project={project} className="w-full aspect-video" />
    <div className="p-5 flex flex-col flex-1">
      <h3 className="text-lg font-semibold text-warmAmber mb-2">{project.title}</h3>
      <p className="text-steelGray text-sm mb-4 flex-1">{project.description}</p>
      <Tags tags={project.tags} />
      <ProjectLinks project={project} />
    </div>
  </article>
);

const Projects: React.FC = () => {
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <div className="p-4 sm:p-8 text-softWhite font-poppins min-h-full flex flex-col border-r-0 lg:border-r-2 border-b-2 rounded-br-2xl border-gray-50">
      <div className="flex flex-col items-center mb-10">
        <h1 className="text-3xl sm:text-4xl font-bold text-myOrange mb-2">My Projects</h1>
        <p className="text-steelGray max-w-2xl text-center text-sm sm:text-base">
          A few things I've built. More on the way!
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {featured.map((project) => (
          <FeaturedCard key={project.title} project={project} />
        ))}
        {others.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </div>
  );
};

export default Projects;
