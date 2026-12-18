import Image from "next/image";

import { tokenizeArticleContent, type ArticleImageBlock } from "@/lib/article-content";

type ArticleBodyProps = {
  content: string;
};

const alignClassName: Record<ArticleImageBlock["align"], string> = {
  left: "mr-auto max-w-[70%]",
  center: "mx-auto max-w-full",
  right: "ml-auto max-w-[70%]",
  full: "w-full",
};

function renderText(value: string, keyPrefix: string) {
  return value
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)
    .map((paragraph, index) => (
      <p key={`${keyPrefix}-${index}`} className="whitespace-pre-wrap">
        {paragraph}
      </p>
    ));
}

function ArticleImage({ block }: { block: ArticleImageBlock }) {
  return (
    <figure className={`my-8 ${alignClassName[block.align]}`}>
      <div className="relative overflow-hidden rounded-lg border border-[#e3ded2] bg-[#fffdf8]">
        <Image
          src={block.src}
          alt={block.alt}
          width={1200}
          height={675}
          sizes="(max-width: 768px) 100vw, 760px"
          className="h-auto w-full object-contain"
        />
      </div>
      {block.caption ? (
        <figcaption className="mt-2 text-center text-xs leading-5 text-[#a79e8e]">
          {block.caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

export function ArticleBody({ content }: ArticleBodyProps) {
  if (content.includes('data-cinescope-content="true"') || /<\/?(p|h1|h2|h3|h4|ul|ol|li|blockquote|img|iframe|table|hr|strong|em|u|a)\b/i.test(content)) {
    // 예전에 저장된 본문 이미지에도 referrer 차단을 피하도록 속성을 보탠다.
    const html = content.replace(/<img(?![^>]*\breferrerpolicy=)/gi, '<img referrerpolicy="no-referrer"');
    return (
      <div
        className="cinescope-rich-content text-base leading-8 text-[#3d3831]"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  const tokens = tokenizeArticleContent(content);

  return (
    <div className="space-y-5 text-base leading-8 text-[#3d3831]">
      {tokens.map((token, index) => {
        if (token.type === "image") {
          return <ArticleImage key={`image-${index}`} block={token.block} />;
        }

        return renderText(token.value, `text-${index}`);
      })}
    </div>
  );
}
