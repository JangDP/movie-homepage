import { mergeAttributes, Node } from "@tiptap/core";

export type CinescopeImageAlign = "left" | "center" | "right" | "full" | "inline";
export type CinescopeImageSize = "small" | "medium" | "large" | "full";
export type CinescopeCaptionSize = "small" | "normal" | "large";

export type CinescopeImageAttrs = {
  src: string;
  alt: string;
  caption: string; title?: string;
  align: CinescopeImageAlign;
  size: CinescopeImageSize;
  widthPx: number | null;
  heightPx: number | null;
  captionColor: string;
  captionSize: CinescopeCaptionSize;
  captionBold: boolean;
  captionItalic: boolean;
};

const sizeClass: Record<CinescopeImageSize, string> = {
  small: "cinescope-image-size-small",
  medium: "cinescope-image-size-medium",
  large: "cinescope-image-size-large",
  full: "cinescope-image-size-full",
};

const alignClass: Record<CinescopeImageAlign, string> = {
  left: "cinescope-image-align-left",
  center: "cinescope-image-align-center",
  right: "cinescope-image-align-right",
  full: "cinescope-image-align-full",
  inline: "cinescope-image-align-inline",
};

const captionSizeClass: Record<CinescopeCaptionSize, string> = {
  small: "cinescope-caption-small",
  normal: "cinescope-caption-normal",
  large: "cinescope-caption-large",
};

function boolAttribute(value: unknown) {
  return value === true || value === "true";
}

