/* @ds-bundle: {"format":3,"namespace":"DesignSystem_97436f","components":[{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"SectionHeader","sourcePath":"components/core/SectionHeader.jsx"},{"name":"Countdown","sourcePath":"components/race/Countdown.jsx"},{"name":"RiderCard","sourcePath":"components/race/RiderCard.jsx"},{"name":"ScheduleDay","sourcePath":"components/race/ScheduleDay.jsx"}],"sourceHashes":{"components/core/Badge.jsx":"869f791fe1a5","components/core/Button.jsx":"671cdb3a1bd6","components/core/Card.jsx":"28866962cad7","components/core/SectionHeader.jsx":"aa3012b53a55","components/race/Countdown.jsx":"4a63edcceb02","components/race/RiderCard.jsx":"03fd93d4ab28","components/race/ScheduleDay.jsx":"592f8dbd1f9c","ui_kits/goldcup_site/AccessSection.jsx":"d3b49a93ac39","ui_kits/goldcup_site/App.jsx":"98aff2bcc2bb","ui_kits/goldcup_site/EventsApp.jsx":"20094afb4a4b","ui_kits/goldcup_site/EventsPage.jsx":"a7b826ae3c60","ui_kits/goldcup_site/Footer.jsx":"5d0449971ba8","ui_kits/goldcup_site/Header.jsx":"d7a3c29c7850","ui_kits/goldcup_site/Hero.jsx":"4bfd4b310074","ui_kits/goldcup_site/LinkSection.jsx":"3342f1e3e534","ui_kits/goldcup_site/NewsSection.jsx":"24c183b1c250"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.DesignSystem_97436f = window.DesignSystem_97436f || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Badge — compact label chip. Tuned for keirin metadata: race grades (GⅢ),
 * rider class (S級1班), and status (受付中 / 締切).
 */
function Badge({
  children,
  variant = "gold",
  size = "md",
  ...rest
}) {
  const sizes = {
    sm: {
      padding: "3px 9px",
      fontSize: 11,
      letterSpacing: "0.06em"
    },
    md: {
      padding: "5px 13px",
      fontSize: 13,
      letterSpacing: "0.04em"
    },
    lg: {
      padding: "7px 17px",
      fontSize: 15,
      letterSpacing: "0.04em"
    }
  };
  const s = sizes[size] || sizes.md;
  const variants = {
    gold: {
      background: "var(--grad-gold)",
      color: "var(--ink-900)",
      border: "1px solid var(--gold-500)"
    },
    ink: {
      background: "var(--ink-900)",
      color: "var(--gold-300)",
      border: "1px solid var(--ink-700)"
    },
    accent: {
      background: "var(--red-500)",
      color: "#fff",
      border: "1px solid var(--red-600)"
    },
    open: {
      background: "rgba(31,138,76,0.12)",
      color: "var(--emerald)",
      border: "1px solid var(--emerald)"
    },
    closed: {
      background: "rgba(122,111,90,0.12)",
      color: "var(--muted)",
      border: "1px solid var(--line-strong)"
    },
    outline: {
      background: "transparent",
      color: "var(--gold-700)",
      border: "1px solid var(--gold-400)"
    }
  };
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 4,
      fontFamily: "var(--font-gothic)",
      fontWeight: 700,
      lineHeight: 1.1,
      borderRadius: "var(--radius-pill)",
      whiteSpace: "nowrap",
      ...s,
      ...(variants[variant] || variants.gold)
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Button — the primary call-to-action for the Gold Cup site.
 * Variants map to the festive public-sports tone: a metallic gold primary,
 * a solid ink secondary, a vivid red accent for urgency (投票/締切), and ghost.
 */
function Button({
  children,
  variant = "primary",
  size = "md",
  block = false,
  arrow = false,
  disabled = false,
  as = "button",
  ...rest
}) {
  const sizes = {
    sm: {
      padding: "8px 16px",
      fontSize: 14,
      gap: 6
    },
    md: {
      padding: "13px 26px",
      fontSize: 16,
      gap: 8
    },
    lg: {
      padding: "18px 38px",
      fontSize: 19,
      gap: 10
    }
  };
  const s = sizes[size] || sizes.md;
  const base = {
    display: block ? "flex" : "inline-flex",
    width: block ? "100%" : "auto",
    alignItems: "center",
    justifyContent: "center",
    gap: s.gap,
    padding: s.padding,
    fontSize: s.fontSize,
    fontFamily: "var(--font-gothic)",
    fontWeight: 700,
    lineHeight: 1.1,
    letterSpacing: "0.02em",
    border: "2px solid transparent",
    borderRadius: "var(--radius-pill)",
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.5 : 1,
    transition: "transform var(--dur-fast) var(--ease-out), box-shadow var(--dur) var(--ease-out), background var(--dur) var(--ease-out)",
    textDecoration: "none",
    whiteSpace: "nowrap"
  };
  const variants = {
    primary: {
      background: "var(--grad-gold)",
      color: "var(--ink-900)",
      borderColor: "var(--gold-500)",
      boxShadow: "var(--shadow-gold)"
    },
    secondary: {
      background: "var(--ink-900)",
      color: "var(--cream)",
      borderColor: "var(--ink-900)"
    },
    accent: {
      background: "var(--grad-red)",
      color: "#fff",
      borderColor: "var(--red-600)",
      boxShadow: "0 8px 22px rgba(154,15,10,0.32)"
    },
    ghost: {
      background: "transparent",
      color: "var(--gold-700)",
      borderColor: "var(--gold-400)"
    }
  };
  const Tag = as;
  return /*#__PURE__*/React.createElement(Tag, _extends({
    style: {
      ...base,
      ...(variants[variant] || variants.primary)
    },
    disabled: Tag === "button" ? disabled : undefined,
    onMouseEnter: e => {
      if (!disabled) e.currentTarget.style.transform = "translateY(-2px)";
    },
    onMouseLeave: e => {
      e.currentTarget.style.transform = "translateY(0)";
    },
    onMouseDown: e => {
      if (!disabled) e.currentTarget.style.transform = "translateY(1px) scale(0.99)";
    },
    onMouseUp: e => {
      if (!disabled) e.currentTarget.style.transform = "translateY(-2px)";
    }
  }, rest), children, arrow && /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      fontWeight: 900
    }
  }, "\u2192"));
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Card — generic surface container. `tone` switches between paper, gold-tinted
 * and dark ink surfaces; `foil` adds a gold ring for premium blocks.
 */
