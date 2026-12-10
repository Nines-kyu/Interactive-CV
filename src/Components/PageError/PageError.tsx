import { Link } from 'react-router-dom';

const PageError: React.FC = () => {
  return (
    <div className="min-h-full flex flex-col flex-grow items-center justify-center p-6 font-poppins border-r-0 lg:border-r-2 border-b-2 rounded-br-2xl border-gray-50">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-myOrange mb-5">404</h1>
        <p className="text-xl text-softWhite mb-5">Oops! The page you're looking for doesn't exist.</p>
        <Link to="/" className="text-warmAmber hover:underline mt-4">
          Go back to the homepage
        </Link>
      </div>
    </div>
  );
};

export default PageError;
