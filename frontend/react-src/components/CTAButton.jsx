import React from "react";
import { Link } from "react-router-dom";

export default function CTAButton({
  to,
  href,
  children,
  variant = "primary",
  className = "",
  ...props
}) {
  const classes = `cta-button cta-${variant} ${className}`.trim();

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        <span>{children}</span>
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        <span>{children}</span>
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      <span>{children}</span>
    </button>
  );
}