function Card({
  children,
  tone = "paper",
  foil = false,
  pad = true,
  ...rest
}) {
  const tones = {
    paper: {
      background: "var(--surface-card)",
      color: "var(--text-body)",
      border: "1px solid var(--border-default)"
    },
    gold: {
      background: "var(--surface-gold)",
      color: "var(--text-body)",
      border: "1px solid var(--border-gold)"
    },
    ink: {
      background: "var(--grad-ink)",
      color: "var(--cream)",
      border: "1px solid var(--ink-700)"
    }
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      borderRadius: "var(--radius-lg)",
      padding: pad ? "var(--sp-6)" : 0,
      boxShadow: foil ? "var(--shadow-gold)" : "var(--shadow-md)",
      outline: foil ? "2px solid var(--gold-400)" : "none",
      outlineOffset: foil ? "2px" : 0,
      overflow: "hidden",
      ...(tones[tone] || tones.paper)
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/SectionHeader.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * SectionHeader — the recurring section title block. A condensed Latin kicker
 * sits above a large Japanese mincho heading, with a gold ribbon rule.
 */
function SectionHeader({
  kicker,
  title,
  align = "left",
  invert = false,
  ...rest
}) {
  const onDark = invert;
  return /*#__PURE__*/React.createElement("header", _extends({
    style: {
      textAlign: align,
      display: "flex",
      flexDirection: "column",
      gap: 10,
      alignItems: align === "center" ? "center" : "flex-start"
    }
  }, rest), kicker && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-cond)",
      fontWeight: 600,
      fontSize: 15,
      letterSpacing: "0.22em",
      textTransform: "uppercase",
      color: onDark ? "var(--gold-300)" : "var(--gold-600)"
    }
  }, kicker), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      fontFamily: "var(--font-mincho)",
      fontWeight: 800,
      fontSize: "var(--fs-3xl)",
      lineHeight: 1.18,
      letterSpacing: "0.01em",
      color: onDark ? "var(--cream)" : "var(--ink-900)"
    }
  }, title), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 76,
      height: 4,
      borderRadius: 999,
      background: "var(--grad-gold)",
      marginTop: 2
    }
  }));
}
Object.assign(__ds_scope, { SectionHeader });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/SectionHeader.jsx", error: String((e && e.message) || e) }); }

// components/race/Countdown.jsx
try { (() => {
/**
 * Countdown — large poster-style countdown to the race. Pure presentational:
 * pass remaining days/hours/minutes (compute outside). Anton numerals on ink.
 */
function Countdown({
  days = 0,
  hours = 0,
  mins = 0,
  invert = true,
  label = "開催まで"
}) {
  const onDark = invert;
  const unit = (value, suffix) => /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-poster)",
      fontSize: "clamp(38px, 8vw, 76px)",
      lineHeight: 0.9,
      color: onDark ? "var(--gold-300)" : "var(--gold-600)",
      fontVariantNumeric: "tabular-nums"
    }
  }, String(value).padStart(2, "0")), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-cond)",
      fontSize: 13,
      letterSpacing: "0.18em",
      textTransform: "uppercase",
      color: onDark ? "rgba(252,248,236,0.7)" : "var(--muted)"
    }
  }, suffix));
  const sep = /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-poster)",
      fontSize: "clamp(30px, 6vw, 56px)",
      color: onDark ? "rgba(215,171,46,0.5)" : "var(--gold-400)",
      lineHeight: 0.9,
      transform: "translateY(-6px)"
    }
  }, ":");
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-gothic)",
      fontWeight: 700,
      fontSize: 14,
      letterSpacing: "0.3em",
      color: onDark ? "var(--gold-300)" : "var(--gold-600)"
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "flex-start",
      gap: "clamp(8px,2vw,18px)"
    }
  }, unit(days, "Days"), sep, unit(hours, "Hours"), sep, unit(mins, "Min")));
}
Object.assign(__ds_scope, { Countdown });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/race/Countdown.jsx", error: String((e && e.message) || e) }); }

// components/race/RiderCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * RiderCard — featured keirin rider. Shows a photo slot tinted with the rider's
 * frame-number color band, name (with furigana), region and class.
 * `photo` is an optional image URL; without it a gold placeholder shows.
 */
