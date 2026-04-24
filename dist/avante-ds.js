import { jsxs as c, jsx as a } from "react/jsx-runtime";
import { forwardRef as b } from "react";
const y = "_badge_f8hb9_1", u = "_primary_f8hb9_17", f = "_success_f8hb9_23", F = "_warning_f8hb9_29", j = "_error_f8hb9_35", v = "_neutral_f8hb9_41", E = "_dotIndicator_f8hb9_47", p = {
  badge: y,
  primary: u,
  success: f,
  warning: F,
  error: j,
  neutral: v,
  dotIndicator: E
};
function xs({ variant: s = "neutral", dot: l = !1, children: n, className: t, ..._ }) {
  return /* @__PURE__ */ c(
    "span",
    {
      className: [p.badge, p[s], l ? p.dot : "", t ?? ""].filter(Boolean).join(" "),
      ..._,
      children: [
        l && /* @__PURE__ */ a("span", { className: p.dotIndicator }),
        n
      ]
    }
  );
}
const B = "_button_nxmll_1", N = "_sm_nxmll_31", k = "_md_nxmll_37", A = "_lg_nxmll_43", w = "_primary_nxmll_52", D = "_dark_nxmll_67", C = "_outline_nxmll_82", q = "_ghost_nxmll_95", W = "_danger_nxmll_108", I = "_fullWidth_nxmll_119", $ = "_spinner_nxmll_124", S = "_spin_nxmll_124", T = "_label_nxmll_135", r = {
  button: B,
  sm: N,
  md: k,
  lg: A,
  primary: w,
  dark: D,
  outline: C,
  ghost: q,
  danger: W,
  fullWidth: I,
  spinner: $,
  spin: S,
  label: T
}, H = b(
  ({ variant: s = "primary", size: l = "md", loading: n = !1, fullWidth: t = !1, disabled: _, children: o, className: i, ...m }, d) => {
    const g = [
      r.button,
      r[s],
      r[l],
      t ? r.fullWidth : "",
      i ?? ""
    ].filter(Boolean).join(" ");
    return /* @__PURE__ */ c(
      "button",
      {
        ref: d,
        className: g,
        disabled: _ || n,
        "aria-busy": n,
        ...m,
        children: [
          n && /* @__PURE__ */ a("span", { className: r.spinner, "aria-hidden": "true" }),
          /* @__PURE__ */ a("span", { className: r.label, children: o })
        ]
      }
    );
  }
);
H.displayName = "Button";
const G = "_wrapper_1qyes_1", M = "_label_1qyes_8", L = "_inputWrapper_1qyes_16", R = "_sm_1qyes_28", z = "_hasError_1qyes_38", J = "_input_1qyes_16", X = "_prefix_1qyes_72", K = "_suffix_1qyes_73", O = "_hint_1qyes_81", P = "_error_1qyes_88", e = {
  wrapper: G,
  label: M,
  inputWrapper: L,
  sm: R,
  hasError: z,
  input: J,
  prefix: X,
  suffix: K,
  hint: O,
  error: P
}, Q = b(
  ({ label: s, hint: l, error: n, prefix: t, suffix: _, size: o = "md", className: i, id: m, ...d }, g) => {
    const h = m ?? (s == null ? void 0 : s.toLowerCase().replace(/\s+/g, "-"));
    return /* @__PURE__ */ c("div", { className: e.wrapper, children: [
      s && /* @__PURE__ */ a("label", { htmlFor: h, className: e.label, children: s }),
      /* @__PURE__ */ c("div", { className: [e.inputWrapper, n ? e.hasError : "", o === "sm" ? e.sm : ""].filter(Boolean).join(" "), children: [
        t && /* @__PURE__ */ a("span", { className: e.prefix, children: t }),
        /* @__PURE__ */ a(
          "input",
          {
            ref: g,
            id: h,
            className: [e.input, i ?? ""].filter(Boolean).join(" "),
            ...d
          }
        ),
        _ && /* @__PURE__ */ a("span", { className: e.suffix, children: _ })
      ] }),
      n && /* @__PURE__ */ a("span", { className: e.error, children: n }),
      l && !n && /* @__PURE__ */ a("span", { className: e.hint, children: l })
    ] });
  }
);
Q.displayName = "Input";
const U = "_base_1jv4s_1", V = "_display_lg_1jv4s_7", Y = "_display_md_1jv4s_8", Z = "_display_sm_1jv4s_9", ss = "_heading_xl_1jv4s_12", ns = "_heading_lg_1jv4s_13", es = "_heading_md_1jv4s_14", as = "_heading_sm_1jv4s_15", ls = "_heading_xs_1jv4s_16", ts = "_body_lg_1jv4s_19", _s = "_body_md_1jv4s_20", rs = "_body_sm_1jv4s_21", os = "_label_lg_1jv4s_24", is = "_label_md_1jv4s_25", ms = "_label_sm_1jv4s_26", ds = "_caption_1jv4s_29", ps = "_overline_1jv4s_30", x = {
  base: U,
  display_lg: V,
  display_md: Y,
  display_sm: Z,
  heading_xl: ss,
  heading_lg: ns,
  heading_md: es,
  heading_sm: as,
  heading_xs: ls,
  body_lg: ts,
  body_md: _s,
  body_sm: rs,
  label_lg: os,
  label_md: is,
  label_sm: ms,
  caption: ds,
  overline: ps
}, cs = {
  "display-lg": "h1",
  "display-md": "h1",
  "display-sm": "h2",
  "heading-xl": "h2",
  "heading-lg": "h3",
  "heading-md": "h4",
  "heading-sm": "h5",
  "heading-xs": "h6",
  "body-lg": "p",
  "body-md": "p",
  "body-sm": "p",
  "label-lg": "span",
  "label-md": "span",
  "label-sm": "span",
  caption: "span",
  overline: "span"
};
function bs({ variant: s = "body-md", as: l, color: n, style: t, className: _, children: o, ...i }) {
  const m = l ?? cs[s], d = x[s.replace("-", "_")];
  return /* @__PURE__ */ a(
    m,
    {
      className: [x.base, d, _].filter(Boolean).join(" "),
      style: { color: n, ...t },
      ...i,
      children: o
    }
  );
}
const ys = {
  primary: {
    50: "#EAF0FB",
    100: "#D5E1F7",
    200: "#ABBEF0",
    300: "#809AE8",
    400: "#4F72E2",
    500: "#1D50DC",
    // Avante Blue — cor principal de ação
    600: "#1844C4",
    // Hover / Active
    700: "#1337A0",
    800: "#0E2A7C",
    900: "#091D58"
  },
  neutral: {
    0: "#FFFFFF",
    // Surface — cards, header, sidebar
    50: "#EDF2F7",
    // Background — app bg, input bg, bg de cards
    100: "#DCE6F1",
    // Selection highlight, hover leve
    200: "#C5D4E5",
    300: "#95A7B5",
    // Placeholder, ícones inativos, bordas
    400: "#6B8091",
    500: "#4A5E6E",
    600: "#35434F",
    700: "#282E3F",
    // Text — cor principal de texto e headings
    800: "#1E2330",
    900: "#131820"
  },
  success: {
    light: "#74E4A2",
    base: "#3ECF8E",
    dark: "#1E8A5A"
  },
  warning: {
    light: "#FDD76A",
    base: "#F4C641",
    dark: "#B8900A"
  },
  error: {
    light: "#FBBDAD",
    base: "#F9755A",
    dark: "#C43B20"
  },
  info: {
    light: "#D6E4FF",
    base: "#2C6EFF",
    dark: "#1244A0"
  }
}, us = {
  display: "'NHaasGroteskDS', -apple-system, BlinkMacSystemFont, sans-serif",
  text: "'NHaasGroteskTX', 'NHaasGroteskDS', -apple-system, BlinkMacSystemFont, sans-serif",
  mono: "'JetBrains Mono', 'Fira Code', monospace"
}, fs = {
  xs: "0.75rem",
  // 12px
  sm: "0.875rem",
  // 14px
  md: "1rem",
  // 16px
  lg: "1.125rem",
  // 18px
  xl: "1.25rem",
  // 20px
  "2xl": "1.5rem",
  // 24px
  "3xl": "1.875rem",
  // 30px
  "4xl": "2.25rem",
  // 36px
  "5xl": "3rem",
  // 48px
  "6xl": "3.75rem"
  // 60px
}, Fs = {
  ultraThin: 100,
  thin: 200,
  extraLight: 300,
  light: 350,
  regular: 400,
  medium: 500,
  bold: 700,
  black: 900
}, js = {
  tight: 1.1,
  snug: 1.25,
  normal: 1.5,
  relaxed: 1.625
}, vs = {
  tighter: "-0.03em",
  tight: "-0.015em",
  normal: "0em",
  wide: "0.025em",
  wider: "0.05em",
  widest: "0.1em"
}, Es = {
  0: "0",
  1: "0.25rem",
  // 4px
  2: "0.5rem",
  // 8px
  3: "0.75rem",
  // 12px  ← padding horizontal de inputs
  4: "1rem",
  // 16px  ← padding horizontal de botões
  5: "1.25rem",
  // 20px
  6: "1.5rem",
  // 24px  ← padding interno de cards
  7: "1.625rem",
  // 26px  ← padding card content
  8: "2rem",
  // 32px  ← padding de seções
  10: "2.5rem",
  // 40px
  12: "3rem",
  // 48px
  16: "4rem",
  // 64px
  20: "5rem"
  // 80px
}, Bs = {
  none: "0",
  xs: "3px",
  // badges
  sm: "5px",
  // botões, inputs, cards pequenos ← valor Figma
  md: "8px",
  // grupos de campos
  lg: "12px",
  xl: "16px",
  // active indicator na sidebar
  full: "9999px"
}, Ns = {
  sm: "0 1px 3px 0 rgba(40,46,63,0.08), 0 1px 2px -1px rgba(40,46,63,0.06)",
  md: "0 4px 8px -2px rgba(40,46,63,0.10), 0 2px 4px -2px rgba(40,46,63,0.06)",
  lg: "0 12px 24px -4px rgba(40,46,63,0.12), 0 4px 8px -2px rgba(40,46,63,0.06)",
  xl: "0 24px 48px -8px rgba(40,46,63,0.14)",
  none: "none"
}, ks = {
  thin: "1px",
  normal: "1.5px",
  thick: "2px"
};
export {
  xs as Badge,
  H as Button,
  Q as Input,
  bs as Typography,
  Bs as borderRadius,
  ys as colors,
  us as fontFamily,
  fs as fontSize,
  Fs as fontWeight,
  vs as letterSpacing,
  js as lineHeight,
  Ns as shadow,
  Es as spacing,
  ks as strokeWidth
};
//# sourceMappingURL=avante-ds.js.map
