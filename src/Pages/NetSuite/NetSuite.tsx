import { FaCertificate } from 'react-icons/fa';
import SkillGrid from '../../Components/SkillGrid/SkillGrid';
import { netSuiteSkills } from '../../data/skills';
import { certifications } from '../../data/certifications';

const NetSuite: React.FC = () => {
  return (
    <section className="w-full min-h-full py-8 px-4 sm:px-6 border-r-0 lg:border-r-2 border-b-2 rounded-br-2xl border-gray-50">
      <h2 className="text-3xl font-bold text-white mb-8 text-center">
        <span aria-hidden="true">🧡</span> NetSuite
      </h2>

      {certifications.length > 0 && (
        <div className="bg-midGray border border-myOrange shadow-lg rounded-2xl p-6 mb-6">
          <h3 className="text-xl font-semibold text-orange-400 mb-4">Certifications</h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {certifications.map((cert) => (
              <li key={cert.name} className="flex items-start gap-3">
                <FaCertificate className="text-myOrange text-2xl shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-white font-semibold">{cert.name}</p>
                  <p className="text-steelGray text-sm">
                    {cert.issuer}
                    {cert.date && ` · ${cert.date}`}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      <SkillGrid groups={netSuiteSkills} />
    </section>
  );
};

export default NetSuite;