const NUMBER_COLORS = {
  1: "#FFFFFF",
  2: "#1E1E1E",
  3: "#E2231A",
  4: "#1E6FB8",
  5: "#1F8A4C",
  6: "#E8C547",
  7: "#222",
  8: "#E26AA0",
  9: "#7A4CC0"
};
const NUMBER_TEXT = {
  1: "#1E1E1E",
  6: "#1E1E1E"
};
function RiderCard({
  number = 1,
  name,
  kana,
  region,
  rclass = "S級",
  photo,
  ...rest
}) {
  const band = NUMBER_COLORS[number] || "var(--gold-400)";
  const numText = NUMBER_TEXT[number] || "#fff";
  return /*#__PURE__*/React.createElement("article", _extends({
    style: {
      background: "var(--surface-card)",
      border: "1px solid var(--border-default)",
      borderRadius: "var(--radius-lg)",
      overflow: "hidden",
      boxShadow: "var(--shadow-md)",
      display: "flex",
      flexDirection: "column",
      width: "100%"
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      aspectRatio: "4 / 5",
      background: "var(--grad-gold-soft)"
    }
  }, photo ? /*#__PURE__*/React.createElement("img", {
    src: photo,
    alt: name,
    style: {
      width: "100%",
      height: "100%",
      objectFit: "cover"
    }
  }) : /*#__PURE__*/React.createElement("div", {
    style: {
      width: "100%",
      height: "100%",
      display: "grid",
      placeItems: "center",
      color: "var(--gold-700)",
      fontFamily: "var(--font-mincho)",
      fontWeight: 800,
      fontSize: 13,
      letterSpacing: "0.1em",
      opacity: 0.6
    }
  }, "\u9078\u624B\u5199\u771F"), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      top: 10,
      left: 10,
      width: 34,
      height: 34,
      borderRadius: 8,
      background: band,
      color: numText,
      display: "grid",
      placeItems: "center",
      fontFamily: "var(--font-poster)",
      fontSize: 20,
      border: "2px solid rgba(255,255,255,0.85)",
      boxShadow: "var(--shadow-sm)"
    }
  }, number)), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "14px 16px 18px",
      display: "flex",
      flexDirection: "column",
      gap: 6
    }
  }, kana && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-gothic)",
      fontSize: 11,
      letterSpacing: "0.1em",
      color: "var(--muted)"
    }
  }, kana), /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontFamily: "var(--font-mincho)",
      fontWeight: 800,
      fontSize: 22,
      color: "var(--ink-900)",
      lineHeight: 1.15
    }
  }, name), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      marginTop: 2
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-cond)",
      fontWeight: 600,
      fontSize: 13,
      color: "var(--ink-900)",
      background: "var(--gold-100)",
      border: "1px solid var(--gold-300)",
      padding: "2px 8px",
      borderRadius: 999
    }
  }, rclass), region && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-gothic)",
      fontSize: 13,
      color: "var(--text-muted)"
    }
  }, region))));
}
Object.assign(__ds_scope, { RiderCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/race/RiderCard.jsx", error: String((e && e.message) || e) }); }

// components/race/ScheduleDay.jsx
try { (() => {
/**
 * ScheduleDay — one race day in the schedule strip. Shows the day index
 * (初日/2日目/…), date, weekday, the day's headline race and a status badge.
 */
function ScheduleDay({
  dayLabel,
  date,
  weekday,
  title,
  status = "受付前",
  highlight = false
}) {
  const statusStyles = {
    "受付中": {
      color: "var(--emerald)",
      bg: "rgba(31,138,76,0.12)",
      bd: "var(--emerald)"
    },
    "受付前": {
      color: "var(--muted)",
      bg: "rgba(122,111,90,0.1)",
      bd: "var(--line-strong)"
    },
    "締切": {
      color: "var(--red-500)",
      bg: "rgba(226,35,26,0.1)",
      bd: "var(--red-500)"
    },
    "終了": {
      color: "var(--muted)",
      bg: "rgba(122,111,90,0.12)",
      bd: "var(--line-strong)"
    }
  };
  const st = statusStyles[status] || statusStyles["受付前"];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 16,
      padding: "16px 20px",
      borderRadius: "var(--radius-md)",
      background: highlight ? "var(--grad-gold-soft)" : "var(--surface-card)",
      border: highlight ? "2px solid var(--gold-400)" : "1px solid var(--border-default)",
      boxShadow: highlight ? "var(--shadow-gold)" : "var(--shadow-sm)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      minWidth: 64
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-gothic)",
      fontWeight: 900,
      fontSize: 13,
      color: "var(--gold-700)",
      letterSpacing: "0.05em"
    }
  }, dayLabel), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-poster)",
      fontSize: 30,
      lineHeight: 1,
      color: "var(--ink-900)"
    }
  }, date), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-cond)",
      fontSize: 12,
      letterSpacing: "0.1em",
      color: "var(--muted)"
    }
  }, weekday)), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 1,
      alignSelf: "stretch",
      background: "var(--border-default)"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("h4", {
    style: {
      margin: 0,
      fontFamily: "var(--font-mincho)",
      fontWeight: 700,
      fontSize: 18,
      color: "var(--ink-900)",
      lineHeight: 1.3
    }
  }, title)), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-gothic)",
      fontWeight: 700,
      fontSize: 13,
      padding: "5px 14px",
      borderRadius: 999,
      color: st.color,
      background: st.bg,
      border: `1px solid ${st.bd}`,
      whiteSpace: "nowrap"
    }
  }, status));
}
Object.assign(__ds_scope, { ScheduleDay });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/race/ScheduleDay.jsx", error: String((e && e.message) || e) }); }

