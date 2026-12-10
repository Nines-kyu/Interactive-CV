import { Link } from 'react-router-dom';
import { home, profile } from '../../data/profile';
import { experience } from '../../data/experience';

const Home: React.FC = () => {
  return (
    <section className="w-full min-h-full p-6 sm:p-10 flex flex-col items-center justify-center text-center font-poppins border-r-0 lg:border-r-2 border-b-2 rounded-br-2xl border-gray-50">
      <h1 className="text-4xl sm:text-5xl font-extrabold text-softWhite mb-3">{profile.name}</h1>
      <p className="text-lg sm:text-xl font-semibold text-myOrange mb-6">
        {experience[0].role} at {experience[0].company}
      </p>
      <p className="text-steelGray text-base sm:text-lg leading-relaxed max-w-xl mb-8">{home.summary}</p>
      <div className="flex flex-col sm:flex-row gap-4">
        <Link
          to="/netsuite"
          className="px-6 py-3 rounded-full bg-myOrange text-deepSeaBlack font-semibold hover:bg-warmAmber transition-colors duration-300"
        >
          NetSuite skills
        </Link>
        <Link
          to="/projects"
          className="px-6 py-3 rounded-full border-2 border-myOrange text-softWhite font-semibold hover:border-warmAmber hover:text-warmAmber transition-colors duration-300"
        >
          Projects
        </Link>
      </div>
    </section>
  );
};

export default Home;
