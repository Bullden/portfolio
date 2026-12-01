import type { SVGProps } from "react";
import type { IconName } from "@/types/content";

type IconProps = SVGProps<SVGSVGElement> & { name: IconName };

// 24x24 icons. Brand logos are filled, the rest are outlined
const paths: Record<IconName, { d: string; filled?: boolean }> = {
  github: {
    filled: true,
    d: "M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a10.9 10.9 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z",
  },
  linkedin: {
    filled: true,
    d: "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z",
  },
  telegram: { d: "M21.5 3.5 2.5 11l7 2.5m12-10-4 17-8-7m12-10-12 10v5.5l3.2-3.4" },
  mail: { d: "M3 6.75A1.75 1.75 0 0 1 4.75 5h14.5A1.75 1.75 0 0 1 21 6.75v10.5A1.75 1.75 0 0 1 19.25 19H4.75A1.75 1.75 0 0 1 3 17.25V6.75Zm.5.25 8.5 6 8.5-6" },
  "arrow-up-right": { d: "M7 17 17 7M8 7h9v9" },
  copy: { d: "M9 9h10v10H9zM5 15V5h10" },
  check: { d: "m5 12.5 4.5 4.5L19 7.5" },
  close: { d: "M6 6l12 12M18 6 6 18" },
  sun: {
    d: "M12 3v1.5m0 15V21M4.6 4.6l1.1 1.1m12.6 12.6 1.1 1.1M3 12h1.5m15 0H21M4.6 19.4l1.1-1.1M18.3 5.7l1.1-1.1M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z",
  },
  moon: { d: "M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" },
  send: { d: "M5 12h14m-6-6 6 6-6 6" },
};

export function Icon({ name, className = "size-4", ...props }: IconProps) {
  const { d, filled } = paths[name];

  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill={filled ? "currentColor" : "none"}
      stroke={filled ? "none" : "currentColor"}
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d={d} />
    </svg>
  );
}
