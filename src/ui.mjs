// The page markup, composed entirely from Set's SSR renderers. Because every
// Set element comes from `renderSet*`, updating @monospaced/set-core flows its
// markup changes straight through here — nothing is hand-copied.
//
// App-specific bits that aren't Set components (the file input, the canvas
// stage) are the only raw HTML. Dynamic attributes (aria-disabled on the
// download link) are set at runtime in main.js.

import {
  renderSetBox,
  renderSetButton,
  renderSetContainer,
  renderSetDivider,
  renderSetFieldset,
  renderSetHeading,
  renderSetInline,
  renderSetLightswitch,
  renderSetLink,
  renderSetLogo,
  renderSetMenu,
  renderSetPage,
  renderSetRadios,
  renderSetRoot,
  renderSetSidebar,
  renderSetStack,
  renderSetSurface,
  renderSetSwitch,
  renderSetText,
  SET_LIGHTSWITCH_STORAGE_KEY,
} from "@monospaced/set-core";

import { AXES } from "./axes.mjs";
import { RATIOS } from "./ratios.mjs";

function sidebar() {
  const header = renderSetBox({
    paddingBlock: "none",
    paddingInline: "sm",
    children: `<a href="/">${renderSetHeading({ size: "md", children: "Screen" })}</a>`,
  });
  const content = renderSetBox({
    background: "panel",
    paddingBlock: "md",
    paddingInline: "md",
    // Three-column grid, filled row by row: Color | Tone | Motion, then
    // Ratio | Resolution. The .controls grid (style.css) keeps the columns
    // aligned across rows.
    children: `<div class="controls">${
      renderSetRadios({
        id: "axis",
        name: "axis",
        legend: "Color",
        size: "sm",
        value: "magenta",
        radios: AXES.map(({ key, label }) => ({ label, value: key })),
      }) +
      renderSetRadios({
        id: "tone",
        name: "tone",
        legend: "Tone",
        size: "sm",
        value: "mid",
        radios: [
          { label: "Dark", value: "dark" },
          { label: "Mid", value: "mid" },
          { label: "Light", value: "light" },
        ],
      }) +
      renderSetFieldset({
        id: "motion",
        legend: "Motion",
        children: `<div style="padding-block-start: var(--set-spacing-vertical-250)">${renderSetStack(
          {
            gap: "xs",
            children:
              renderSetSwitch({
                id: "scan",
                label: "Scan",
                size: "sm",
              }) +
              renderSetSwitch({
                id: "dissolve",
                label: "Load",
                size: "sm",
                checked: true, // on by default → entrance dissolve on app load
              }),
          },
        )}</div>`,
      }) +
      renderSetRadios({
        id: "ratio",
        name: "ratio",
        legend: "Ratio",
        size: "sm",
        value: "default",
        radios: RATIOS.map(({ key, label }) => ({ label, value: key })),
      }) +
      renderSetRadios({
        id: "resolution",
        name: "resolution",
        legend: "Resolution",
        size: "sm",
        value: "1280",
        radios: [
          { label: "480", value: "480" },
          { label: "640", value: "640" },
          { label: "960", value: "960" },
          { label: "1280", value: "1280" },
          { label: "1920", value: "1920" },
          { label: "2560", value: "2560" },
        ],
      })
    }</div>`,
  });
  return renderSetSidebar({
    id: "docs-sidebar",
    aboveNotebook: "persistent",
    buttonSize: "sm",
    header,
    children: content,
  });
}