// ui_kits/goldcup_site/AccessSection.jsx
try { (() => {
/* global React */
const {
  SectionHeader,
  Card,
  Button
} = window.DesignSystem_97436f;
function AccessSection() {
  return /*#__PURE__*/React.createElement("section", {
    className: "gc-section",
    id: "access"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gc-container"
  }, /*#__PURE__*/React.createElement(SectionHeader, {
    kicker: "Access",
    title: "\u30A2\u30AF\u30BB\u30B9"
  }), /*#__PURE__*/React.createElement("div", {
    className: "gc-access"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gc-map"
  }, /*#__PURE__*/React.createElement("span", null, "\u4EAC\u738B\u95A3\u7AF6\u8F2A\u5834", /*#__PURE__*/React.createElement("br", null), "MAP")), /*#__PURE__*/React.createElement("div", {
    className: "gc-access-info"
  }, /*#__PURE__*/React.createElement(Card, {
    tone: "paper"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "gc-access-h",
    style: {
      fontFamily: "\"Noto Sans JP\""
    }
  }, "\u4EAC\u738B\u95A3\u7AF6\u8F2A\u5834"), /*#__PURE__*/React.createElement("dl", {
    className: "gc-access-dl"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("dt", null, "\u6240\u5728\u5730"), /*#__PURE__*/React.createElement("dd", null, "\u6771\u4EAC\u90FD\u8ABF\u5E03\u5E02\u591A\u6469\u5DDD4-31-1")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("dt", null, "\u96FB\u8ECA"), /*#__PURE__*/React.createElement("dd", null, "\u4EAC\u738B\u7DDA\u300C\u4EAC\u738B\u591A\u6469\u5DDD\u99C5\u300D\u3088\u308A\u5F92\u6B69\u7D041\u5206")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("dt", null, "\u7121\u6599\u30D0\u30B9"), /*#__PURE__*/React.createElement("dd", null, "\u4EAC\u738B\u7DDA\u300C\u8ABF\u5E03\u99C5\u300D\u5357\u53E3\u3088\u308A\u904B\u884C")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("dt", null, "\u958B\u9580"), /*#__PURE__*/React.createElement("dd", null, "10:00\uFF08\u958B\u50AC\u65E5\uFF09"))), /*#__PURE__*/React.createElement("div", {
    className: "gc-access-actions"
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "ghost",
    size: "sm",
    arrow: true
  }, "Google\u30DE\u30C3\u30D7\u3067\u958B\u304F"), /*#__PURE__*/React.createElement(Button, {
    variant: "ghost",
    size: "sm",
    arrow: true
  }, "\u7121\u6599\u9001\u8FCE\u30D0\u30B9\u6642\u523B\u8868")))))));
}
window.AccessSection = AccessSection;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/goldcup_site/AccessSection.jsx", error: String((e && e.message) || e) }); }

// ui_kits/goldcup_site/App.jsx
try { (() => {
/* global React, ReactDOM */
const {
  Header,
  Hero,
  NewsSection,
  LinkSection,
  AccessSection,
  Footer
} = window;
const RACE_LINKS = [{
  label: "出場予定選手",
  en: "Entry Riders",
  href: "#",
  external: true
}, {
  label: "専門紙予想",
  en: "Press Picks",
  href: "#",
  external: true
}, {
  label: "発走予定・TV中継",
  en: "Schedule & TV",
  href: "#",
  external: true
}];
const EVENT_LINKS = [{
  label: "イベント情報",
  en: "Events",
  href: "events.html"
}, {
  label: "キャンペーン情報",
  en: "Campaigns",
  href: "#"
}];
function App() {
  const [current, setCurrent] = React.useState("top");
  const handleNav = id => {
    setCurrent(id);
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.pageYOffset - 72;
      window.scrollTo({
        top,
        behavior: "smooth"
      });
    }
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "gc-app"
  }, /*#__PURE__*/React.createElement(Header, {
    onNav: handleNav,
    current: current
  }), /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement(Hero, null), /*#__PURE__*/React.createElement(NewsSection, null), /*#__PURE__*/React.createElement(LinkSection, {
    id: "race",
    kicker: "Race Information",
    title: "\u30EC\u30FC\u30B9\u60C5\u5831",
    links: RACE_LINKS
  }), /*#__PURE__*/React.createElement(LinkSection, {
    id: "events",
    kicker: "Event Information",
    title: "\u30A4\u30D9\u30F3\u30C8\u60C5\u5831",
    tone: "gold",
    links: EVENT_LINKS
  }), /*#__PURE__*/React.createElement(AccessSection, null)), /*#__PURE__*/React.createElement(Footer, null));
}
ReactDOM.createRoot(document.getElementById("root")).render(/*#__PURE__*/React.createElement(App, null));
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/goldcup_site/App.jsx", error: String((e && e.message) || e) }); }

