import { forwardRef } from "react";

export function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 13.7 10.7" aria-hidden="true">
      <path d="M0 5.35H13M8 10.35L13 5.35L8 0.35" />
    </svg>
  );
}

export function Brackets() {
  return (
    <>
      <i className="br tl" />
      <i className="br tr" />
      <i className="br bl" />
      <i className="br brr" />
    </>
  );
}

/** A value the owner still has to supply. Shows as a dashed "To add: …" box. */
export function Placeholder({ children, badge = false }) {
  return <span className={`ph${badge ? " ph--badge" : ""}`}>{children}</span>;
}

export function Wordmark({ className = "", ...rest }) {
  return (
    <a className={`wordmark ${className}`.trim()} href="#top" aria-label="D-Fitness — back to top" {...rest}>
      <span className="sq" aria-hidden="true">D</span>
      <span aria-hidden="true">-Fitness</span>
    </a>
  );
}

/** Opens in a new tab and says so to screen readers. */
export function ExternalLabel() {
  return <span className="sr-only">(opens in a new tab)</span>;
}

/**
 * The chamfered call to action. variant: solid (lime) · ghost (outline) · dark (on lime).
 * Extra props (data-reveal etc.) pass through, so it can be revealed directly.
 */
export const ChamferButton = forwardRef(function ChamferButton(
  { variant = "solid", href, external = false, children, className = "", ...rest },
  ref,
) {
  return (
    <a
      ref={ref}
      className={`btn btn--${variant} ${className}`.trim()}
      href={href}
      {...(external ? { target: "_blank", rel: "noopener" } : null)}
      {...rest}
    >
      <svg className="btn-frame" viewBox="0 0 220 52" preserveAspectRatio="none" aria-hidden="true">
        <path className="body" d="M0 0H220V43L211 52H0Z" />
        <path className="flood" d="M0 0H220V43L211 52H0Z" />
        <path className="ring" d="M0.5 0.5H219.5V42.8L210.8 51.5H0.5Z" />
      </svg>
      {children} <Arrow />
      {external ? <ExternalLabel /> : null}
    </a>
  );
});

/** Social links from site data; unfilled ones render as placeholders. */
export function SocialLinks({ socials }) {
  return socials.map(({ label, url }) =>
    url ? (
      <a key={label} href={url} target="_blank" rel="noopener">
        {label}
        <ExternalLabel />
      </a>
    ) : (
      <Placeholder key={label}>{label} link</Placeholder>
    ),
  );
}
