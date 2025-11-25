import { Link, useNavigate } from 'react-router-dom';

const LinkButton = ({ children, to }) => {
  const navigate = useNavigate();

  if (to === '-1')
    return (
      <button
        className="text-sm text-blue-600 hover:text-blue-900"
        onClick={() => navigate(-1)}
      >
        {children}
      </button>
    );

  return (
    <Link className="text-sm text-blue-600 hover:text-blue-900" to={to}>
      {children}
    </Link>
  );
};

export default LinkButton;
