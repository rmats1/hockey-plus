import type { ReactNode } from "react";

type PageHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
  action?: ReactNode;
};

export function PageHeader({ eyebrow, title, description, action }: PageHeaderProps) {
  return (
    <div className="flex flex-col gap-4 sm:gap-5 xl:flex-row xl:items-end xl:justify-between">
      <div className="max-w-2xl">
        <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-electric-400 sm:text-[10px]">
          {eyebrow}
        </p>
        <h1 className="mt-2 text-2xl font-semibold tracking-[-0.035em] text-white sm:mt-3 sm:text-3xl lg:text-4xl">
          {title}
        </h1>
        <p className="mt-2 max-w-xl text-xs leading-5 text-slate-400 sm:mt-3 sm:text-sm sm:leading-6">{description}</p>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
