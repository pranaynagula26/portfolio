import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { tone?: "blue" | "purple" | "pink" | "cyan" };

function toneClass(tone: IconProps["tone"]) {
  switch (tone) {
    case "blue":
      return "text-[color:var(--color-accent-4)]";
    case "purple":
      return "text-[color:var(--color-accent)]";
    case "pink":
      return "text-[color:var(--color-accent-3)]";
    case "cyan":
      return "text-[color:var(--color-accent-2)]";
    default:
      return "text-[color:var(--color-foreground)]";
  }
}

export function IconCloud(props: IconProps) {
  const { tone, className = "", ...rest } = props;
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={`${toneClass(tone)} ${className}`}
      {...rest}
    >
      <path
        d="M7.5 18.5h9.1a4.4 4.4 0 0 0 .2-8.8A5.7 5.7 0 0 0 6.2 8.3 3.9 3.9 0 0 0 7.5 18.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconNodes(props: IconProps) {
  const { tone, className = "", ...rest } = props;
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`${toneClass(tone)} ${className}`} {...rest}>
      <path
        d="M7 7h10M7 17h10M12 7v10"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="7" cy="7" r="2" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="17" cy="7" r="2" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="17" r="2" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function IconBolt(props: IconProps) {
  const { tone, className = "", ...rest } = props;
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`${toneClass(tone)} ${className}`} {...rest}>
      <path
        d="M13 2 4.5 13h6l-1.5 9L19.5 11h-6L13 2Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconSpark(props: IconProps) {
  const { tone, className = "", ...rest } = props;
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`${toneClass(tone)} ${className}`} {...rest}>
      <path
        d="M12 2l1.2 4.7L18 8l-4.8 1.3L12 14l-1.2-4.7L6 8l4.8-1.3L12 2Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M5 14l.7 2.6L8.5 17 5.7 17.4 5 20l-.7-2.6L1.5 17l2.8-.4L5 14Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