function toolbar() {
  const left = renderSetInline({
    gap: "sm",
    children:
      sidebar() +
      `<a href="/" style="display: block; margin-block: var(--set-spacing-vertical-250)">${renderSetHeading({ size: "md", children: "Screen" })}</a>`,
  });
  const choose = renderSetButton({
    appearance: "outline",
    size: "sm",
    labelVisibility: "hiddenBelowTablet",
    id: "choose",
    icon: "image",
    label: "Open",
    tone: "neutral",
  });
  const fileInput = `<input type="file" id="file" accept="image/*" />`;
  const download = renderSetMenu({
    id: "download",
    size: "sm",
    align: "end",
    triggerIcon: "download",
    triggerLabel: "Download",
    triggerLabelVisibility: "hiddenBelowTablet",
    triggerActivity: "idle",
    items: [
      { id: "png", label: "PNG / WebP" },
      { id: "svg", label: "SVG" },
    ],
  });
  const right = renderSetInline({
    gap: "xs",
    children:
      download +
      choose +
      fileInput +
      renderSetLightswitch({ appearance: "outline", size: "sm" }),
  });
  return renderSetInline({
    gap: "sm",
    justify: "between",
    children: left + right,
  });
}

function header() {
  return renderSetBox({
    background: "panel",
    paddingBlock: "none",
    paddingInline: "none",
    children: renderSetContainer({
      gutter: "narrow",
      maxInlineSize: "none",
      children: renderSetBox({
        background: "transparent",
        paddingBlock: "2xs",
        paddingInline: "none",
        children: toolbar(),
      }),
    }),
  });
}

function main() {
  return renderSetContainer({
    gutter: "narrow",
    maxInlineSize: "none",
    children: renderSetBox({
      paddingBlock: "md",
      paddingInline: "none",
      // Under the canvas: the output size (filled in by render() in main.js)
      // and a line saying what the tool is.
      children: renderSetStack({
        gap: "sm",
        children:
          `<div id="stage"></div>` +
          renderSetStack({
            gap: "none",
            children:
              renderSetText({
                as: "p",
                id: "dims",
                align: "center",
                size: "sm",
                tone: "muted",
                children: "&nbsp;",
              }) +
              renderSetText({
                as: "p",
                align: "center",
                linkVisited: false,
                size: "sm",
                children: `<a href="https://monospaced.com">Monospaced</a>'s brand image tool. Turns a photograph into a 2-level ordered-dither bitmap.`,
              }),
          }),
      }),
    }),
  });
}

function footer() {
  const divider = renderSetDivider({ tone: "subtle" });
  const logo = `<a href="https://monospaced.com" style="margin-block-end: var(--set-spacing-vertical-400)">${renderSetLogo(
    { size: "sm", tone: "neutral", variant: "graphic", label: "Monospaced" },
  )}</a>`;
  const links = renderSetInline({
    as: "ul",
    align: "end",
    gap: "sm",
    children:
      `<li>${renderSetLink({ size: "md", tone: "neutral", href: "https://github.com/monospaced/screen", label: "GitHub" })}</li>` +
      `<li>${renderSetLink({ size: "md", tone: "neutral", href: "https://monospaced.com", label: "Monospaced" })}</li>`,
  });
  return (
    divider +
    renderSetContainer({
      gutter: "narrow",
      maxInlineSize: "none",
      children: renderSetBox({
        paddingBlock: "xs",
        paddingInline: "none",
        children: renderSetInline({
          align: "end",
          gap: "xs",
          justify: "between",
          children: logo + links,
        }),
      }),
    })
  );
}

export function renderApp() {
  // Applies a persisted theme override before first paint (no flash): runs
  // inline as the root's first child, before the lightswitch runtime exists.
  const themeBootstrap = `<script>try{var t=localStorage.getItem(${JSON.stringify(
    SET_LIGHTSWITCH_STORAGE_KEY,
  )});if(t==="light"||t==="dark")document.currentScript.closest(".set").setAttribute("data-set-theme",t)}catch(e){}</script>`;
  return renderSetRoot({
    appRoot: true,
    appOverscrollBehavior: "none",
    brand: "mnsp",
    children:
      themeBootstrap +
      renderSetSurface({
        children: renderSetPage({
          centerMain: true,
          headerSticky: "always",
          headerBorder: "always",
          headerSize: "sm",
          header: header(),
          children: main(),
          footer: footer(),
        }),
      }),
  });
}
