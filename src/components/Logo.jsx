import header from '../assets/logo-header.svg';
import footer from '../assets/logo-footer.svg';

export default function Logo({ variant = 'header' }) {
  return (
    <img
      className="logo"
      src={variant === 'footer' ? footer : header}
      alt="Digital Store"
      width="253"
      height="44"
    />
  );
}
