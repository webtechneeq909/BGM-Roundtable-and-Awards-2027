import { Link } from 'react-router-dom';

export function SmartLink({ href, children, ...rest }) {
  if (href && href.startsWith('/')) {
    return (
      <Link to={href} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <a href={href} {...rest}>
      {children}
    </a>
  );
}