// ui_kits/goldcup_site/EventsApp.jsx
try { (() => {
/* global React, ReactDOM */
const {
  Header,
  EventsPage,
  Footer
} = window;
function EventsApp() {
  // On a sub-page, nav links return to the top page anchors.
  const handleNav = id => {
    window.location.href = "index.html" + (id && id !== "top" ? "#" + id : "");
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "gc-app"
  }, /*#__PURE__*/React.createElement(Header, {
    onNav: handleNav,
    current: "events"
  }), /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement(EventsPage, {
    onNav: handleNav
  })), /*#__PURE__*/React.createElement(Footer, null));
}
ReactDOM.createRoot(document.getElementById("root")).render(/*#__PURE__*/React.createElement(EventsApp, null));
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/goldcup_site/EventsApp.jsx", error: String((e && e.message) || e) }); }

// ui_kits/goldcup_site/EventsPage.jsx
try { (() => {
/* global React */
const {
  SectionHeader,
  Badge
} = window.DesignSystem_97436f;
const DAYS = [{
  key: "all",
  label: "すべて",
  date: "ALL",
  wd: ""
}, {
  key: "2",
  label: "10/2",
  date: "2",
  wd: "THU 木"
}, {
  key: "3",
  label: "10/3",
  date: "3",
  wd: "FRI 金"
}, {
  key: "4",
  label: "10/4",
  date: "4",
  wd: "SAT 土"
}, {
  key: "5",
  label: "10/5",
  date: "5",
  wd: "SUN 日"
}];

// days: array of day-keys this event runs on. ["2","3","4","5"] === 全日
const EVENTS = [{
  days: ["2", "3", "4", "5"],
  cat: "グルメ",
  tone: "gold",
  time: "10:00 – 17:00",
  place: "中央広場",
  title: "フードフェス & キッチンカー",
  body: "デカ盛りグルメや各地のご当地メニュー、クラフトビールが集結。開催4日間とおして毎日出店します。",
  photo: "フード写真"
}, {
  days: ["2"],
  cat: "ステージ",
  tone: "accent",
  time: "13:00 – 14:00",
  place: "メインステージ",
  title: "オープニングセレモニー",
  body: "ゴールドカップ開幕を飾る初日限定のセレモニー。出場選手紹介とテープカットを実施します。",
  photo: "ステージ写真"
}, {
  days: ["3"],
  cat: "ゲスト",
  tone: "info",
  time: "14:00 – 15:00",
  place: "メインステージ",
  title: "スペシャルトークショー",
  body: "豪華ゲストが京王閣に登場。ここでしか聞けないレース展望トークをお届けします。",
  photo: "ゲスト写真"
}, {
  days: ["4"],
  cat: "ファミリー",
  tone: "gold",
  time: "11:00 – 16:00",
  place: "イベント広場",
  title: "ファミリー縁日コーナー",
  body: "ヨーヨー釣り・射的・輪投げ。お子さま向けの縁日を土曜限定で開催します。",
  photo: "縁日写真"
}, {
  days: ["4", "5"],
  cat: "体験",
  tone: "info",
  time: "10:30 – 15:30",
  place: "バンク内",
  title: "自転車試乗・バンク体験",
  body: "競技用バンクを走れる体験会。週末2日間の開催です（小学生以上・先着順）。",
  photo: "体験写真"
}, {
  days: ["5"],
  cat: "表彰",
  tone: "accent",
  time: "16:30 – 17:15",
  place: "ウイナーズ",
  title: "ゴールドカップ決勝 表彰式",
  body: "最終日、栄えある優勝者を称える表彰式。黄金のトロフィー授与の瞬間をぜひ会場で。",
  photo: "表彰写真"
}, {
  days: ["2", "3", "4", "5"],
  cat: "プレゼント",
  tone: "gold",
  time: "各日 先着",
  place: "正面入場口",
  title: "来場者プレゼント抽選会",
  body: "ご来場の方に毎日先着でオリジナルグッズをプレゼント。なくなり次第終了です。",
  photo: "グッズ写真"
}, {
  days: ["5"],
  cat: "ステージ",
  tone: "info",
  time: "12:00 – 13:00",
  place: "メインステージ",
  title: "ガールズケイリン トークライブ",
  body: "ガールズ選手によるスペシャルステージ。サイン会も予定しています。",
  photo: "ステージ写真"
}];
function EventsPage({
  onNav
}) {
  const [day, setDay] = React.useState("all");
  const shown = day === "all" ? EVENTS : EVENTS.filter(e => e.days.includes(day));
  const dayBadge = e => {
    if (e.days.length === 4) return "全日開催";
    return e.days.map(d => "10/" + d).join("・");
  };
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("section", {
    className: "gc-pagehero"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gc-pagehero-stripe",
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement("div", {
    className: "gc-container"
  }, /*#__PURE__*/React.createElement("nav", {
    className: "gc-crumb"
  }, /*#__PURE__*/React.createElement("a", {
    href: "index.html",
    onClick: ev => {
      ev.preventDefault();
      onNav("top");
    }
  }, "\u30C8\u30C3\u30D7"), /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true"
  }, "/"), /*#__PURE__*/React.createElement("span", null, "\u30A4\u30D9\u30F3\u30C8\u60C5\u5831")), /*#__PURE__*/React.createElement("span", {
    className: "gc-pagehero-en"
  }, "Event Information"), /*#__PURE__*/React.createElement("h1", {
    className: "gc-pagehero-title"
  }, "\u30A4\u30D9\u30F3\u30C8\u60C5\u5831"), /*#__PURE__*/React.createElement("p", {
    className: "gc-pagehero-lead"
  }, "\u958B\u50AC4\u65E5\u9593\u3001\u4EAC\u738B\u95A3\u7AF6\u8F2A\u5834\u3092\u307E\u308B\u3054\u3068\u697D\u3057\u3081\u308B\u30A4\u30D9\u30F3\u30C8\u304C\u76DB\u308A\u3060\u304F\u3055\u3093\u3002\u89B3\u89A7\u306F\u3059\u3079\u3066\u7121\u6599\u3067\u3059\u3002"))), /*#__PURE__*/React.createElement("div", {
    className: "gc-dayfilter"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gc-container gc-dayfilter-inner"
  }, /*#__PURE__*/React.createElement("span", {
    className: "gc-dayfilter-label"
  }, "\u65E5\u4ED8\u3067\u7D5E\u308A\u8FBC\u3080"), /*#__PURE__*/React.createElement("div", {
    className: "gc-daybtns",
    role: "tablist"
  }, DAYS.map(d => /*#__PURE__*/React.createElement("button", {
    key: d.key,
    role: "tab",
    "aria-selected": day === d.key,
    className: "gc-daybtn" + (day === d.key ? " is-active" : ""),
    onClick: () => setDay(d.key)
  }, /*#__PURE__*/React.createElement("span", {
    className: "gc-daybtn-date"
  }, d.date), d.wd && /*#__PURE__*/React.createElement("span", {
    className: "gc-daybtn-wd"
  }, d.wd), !d.wd && /*#__PURE__*/React.createElement("span", {
    className: "gc-daybtn-wd"
  }, "\u958B\u50AC\u65E5")))))), /*#__PURE__*/React.createElement("section", {
    className: "gc-section"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gc-container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gc-eventbar"
  }, /*#__PURE__*/React.createElement(SectionHeader, {
    kicker: day === "all" ? "All Events" : "10/" + day,
    title: day === "all" ? "すべてのイベント" : "10月" + day + "日のイベント"
  }), /*#__PURE__*/React.createElement("span", {
    className: "gc-eventcount"
  }, shown.length, "\u4EF6")), /*#__PURE__*/React.createElement("div", {
    className: "gc-eventlist"
  }, shown.map((e, i) => /*#__PURE__*/React.createElement("article", {
    className: "gc-eventrow",
    key: i
  }, /*#__PURE__*/React.createElement("div", {
    className: "gc-eventrow-body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gc-eventcard-meta"
  }, /*#__PURE__*/React.createElement("span", {
    className: "gc-eventrow-day"
  }, dayBadge(e)), /*#__PURE__*/React.createElement(Badge, {
    variant: e.tone === "gold" ? "gold" : e.tone === "accent" ? "accent" : "outline",
    size: "sm"
  }, e.cat)), /*#__PURE__*/React.createElement("h3", {
    className: "gc-eventrow-title"
  }, e.title), /*#__PURE__*/React.createElement("p", {
    className: "gc-event-text"
  }, e.body), /*#__PURE__*/React.createElement("dl", {
    className: "gc-eventrow-info"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("dt", null, "\u6642\u9593"), /*#__PURE__*/React.createElement("dd", null, e.time)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("dt", null, "\u5834\u6240"), /*#__PURE__*/React.createElement("dd", null, e.place))), /*#__PURE__*/React.createElement("a", {
    className: "gc-eventrow-more",
    href: "#"
  }, "\u8A73\u3057\u304F\u898B\u308B \u2192")), /*#__PURE__*/React.createElement("div", {
    className: "gc-eventrow-photo gc-event-photo"
  }, /*#__PURE__*/React.createElement("span", null, e.photo))))), shown.length === 0 && /*#__PURE__*/React.createElement("p", {
    className: "gc-note"
  }, "\u3053\u306E\u65E5\u306E\u30A4\u30D9\u30F3\u30C8\u60C5\u5831\u306F\u6E96\u5099\u4E2D\u3067\u3059\u3002"), /*#__PURE__*/React.createElement("p", {
    className: "gc-note"
  }, "\u203B \u30A4\u30D9\u30F3\u30C8\u5185\u5BB9\u30FB\u6642\u9593\u306F\u4E88\u544A\u306A\u304F\u5909\u66F4\u306B\u306A\u308B\u5834\u5408\u304C\u3042\u308A\u307E\u3059\u3002\u6700\u65B0\u60C5\u5831\u306F\u5F53\u30B5\u30A4\u30C8\u3067\u3054\u78BA\u8A8D\u304F\u3060\u3055\u3044\u3002"))));
}
window.EventsPage = EventsPage;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/goldcup_site/EventsPage.jsx", error: String((e && e.message) || e) }); }

