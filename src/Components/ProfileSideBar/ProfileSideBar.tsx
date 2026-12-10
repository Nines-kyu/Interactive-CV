import photo from '../../assets/Navi_Rosca_formal.jpg';
import { MdEmail, MdLocationOn, MdWork, MdSchool } from 'react-icons/md';
import { profile, education, socialLinks, techStack } from '../../data/profile';
import { FaCertificate } from 'react-icons/fa';
import { experience } from '../../data/experience';
import { certifications } from '../../data/certifications';

const ProfileSideBar: React.FC = () => {
  return (
    <div className="flex flex-col items-center p-4 w-full min-h-full bg-[#2B2B2B] shadow-xl rounded-2xl">
      <div className="w-32 h-32 sm:w-40 sm:h-40 relative rounded-full overflow-hidden border-4 border-myOrange shadow-lg shrink-0">
        <img
          src={photo}
          alt={profile.name}
          className="absolute inset-0 w-full h-full object-cover scale-105 -translate-x-0"
        />
      </div>

      {/* Name & Title */}
      <h2 className="mt-2 text-lg sm:text-xl font-bold text-softWhite">{profile.name}</h2>
      <p className="text-steelGray text-xs sm:text-sm">{profile.title}</p>

      {/* Contact Info */}
      <div className="mt-3 text-xs sm:text-sm space-y-2 w-full text-left text-softWhite break-words">
        <div className="flex items-center gap-2">
          <MdEmail className="text-vividOrange text-lg" aria-hidden="true" />
          <span>{profile.email}</span>
        </div>
        <div className="flex items-center gap-2">
          <MdLocationOn className="text-warmAmber text-lg" aria-hidden="true" />
          <span>{profile.location}</span>
        </div>
      </div>

      <hr className="my-3 w-full border-gray-700/40" />

      {/* Education */}
      <div className="w-full text-left text-xs sm:text-sm text-softWhite">
        <h3 className="uppercase text-[10px] sm:text-xs tracking-wide font-semibold text-steelGray flex items-center gap-2 mb-1">
          <MdSchool className="text-indigo-500" aria-hidden="true" /> Education
        </h3>
        <p className="pl-1">{education.degree}</p>
        <p className="text-[10px] sm:text-xs pl-1 text-steelGray">Graduated {education.graduated}</p>
      </div>

      <hr className="my-3 w-full border-gray-700/40" />

      {/* Experience */}
      <div className="w-full text-left text-xs sm:text-sm text-softWhite">
        <h3 className="uppercase text-[10px] sm:text-xs tracking-wide font-semibold text-steelGray flex items-center gap-2 mb-1">
          <MdWork className="text-yellow-500" aria-hidden="true" /> Experience
        </h3>
        {experience.map((job) => (
          <div key={`${job.role}-${job.start}`} className="mb-2 last:mb-0">
            <p className="pl-1">
              {job.role}, {job.company}
            </p>
            <p className="text-[10px] sm:text-xs pl-1 text-steelGray">
              {job.start} – {job.end}
              {job.location && ` · ${job.location}`}
            </p>
          </div>
        ))}
      </div>

      {certifications.length > 0 && (
        <>
          <hr className="my-3 w-full border-gray-700/40" />

          {/* Certifications */}
          <div className="w-full text-left text-xs sm:text-sm text-softWhite">
            <h3 className="uppercase text-[10px] sm:text-xs tracking-wide font-semibold text-steelGray flex items-center gap-2 mb-1">
              <FaCertificate className="text-myOrange" aria-hidden="true" /> Certifications
            </h3>
            <ul>
              {certifications.map((cert) => (
                <li key={cert.name} className="mb-2 last:mb-0">
                  <p className="pl-1">{cert.name}</p>
                  {cert.date && <p className="text-[10px] sm:text-xs pl-1 text-steelGray">{cert.date}</p>}
                </li>
              ))}
            </ul>
          </div>
        </>
      )}

      <hr className="my-3 w-full border-gray-700/40" />

      {/* Social Links */}
      <div className="w-full text-center text-xs sm:text-sm text-softWhite">
        <h3 className="uppercase text-[10px] sm:text-xs tracking-wide font-semibold text-steelGray mb-3">Connect</h3>
        <div className="flex gap-4 justify-center text-lg sm:text-xl">
          {socialLinks.map(({ label, href, Icon, hoverClass }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${profile.name} on ${label} (opens in a new tab)`}
            >
              <Icon className={`text-softWhite ${hoverClass}`} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>

      <hr className="my-3 w-full border-gray-700/40" />

      {/* Tech Stack */}
      <div className="text-center">
        <h3 className="uppercase text-[10px] sm:text-xs tracking-wide font-semibold text-steelGray mb-3">Tech Stack</h3>
        <ul className="flex flex-wrap gap-3 justify-center text-2xl sm:text-3xl text-softWhite" aria-label="Tech stack">
          {techStack.map(({ label, Icon, colorClass }) => (
            <li key={label}>
              <Icon className={colorClass} role="img" aria-label={label} title={label} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ProfileSideBar;
