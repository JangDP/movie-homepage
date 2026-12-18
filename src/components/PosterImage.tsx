"use client";

import { useState } from "react";

type PosterImageProps = {
  src?: string | null;
  alt: string;
  className: string;
  placeholderClassName: string;
  placeholderText?: string;
};

/** 포스터가 없거나 주소가 깨져 로드에 실패하면 빈칸 대신 안내 문구를 보여준다. */
export function PosterImage({ src, alt, className, placeholderClassName, placeholderText = "이미지 준비중" }: PosterImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  if (!src || failedSrc === src) {
    return <div className={placeholderClassName}>{placeholderText}</div>;
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailedSrc(src)}
    />
  );
}
