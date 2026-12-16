import React from 'react';

type BrandPhotoProps = {
  src: string;
  alt: string;
  label: string;
  accent: string;
  className?: string;
};

export function BrandPhoto({ src, alt, label, accent, className = '' }: BrandPhotoProps) {
  return (
    <figure className={`relative isolate overflow-hidden rounded-[1.75rem] border border-slate-200 bg-slate-100 shadow-[0_22px_55px_rgba(15,23,42,0.12)] ${className}`}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-[1.035]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/10 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-4 p-5 sm:p-7">
        <figcaption className="max-w-[85%] text-sm font-semibold tracking-wide text-white drop-shadow sm:text-base">
          {label}
        </figcaption>
        <span className="mb-1 h-1.5 w-12 shrink-0 rounded-full" style={{ backgroundColor: accent }} />
      </div>
    </figure>
  );
}
