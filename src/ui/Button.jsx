import { Link } from 'react-router-dom';

const Button = ({ children, disabled, to, type, onClick }) => {
  const base =
    'hover:bg-yellow-400 text-sm inline-block rounded-full bg-yellow-500 font-semibold uppercase tracking-wide text-stone-800 transition-all hover:bg-yellow-300 focus:bg-yellow-300 focus:outline-none focus:ring focus:ring-yellow-300 focus:ring-offset-2 disabled:cursor-not-allowed';

  const styles = {
    primary: base + ' px-6 py-3 sm:px-4 sm:py-4',
    small: base + ' px-2 py-1 sm:px-3 sm:py-2 text-xs',
    round: base + ' px-2 py-1 sm:px-3 sm:py-2 text-md rounded-full',
    secondary:
      ' hover:bg-stone-500 text-sm inline-block rounded-full font-semibold uppercase tracking-wide text-stone-800 transition-all hover:bg-stone-300 focus:bg-stone-300 focus:outline-none focus:ring focus:ring-yellow-300 focus:ring-offset-2 disabled:cursor-not-allowed border-2 px-2 py-1 sm:px-3 sm:py-2 text-xs',
  };

  if (to)
    return (
      <Link className={styles[type]} to={to}>
        {children}
      </Link>
    );

  if (onClick)
    return (
      <button disabled={disabled} className={styles[type]} onClick={onClick}>
        {children}
      </button>
    );

  return (
    <button disabled={disabled} className={styles[type]}>
      {children}
    </button>
  );
};

export default Button;