// ui_kits/goldcup_site/Footer.jsx
try { (() => {
/* global React */
const {
  Button
} = window.DesignSystem_97436f;
function Footer() {
  return /*#__PURE__*/React.createElement("footer", {
    className: "gc-footer"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gc-container gc-footer-inner"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gc-footer-brand"
  }, /*#__PURE__*/React.createElement("span", {
    className: "gc-logo-k",
    style: {
      color: "var(--gold-300)"
    }
  }, "KEIOKAKU KEIRIN \xB7 G\u2162"), /*#__PURE__*/React.createElement("span", {
    className: "gc-footer-title"
  }, "\u30B4\u30FC\u30EB\u30C9\u30AB\u30C3\u30D7 2026"), /*#__PURE__*/React.createElement("span", {
    className: "gc-footer-sub"
  }, "\u958B\u8A2D76\u5468\u5E74\u8A18\u5FF5 / 10.2 \u2014 10.5")), /*#__PURE__*/React.createElement("div", {
    className: "gc-footer-links"
  }, /*#__PURE__*/React.createElement("a", {
    href: "#schedule"
  }, "\u958B\u50AC\u65E5\u7A0B"), /*#__PURE__*/React.createElement("a", {
    href: "#riders"
  }, "\u6CE8\u76EE\u9078\u624B"), /*#__PURE__*/React.createElement("a", {
    href: "#events"
  }, "\u30A4\u30D9\u30F3\u30C8"), /*#__PURE__*/React.createElement("a", {
    href: "#campaign"
  }, "\u30AD\u30E3\u30F3\u30DA\u30FC\u30F3"), /*#__PURE__*/React.createElement("a", {
    href: "#access"
  }, "\u30A2\u30AF\u30BB\u30B9")), /*#__PURE__*/React.createElement("div", {
    className: "gc-footer-cta"
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "accent",
    arrow: true
  }, "KEIRIN.JP \u3067\u6295\u7968"))), /*#__PURE__*/React.createElement("div", {
    className: "gc-footer-base"
  }, /*#__PURE__*/React.createElement("p", null, "\xA9 \u4EAC\u738B\u95A3\u7AF6\u8F2A \u30B4\u30FC\u30EB\u30C9\u30AB\u30C3\u30D7\u30EC\u30FC\u30B9. \u30C7\u30B6\u30A4\u30F3\u30B7\u30B9\u30C6\u30E0\u30FB\u30C7\u30E2\u8868\u793A\u3067\u3059\u3002"), /*#__PURE__*/React.createElement("p", {
    className: "gc-footer-warn"
  }, "\u8ECA\u5238\u306E\u8CFC\u5165\u306F20\u6B73\u304B\u3089\u3002\u306E\u3081\u308A\u8FBC\u307F\u306B\u6CE8\u610F\u3057\u3066\u304A\u697D\u3057\u307F\u304F\u3060\u3055\u3044\u3002")));
}
window.Footer = Footer;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/goldcup_site/Footer.jsx", error: String((e && e.message) || e) }); }

