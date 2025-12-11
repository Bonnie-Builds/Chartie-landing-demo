import { ComponentProps } from "react";

const IconBase = ({ children, className, ...props }: ComponentProps<"svg">) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`w-6 h-6 drop-shadow-[0_0_10px_rgba(0,122,255,0.4)] ${className || ""}`}
    {...props}
  >
    {children}
  </svg>
);

export const Icons = {
  DataExtraction: (props: ComponentProps<"svg">) => (
    <IconBase {...props}>
      <path d="M22 3H2l8 9.46V19l4 2v-8.54L22 3z" />
      <path d="M4 3l8 10" className="opacity-50" />
      <path d="M20 3l-8 10" className="opacity-50" />
    </IconBase>
  ),
  
  Insights: (props: ComponentProps<"svg">) => (
    <IconBase {...props}>
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
      <path d="M12 9v-1" className="opacity-50" />
      <path d="M12 16v-1" className="opacity-50" />
      <path d="M9 12h-1" className="opacity-50" />
      <path d="M16 12h-1" className="opacity-50" />
    </IconBase>
  ),
  
  Workflow: (props: ComponentProps<"svg">) => (
    <IconBase {...props}>
      <circle cx="6" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <line x1="20" y1="4" x2="8.12" y2="15.88" />
      <line x1="14.47" y1="14.48" x2="20" y2="20" />
      <path d="M8.12 15.88 L20 4" className="opacity-50" />
      <circle cx="18" cy="12" r="3" />
      <path d="M6 9v6" />
      <path d="M9 12h6" />
    </IconBase>
  ),
  
  Security: (props: ComponentProps<"svg">) => (
    <IconBase {...props}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="M8 11h8" className="opacity-50" />
      <path d="M12 7v8" className="opacity-50" />
      <path d="M9 14l3-3 3 3" className="opacity-50" />
    </IconBase>
  )
};
