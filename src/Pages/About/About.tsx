import { about, education, profile } from '../../data/profile';
import { experience } from '../../data/experience';

const TimelineEntry: React.FC<{ title: string; dates: string; items: string[] }> = ({ title, dates, items }) => (
  <div className="relative pl-4 sm:pl-6 border-l-2 border-myOrange">
    <h3 className="font-bold">{title}</h3>
    <p className="text-steelGray text-xs sm:text-sm">{dates}</p>
    {items.length > 0 && (
      <ul className="list-disc list-inside text-softWhite text-xs sm:text-sm space-y-1">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    )}
  </div>
);

const About: React.FC = () => {
  return (
    <div className="p-4 sm:p-8 text-softWhite font-poppins min-h-full flex flex-col border-r-0 lg:border-r-2 border-b-2 rounded-br-2xl border-gray-50">
      <div className="flex flex-col mb-6 items-center text-center sm:text-left">
        <h1 className="text-2xl sm:text-3xl font-bold text-myOrange mb-2">Hi, I'm {profile.nickname}</h1>
        <p className="text-steelGray max-w-2xl text-sm sm:text-base">{about.intro}</p>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-start">
        <div>
          <h2 className="text-xl sm:text-2xl font-semibold text-warmAmber mb-4">Experience</h2>
          <div className="space-y-4">
            {experience.map((job) => (
              <TimelineEntry
                key={`${job.role}-${job.start}`}
                title={`${job.role}, ${job.company}`}
                dates={[`${job.start} – ${job.end}`, job.location].filter(Boolean).join(' · ')}
                items={job.highlights}
              />
            ))}
          </div>

          <h2 className="text-xl sm:text-2xl font-semibold text-warmAmber mt-8 mb-4">Education</h2>
          <TimelineEntry
            title={education.degree}
            dates={`Graduated ${education.graduated}`}
            items={education.details}
          />
        </div>

        <div className="flex flex-col h-full space-y-6 sm:space-y-8">
          <div>
            <h2 className="text-xl sm:text-2xl font-semibold text-warmAmber mb-4">Vision</h2>
            <p className="text-softWhite text-xs sm:text-sm leading-relaxed">{about.vision}</p>
          </div>

          <div>
            <h2 className="text-xl sm:text-2xl font-semibold text-warmAmber mb-4">Core Values</h2>
            <ul className="list-disc list-inside text-softWhite text-xs sm:text-sm space-y-1">
              {about.coreValues.map((value) => (
                <li key={value}>{value}</li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xl sm:text-2xl font-semibold text-warmAmber mb-4">My Hobbies</h2>
            <ul className="list-disc list-inside text-softWhite text-xs sm:text-sm space-y-1">
              {about.hobbies.map((hobby) => (
                <li key={hobby}>{hobby}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