// ui_kits/goldcup_site/Header.jsx
try { (() => {
/* global React */
const {
  Button,
  Badge
} = window.DesignSystem_97436f;
function Header({
  onNav,
  current
}) {
  const [open, setOpen] = React.useState(false);
  const links = [{
    id: "race",
    label: "レース情報"
  }, {
    id: "events",
    label: "イベント情報"
  }, {
    id: "access",
    label: "アクセス"
  }];
  return /*#__PURE__*/React.createElement("header", {
    className: "gc-header"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gc-container gc-header-inner"
  }, /*#__PURE__*/React.createElement("a", {
    className: "gc-logo",
    href: "#top",
    onClick: () => onNav("top")
  }, /*#__PURE__*/React.createElement("span", {
    className: "gc-logo-k"
  }, "KEIOKAKU KEIRIN \xB7 G\u2162"), /*#__PURE__*/React.createElement("span", {
    className: "gc-logo-t"
  }, "\u30B4\u30FC\u30EB\u30C9\u30AB\u30C3\u30D7")), /*#__PURE__*/React.createElement("nav", {
    className: "gc-nav" + (open ? " is-open" : "")
  }, links.map(l => /*#__PURE__*/React.createElement("a", {
    key: l.id,
    href: "#" + l.id,
    className: "gc-nav-link" + (current === l.id ? " is-active" : ""),
    onClick: () => {
      onNav(l.id);
      setOpen(false);
    }
  }, l.label)), /*#__PURE__*/React.createElement("div", {
    className: "gc-nav-cta"
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "accent",
    size: "sm",
    arrow: true
  }, "\u6295\u7968\u3059\u308B"))), /*#__PURE__*/React.createElement("button", {
    className: "gc-burger",
    "aria-label": "\u30E1\u30CB\u30E5\u30FC",
    onClick: () => setOpen(v => !v)
  }, /*#__PURE__*/React.createElement("span", null), /*#__PURE__*/React.createElement("span", null), /*#__PURE__*/React.createElement("span", null))));
}
window.Header = Header;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/goldcup_site/Header.jsx", error: String((e && e.message) || e) }); }

// ui_kits/goldcup_site/Hero.jsx
try { (() => {
/* global React */
const {
  Button,
  Badge,
  Countdown
} = window.DesignSystem_97436f;
function Hero() {
  // Countdown to 2026-10-01 (race opens 10/2; demo target)
  const target = new Date("2026-10-01T10:00:00+09:00").getTime();
  const [now, setNow] = React.useState(Date.now());
  React.useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000 * 30);
    return () => clearInterval(t);
  }, []);
  const diff = Math.max(0, target - now);
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor(diff % 86400000 / 3600000);
  const mins = Math.floor(diff % 3600000 / 60000);
  return /*#__PURE__*/React.createElement("section", {
    className: "gc-hero",
    id: "top"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gc-hero-stripe",
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement("div", {
    className: "gc-container gc-hero-inner"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gc-hero-copy"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gc-hero-badges"
  }, /*#__PURE__*/React.createElement(Badge, {
    variant: "gold",
    size: "lg"
  }, "G\u2162"), /*#__PURE__*/React.createElement(Badge, {
    variant: "ink",
    size: "lg"
  }, "\u958B\u8A2D76\u5468\u5E74\u8A18\u5FF5")), /*#__PURE__*/React.createElement("h1", {
    className: "gc-hero-title"
  }, "\u30B4\u30FC\u30EB\u30C9", /*#__PURE__*/React.createElement("br", null), "\u30AB\u30C3\u30D7", /*#__PURE__*/React.createElement("span", {
    className: "gc-hero-year"
  }, "2026")), /*#__PURE__*/React.createElement("p", {
    className: "gc-hero-sub",
    style: {
      fontSize: "19px",
      fontFamily: "\"Noto Sans JP\""
    }
  }, "\u4EAC\u738B\u95A3\u7AF6\u8F2A\u5834 \uFF0F ", /*#__PURE__*/React.createElement("strong", {
    style: {
      fontSize: "16px",
      letterSpacing: "0.8px"
    }
  }, "10.2", /*#__PURE__*/React.createElement("span", null, "THU"), " \u2014 10.5", /*#__PURE__*/React.createElement("span", null, "SUN"))), /*#__PURE__*/React.createElement("p", {
    className: "gc-hero-lead",
    style: {
      fontFamily: "\"Noto Sans JP\"",
      fontWeight: "600",
      fontSize: "18px",
      width: "325px"
    }
  }, "S\u7D1AS\u73ED\u306E\u7CBE\u92ED\u304C\u96C6\u30464\u65E5\u9593\u3002\u79CB\u306E\u4EAC\u738B\u95A3\u306B\u3001\u9EC4\u91D1\u306E\u98A8\u304C\u5439\u304F\u3002"), /*#__PURE__*/React.createElement("div", {
    className: "gc-hero-actions"
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg",
    arrow: true
  }, "\u30CD\u30C3\u30C8\u6295\u7968"), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    size: "lg"
  }, "\u30E9\u30A4\u30D6\u6620\u50CF"))), /*#__PURE__*/React.createElement("div", {
    className: "gc-hero-side"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gc-countbox"
  }, /*#__PURE__*/React.createElement(Countdown, {
    days: days,
    hours: hours,
    mins: mins,
    label: "\u958B\u50AC\u521D\u65E5\u307E\u3067"
  })), /*#__PURE__*/React.createElement("div", {
    className: "gc-hero-photo"
  }, /*#__PURE__*/React.createElement("span", null, "\u30E1\u30A4\u30F3\u30D3\u30B8\u30E5\u30A2\u30EB", /*#__PURE__*/React.createElement("br", null), "\u30EC\u30FC\u30B9\u5199\u771F")))));
}
window.Hero = Hero;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/goldcup_site/Hero.jsx", error: String((e && e.message) || e) }); }

