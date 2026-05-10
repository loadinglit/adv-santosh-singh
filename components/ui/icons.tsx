import * as React from "react";

type IconProps = React.SVGAttributes<SVGSVGElement>;

export function LinkedinIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14ZM8.34 18.34V10.2H5.67v8.14h2.67ZM7 9.07a1.55 1.55 0 1 0 0-3.1 1.55 1.55 0 0 0 0 3.1Zm11.34 9.27v-4.46c0-2.4-1.28-3.51-2.99-3.51-1.38 0-2 .76-2.34 1.29v-1.1h-2.6c.03.74 0 8.14 0 8.14h2.6v-4.55c0-.23.02-.47.09-.63.18-.46.61-.94 1.32-.94.93 0 1.31.71 1.31 1.75v4.37h2.61Z" />
    </svg>
  );
}
