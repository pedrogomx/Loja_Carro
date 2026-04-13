import React from "react";

export default function SectionHeading({ eyebrow, title, description, align = "left" }) {
  return (
    <header className={`section-heading section-${align}`} data-reveal>
      {eyebrow ? <p className="section-eyebrow">{eyebrow}</p> : null}
      <h2>{title}</h2>
      {description ? <p>{description}</p> : null}
    </header>
  );
}