// ui_kits/goldcup_site/LinkSection.jsx
try { (() => {
/* global React */
const {
  SectionHeader
} = window.DesignSystem_97436f;
function LinkSection({
  id,
  kicker,
  title,
  links,
  tone
}) {
  return /*#__PURE__*/React.createElement("section", {
    className: "gc-section" + (tone === "gold" ? " gc-section--gold" : ""),
    id: id
  }, /*#__PURE__*/React.createElement("div", {
    className: "gc-container"
  }, /*#__PURE__*/React.createElement(SectionHeader, {
    kicker: kicker,
    title: title
  }), /*#__PURE__*/React.createElement("div", {
    className: "gc-tiles",
    "data-count": links.length
  }, links.map(l => /*#__PURE__*/React.createElement("a", {
    key: l.label,
    className: "gc-tile",
    href: l.href || "#",
    target: l.external ? "_blank" : undefined,
    rel: l.external ? "noopener noreferrer" : undefined
  }, /*#__PURE__*/React.createElement("span", {
    className: "gc-tile-en"
  }, l.en), /*#__PURE__*/React.createElement("span", {
    className: "gc-tile-label",
    style: {
      fontFamily: "\"Noto Sans JP\"",
      fontWeight: "500"
    }
  }, l.label), l.external && /*#__PURE__*/React.createElement("span", {
    className: "gc-tile-ext"
  }, "\u5916\u90E8\u30B5\u30A4\u30C8 \u2197"), /*#__PURE__*/React.createElement("span", {
    className: "gc-tile-arrow",
    "aria-hidden": "true"
  }, "\u2192"))))));
}
window.LinkSection = LinkSection;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/goldcup_site/LinkSection.jsx", error: String((e && e.message) || e) }); }

// ui_kits/goldcup_site/NewsSection.jsx
try { (() => {
/* global React */
const {
  SectionHeader
} = window.DesignSystem_97436f;
function NewsSection() {
  const news = [{
    date: "2026.08.29",
    cat: "重要",
    tone: "accent",
    title: "開設76周年記念ゴールドカップレース 特設サイトを公開しました。"
  }, {
    date: "2026.08.29",
    cat: "ファン",
    tone: "gold",
    title: "京王閣競輪場 選手応援横断幕の掲出について"
  }, {
    date: "2026.09.12",
    cat: "発売",
    tone: "info",
    title: "場外発売所のご案内（一部発売箇所に変更がございます）"
  }, {
    date: "2026.09.20",
    cat: "イベント",
    tone: "gold",
    title: "スペシャルゲストによるトークショー開催決定！"
  }, {
    date: "2026.09.28",
    cat: "来場",
    tone: "info",
    title: "無料送迎バス時刻表について"
  }, {
    date: "2026.10.01",
    cat: "キャンペーン",
    tone: "accent",
    title: "アンケートキャンペーン実施中（締切 10.5 17:00）"
  }, {
    date: "2026.10.02",
    cat: "ライブ",
    tone: "gold",
    title: "京王閣公式YouTubeチャンネルにて毎日生配信！"
  }];
  return /*#__PURE__*/React.createElement("section", {
    className: "gc-section gc-section--news",
    id: "news"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gc-container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gc-section-head"
  }, /*#__PURE__*/React.createElement(SectionHeader, {
    kicker: "News",
    title: "\u304A\u77E5\u3089\u305B"
  }), /*#__PURE__*/React.createElement("span", {
    className: "gc-news-count"
  }, "\u5168", news.length, "\u4EF6 \uFF0F \u67A0\u5185\u3092\u30B9\u30AF\u30ED\u30FC\u30EB")), /*#__PURE__*/React.createElement("div", {
    className: "gc-news"
  }, /*#__PURE__*/React.createElement("ul", {
    className: "gc-news-list"
  }, news.map((n, i) => /*#__PURE__*/React.createElement("li", {
    key: i,
    className: "gc-news-item"
  }, /*#__PURE__*/React.createElement("a", {
    className: "gc-news-link",
    href: n.href || "#"
  }, /*#__PURE__*/React.createElement("time", {
    className: "gc-news-date"
  }, n.date), /*#__PURE__*/React.createElement("span", {
    className: "gc-news-title"
  }, n.title), /*#__PURE__*/React.createElement("span", {
    className: "gc-news-arrow",
    "aria-hidden": "true"
  }, "\u2192"))))))));
}
window.NewsSection = NewsSection;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/goldcup_site/NewsSection.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.SectionHeader = __ds_scope.SectionHeader;

__ds_ns.Countdown = __ds_scope.Countdown;

__ds_ns.RiderCard = __ds_scope.RiderCard;

__ds_ns.ScheduleDay = __ds_scope.ScheduleDay;

})();