export const CinescopeImage = Node.create({
  name: "cinescopeImage",
  group: "block",
  atom: true,
  draggable: true,
  selectable: true,

  addAttributes() {
    return {
      src: {
        default: "",
        parseHTML: (element) => element.querySelector("img")?.getAttribute("src") ?? element.getAttribute("src") ?? "",
      },
      alt: {
        default: "",
        parseHTML: (element) => element.querySelector("img")?.getAttribute("alt") ?? element.getAttribute("alt") ?? "",
      },
      title: { default: "", parseHTML: (element) => element.getAttribute("data-title") ?? "" },
      caption: {
        default: "",
        parseHTML: (element) => element.querySelector("figcaption.cinescope-caption")?.textContent ?? "",
      },
      align: {
        default: "center",
        parseHTML: (element) => element.getAttribute("data-align") ?? "center",
      },
      size: {
        default: "large",
        parseHTML: (element) => element.getAttribute("data-size") ?? "large",
      },
      widthPx: {
        default: null,
        parseHTML: (element) => {
          const value = Number(element.getAttribute("data-width-px"));
          return Number.isFinite(value) && value > 0 ? value : null;
        },
      },
      heightPx: {
        default: null,
        parseHTML: (element) => {
          const value = Number(element.getAttribute("data-height-px"));
          return Number.isFinite(value) && value > 0 ? value : null;
        },
      },
      captionColor: {
        default: "#6b7280",
        parseHTML: (element) => element.getAttribute("data-caption-color") ?? "#6b7280",
      },
      captionSize: {
        default: "normal",
        parseHTML: (element) => element.getAttribute("data-caption-size") ?? "normal",
      },
      captionBold: {
        default: false,
        parseHTML: (element) => boolAttribute(element.getAttribute("data-caption-bold")),
      },
      captionItalic: {
        default: false,
        parseHTML: (element) => boolAttribute(element.getAttribute("data-caption-italic")),
      },
    };
  },


  addNodeView() {
    return ({ node, getPos, editor }) => {
      const dom = document.createElement("figure");
      dom.className = "cinescope-image " + (alignClass[node.attrs.align as CinescopeImageAlign] ?? alignClass.center);
      dom.style.position = "relative";
      dom.contentEditable = "false";
      if (node.attrs.widthPx) { dom.style.width = "min(100%, " + node.attrs.widthPx + "px)"; dom.style.maxWidth = "100%"; }
      const title = document.createElement("figcaption");
      title.className = "cinescope-image-title"; title.textContent = node.attrs.title || "";
      if (!node.attrs.title) title.style.display = "none";
      const wrap = document.createElement("div");
      wrap.style.cssText = "position:relative";
      const img = document.createElement("img");
      img.src = node.attrs.src; img.alt = node.attrs.alt || ""; img.referrerPolicy = "no-referrer"; img.draggable = false;
      img.style.width = "100%"; img.style.display = "block";
      if (node.attrs.heightPx) { img.style.height = node.attrs.heightPx + "px"; img.style.objectFit = "contain"; }
      const cap = document.createElement("figcaption"); cap.className = "cinescope-caption"; cap.textContent = node.attrs.caption || "";
      if (!node.attrs.caption) cap.style.display = "none";
      const handle = document.createElement("div");
      handle.textContent = "↘";
      handle.style.cssText = "position:absolute;right:2px;bottom:2px;width:28px;height:28px;background:#c8402a;color:#fff;display:flex;align-items:center;justify-content:center;cursor:nwse-resize;border-radius:4px;z-index:5;touch-action:none;user-select:none";
      handle.addEventListener("pointerdown", (e) => {
        e.preventDefault(); e.stopPropagation();
        const startX = e.clientX, startY = e.clientY;
        const startW = dom.offsetWidth, startH = img.offsetHeight;
        const move = (ev: PointerEvent) => {
          let w = Math.max(80, Math.round(startW + ev.clientX - startX));
          let h = Math.max(60, Math.round(startH + ev.clientY - startY));
          document.querySelectorAll(".cinescope-image img").forEach((o:any)=>{ if(o!==img){ const oh=Math.round(o.getBoundingClientRect().height); if(Math.abs(h-oh)<20) h=oh; }});
          dom.style.width = w + "px"; img.style.height = h + "px"; img.style.objectFit = "contain";
          (dom as any)._w = w; (dom as any)._h = h;
        };
        const up = () => {
          window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up);
          const pos = typeof getPos === "function" ? getPos() : null;
          if (pos != null && (dom as any)._w) editor.chain().focus().setNodeSelection(pos).updateAttributes("cinescopeImage", { widthPx: (dom as any)._w, heightPx: (dom as any)._h }).run();
        };
        window.addEventListener("pointermove", move); window.addEventListener("pointerup", up);
      });
      wrap.append(img, handle);
      dom.append(title, wrap, cap);
      return { dom, update: () => false, ignoreMutation: () => true };
    };
  },
  parseHTML() {
    return [
      {
        tag: "figure[data-cinescope-image]",
      },
      {
        tag: "img[src]",
        getAttrs: (element) => ({
          src: (element as HTMLElement).getAttribute("src"),
          alt: (element as HTMLElement).getAttribute("alt") ?? "",
        }),
      },
    ];
  },

  renderHTML({ HTMLAttributes }) {
    const attrs = HTMLAttributes as CinescopeImageAttrs;
    const captionStyle = [
      `color: ${attrs.captionColor || "#6b7280"}`,
      attrs.captionBold ? "font-weight: 700" : "",
      attrs.captionItalic ? "font-style: italic" : "",
    ]
      .filter(Boolean)
      .join("; ");

    const widthPx = Number(attrs.widthPx) > 0 ? Math.round(Number(attrs.widthPx)) : null;
    const heightPx = Number(attrs.heightPx) > 0 ? Math.round(Number(attrs.heightPx)) : null;
    const figureStyle = widthPx ? `width: min(100%, ${widthPx}px); max-width: 100%` : "";
    const imgStyle = heightPx ? `height: ${heightPx}px; object-fit: contain; width: 100%` : "";

    return [
      "figure",
      mergeAttributes({
        "data-cinescope-image": "true",
        "data-align": attrs.align,
        "data-size": attrs.size,
        "data-width-px": widthPx ? String(widthPx) : "",
        "data-height-px": heightPx ? String(heightPx) : "",
        style: figureStyle,
        "data-title": attrs.title ?? "", "data-caption-color": attrs.captionColor,
        "data-caption-size": attrs.captionSize,
        "data-caption-bold": String(Boolean(attrs.captionBold)),
        "data-caption-italic": String(Boolean(attrs.captionItalic)),
        class: [
          "cinescope-image",
          alignClass[attrs.align] ?? alignClass.center,
          sizeClass[attrs.size] ?? sizeClass.large,
        ].join(" "),
      }),
      attrs.title ? ["figcaption", { class: "cinescope-image-title" }, attrs.title] : ["figcaption", { class: "cinescope-caption cinescope-caption-empty" }, ""],
      [
        "img",
        {
          src: attrs.src,
          alt: attrs.alt,
          // 외부 포스터 주소 중에는 사이트 주소(referer)가 붙으면 차단하는 곳이 있어 붙이지 않는다.
          referrerpolicy: "no-referrer",
          loading: "lazy",
          decoding: "async",
          width: widthPx ? String(widthPx) : "1200",
          height: heightPx ? String(heightPx) : "675",
          style: imgStyle,
        },
      ],
      attrs.caption
        ? [
            "figcaption",
            {
              class: ["cinescope-caption", captionSizeClass[attrs.captionSize] ?? captionSizeClass.normal].join(" "),
              style: captionStyle,
            },
            attrs.caption,
          ]
        : ["figcaption", { class: "cinescope-caption cinescope-caption-empty" }, ""],
    ];
  },
});
