// Generated from the design export. Page behaviour (state, timers, hover cards).
/* eslint-disable */
import { DCLogic, sendContact, contactLabel } from "./dc";

export class Component extends DCLogic {
  componentDidMount() {
    this.tick = () => this.setState({ now: Date.now() });
    this.clock = setInterval(this.tick, 30000);
    this.rm = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!this.rm.matches) this.indT = null;
  }
  componentWillUnmount() {
    if (this.hwKill) this.hwKill();
    clearInterval(this.clock);
    clearInterval(this.rot);
    clearInterval(this.langT);
    clearInterval(this.indT);
    if (this.prObs) this.prObs.disconnect();
  }
  renderVals() {
    const ist = "";
    const done = this.state && this.state.sent;
    const st = this.state || {};
    const plat = st.plat || 0,
      opts = st.opts || {};
    const OPTS = [
      "A page for each service",
      "Hindi and regional languages",
      "Online bookings",
      "Leads to WhatsApp",
      "Online store",
      "Blog and SEO setup",
    ];
    const v = {};
    [0, 1, 2].forEach((i) => {
      const on = plat === i;
      v["plat" + i] = () => {
        if ((this.state.plat || 0) !== i) this.setState({ plat: i });
      };
      v["pOn" + i] = on;
      v["pcBg" + i] = on ? "#FFFFFF" : "rgba(255,255,255,0.45)";
      v["pcLine" + i] = on ? "#C9D5FF" : "rgba(255,255,255,0.9)";
      v["pcSh" + i] = on ? "0 24px 60px rgba(31,79,224,0.14)" : "none";
      v["pcY" + i] = on ? -6 : 0;
      v["pcIb" + i] = on ? "#1F4FE0" : "#FFFFFF";
      v["pcIf" + i] = on ? "#FFFFFF" : "#1F4FE0";
      v["pcCb" + i] = on ? "#1F4FE0" : "transparent";
      v["pcCf" + i] = on ? "#FFFFFF" : "#1F4FE0";
      v["pcCl" + i] = on ? "#1F4FE0" : "#C9D5FF";
      v["pcCt" + i] = on ? "✓ Selected" : "Choose this";
    });
    OPTS.forEach((o, i) => {
      const on = !!opts[i];
      v["opt" + i] = () => this.setState({ opts: Object.assign({}, opts, { [i]: !on }) });
      v["oOn" + i] = on;
      v["oBg" + i] = on ? "#EEF2FE" : "#FFFFFF";
      v["oLine" + i] = on ? "#1F4FE0" : "#E4E8F1";
      v["oTrack" + i] = on ? "#1F4FE0" : "#DDE2EC";
      v["oKnob" + i] = on ? 21 : 3;
    });
    const picked = OPTS.filter((o, i) => opts[i]).map((t) => ({ t }));
    const LANGS = [
      { name: "English", en: "English", code: "en", dir: "ltr", h: "Healthy smiles, close to home.", b: "Book appointment" },
      { name: "हिन्दी", en: "Hindi", code: "hi", dir: "ltr", h: "घर के पास, स्वस्थ मुस्कान।", b: "अपॉइंटमेंट बुक करें" },
      { name: "বাংলা", en: "Bengali", code: "bn", dir: "ltr", h: "বাড়ির কাছেই সুস্থ হাসি।", b: "অ্যাপয়েন্টমেন্ট বুক করুন" },
      { name: "தமிழ்", en: "Tamil", code: "ta", dir: "ltr", h: "வீட்டின் அருகிலேயே ஆரோக்கியமான புன்னகை.", b: "முன்பதிவு செய்யுங்கள்" },
      { name: "తెలుగు", en: "Telugu", code: "te", dir: "ltr", h: "ఇంటి దగ్గరే ఆరోగ్యకరమైన చిరునవ్వు.", b: "అపాయింట్‌మెంట్ బుక్ చేయండి" },
      { name: "मराठी", en: "Marathi", code: "mr", dir: "ltr", h: "घराजवळच निरोगी हास्य.", b: "अपॉइंटमेंट बुक करा" },
      { name: "ગુજરાતી", en: "Gujarati", code: "gu", dir: "ltr", h: "ઘરની નજીક જ સ્વસ્થ સ્મિત.", b: "એપોઇન્ટમેન્ટ બુક કરો" },
      { name: "ಕನ್ನಡ", en: "Kannada", code: "kn", dir: "ltr", h: "ಮನೆಯ ಹತ್ತಿರವೇ ಆರೋಗ್ಯಕರ ನಗು.", b: "ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಬುಕ್ ಮಾಡಿ" },
      { name: "മലയാളം", en: "Malayalam", code: "ml", dir: "ltr", h: "വീടിനടുത്ത് തന്നെ ആരോഗ്യമുള്ള പുഞ്ചിരി.", b: "അപ്പോയിന്റ്മെന്റ് ബുക്ക് ചെയ്യൂ" },
      { name: "ਪੰਜਾਬੀ", en: "Punjabi", code: "pa", dir: "ltr", h: "ਘਰ ਦੇ ਨੇੜੇ ਹੀ ਸਿਹਤਮੰਦ ਮੁਸਕਾਨ।", b: "ਅਪੌਇੰਟਮੈਂਟ ਬੁੱਕ ਕਰੋ" },
      { name: "اردو", en: "Urdu", code: "ur", dir: "rtl", h: "گھر کے قریب، صحت مند مسکراہٹ۔", b: "اپوائنٹمنٹ بک کریں" },
      { name: "العربية", en: "Arabic", code: "ar", dir: "rtl", h: "ابتسامات صحية، قريبة من منزلك.", b: "احجز موعدًا" },
      {
        name: "Français",
        en: "French",
        code: "fr",
        dir: "ltr",
        h: "Des sourires en bonne santé, près de chez vous.",
        b: "Prendre rendez-vous",
      },
      { name: "Deutsch", en: "German", code: "de", dir: "ltr", h: "Gesundes Lächeln, ganz in Ihrer Nähe.", b: "Termin buchen" },
      { name: "Español", en: "Spanish", code: "es", dir: "ltr", h: "Sonrisas sanas, cerca de casa.", b: "Reservar cita" },
    ];
    const li = ((this.state && this.state.lang) || 0) % LANGS.length;
    const langs = LANGS.map((l, i) =>
      Object.assign({}, l, {
        on: i === li,
        fg: i === li ? "#0A0D1A" : "#EEF1FF",
        bg: i === li ? "#FFFFFF" : "transparent",
        line: i === li ? "#FFFFFF" : "#2A3256",
        pick: () => {
          this.langHold = true;
          this.setState({ lang: i });
        },
      }),
    );
    const INDS = ["Real Estate", "Healthcare", "Education", "E-commerce", "Finance", "Hospitality", "Technology", "Management"];
    const ia = ((this.state && this.state.ind) || 0) % INDS.length;
    const inds = INDS.map((d, i) => ({ bar: i === ia ? 28 : 8, barc: i === ia ? "#1F4FE0" : "#D5DBE8" }));
    const acc = {};
    INDS.forEach((d, i) => {
      const on = i === ia;
      acc["b" + i] = on ? "#1F4FE0" : "#E4E8F1";
      acc["s" + i] = on ? "0 24px 50px rgba(31,79,224,0.16)" : "0 6px 18px rgba(10,13,26,0.04)";
      acc["y" + i] = on ? -6 : 0;
      acc["z" + i] = on ? 1.05 : 1;
      acc["ab" + i] = on ? "#1F4FE0" : "#F1F3F8";
      acc["af" + i] = on ? "#FFFFFF" : "#5A6178";
      acc["p" + i] = () => {
        this.indHold = true;
        if ((this.state.ind || 0) % INDS.length !== i) this.setState({ ind: i });
      };
    });
    const ea = ((this.state && this.state.eng) || 0) % 8;
    const eng = {};
    for (let i = 0; i < 8; i++) {
      const on = i === ea;
      eng["on" + i] = on;
      eng["b" + i] = on ? "#EEF2FE" : "#FFFFFF";
      eng["l" + i] = on ? "#1F4FE0" : "#E4E8F1";
      eng["y" + i] = on ? -3 : 0;
      eng["o" + i] = on ? 1 : 0;
      eng["t" + i] = on ? 0 : 8;
      eng["p" + i] = () => {
        this.engHold = true;
        if (ea !== i) this.setState({ eng: i });
      };
    }
    const PS = this.state || {};
    const pt = PS.pt || 0,
      psv = PS.ps || 0,
      pr = {};
    for (let i = 0; i < 8; i++) {
      const on = i === pt;
      pr["d" + i] = on ? "flex" : "none";
      pr["a" + i] = on;
      pr["b" + i] = on ? "#0A0D1A" : "#FFFFFF";
      pr["f" + i] = on ? "#FFFFFF" : "#0A0D1A";
      pr["l" + i] = on ? "#0A0D1A" : "#DDE2EC";
      pr["p" + i] = () => {
        if (pt !== i) this.setState({ pt: i });
      };
    }
    for (let k = 0; k < 3; k++) {
      const on = k === psv;
      pr["sd" + k] = on ? "flex" : "none";
      pr["sa" + k] = on;
      pr["sb" + k] = on ? "#FFFFFF" : "transparent";
      pr["sf" + k] = on ? "#0A0D1A" : "#5A6178";
      pr["s" + k] = () => {
        if (psv !== k) this.setState({ ps: k });
      };
    }
    const SVD = {
      web: ["Websites", "/services/website-design-development"],
      app: ["App development", "/services/app-development"],
      ux: ["UI/UX design", "/services/ui-ux-design"],
      seo: ["SEO & AI SEO", "/services/search-engine-optimization"],
      ads: ["SEM & PPC", "/services/search-engine-marketing"],
      soc: ["Social media management", "/services/social-media-management"],
      sads: ["Social media marketing", "/services/social-media-marketing"],
      mail: ["Email marketing", "/services/email-marketing"],
      gfx: ["Graphic design", "/services/graphic-designing"],
      logo: ["Logo design", "/services/logo-design"],
      copy: ["Content writing", "/services/content-writing"],
      ai: ["AI & automation", "/services/ai-services"],
      str: ["Digital strategy & consulting", "/services/consultancy"],
    };
    const FIND = [
      [
        "More calls and leads",
        [
          ["seo", "Get found on Google and Maps by people nearby."],
          ["ads", "Calls from people searching right now."],
          ["web", "A site that turns visits into enquiries."],
        ],
      ],
      [
        "A new or better website",
        [
          ["web", "Built fast, for phones first."],
          ["ux", "Flows that make booking and buying easy."],
          ["copy", "Words that rank and sell."],
        ],
      ],
      [
        "Save my team’s time",
        [
          ["ai", "Chatbots and automations for repeat tasks."],
          ["mail", "Emails that send themselves."],
          ["str", "Find which tasks are worth automating."],
        ],
      ],
      [
        "A brand people remember",
        [
          ["logo", "A logo and brand kit."],
          ["gfx", "Designs that match, everywhere."],
          ["soc", "A feed that looks like you."],
        ],
      ],
    ];
    const gi = (this.state && this.state.goal) || 0;
    const sv = {
      goals: FIND.map((f, i) => ({
        t: f[0],
        on: i === gi ? "true" : "false",
        cls: i === gi ? "fchip on" : "fchip",
        pick: () => {
          if ((this.state.goal || 0) !== i) this.setState({ goal: i });
        },
      })),
      recs: FIND[gi][1].map((r, j) => ({ name: SVD[r[0]][0], href: SVD[r[0]][1], why: r[1], n: "0" + (j + 1), d: j })),
    };
    if (!this._hwRef)
      this._hwRef = (root) => {
        if (!root || this.hwRoot === root) return;
        if (this.hwKill) this.hwKill();
        this.hwRoot = root;
        const nodes = Array.prototype.slice.call(root.querySelectorAll(".hw-node")),
          cards = Array.prototype.slice.call(root.querySelectorAll(".hw-card")),
          fill = root.querySelector(".hw-fill");
        const n = cards.length;
        let s = 0,
          hold = 0,
          t = 0,
          inView = true;
        const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const set = (k) => {
          s = k;
          nodes.forEach((x, i) => {
            x.classList.toggle("on", i === k);
            x.classList.toggle("done", i <= k);
          });
          cards.forEach((x, i) => {
            x.classList.toggle("on", i === k);
            x.setAttribute("aria-current", i === k ? "step" : "false");
          });
          if (fill) fill.style.strokeDashoffset = String(n > 1 ? 100 - (k / (n - 1)) * 100 : 0);
        };
        cards.forEach((c, i) => {
          const pick = () => {
            hold = Date.now() + 9000;
            set(i);
          };
          c.addEventListener("click", pick);
          c.addEventListener("mouseenter", pick);
          c.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              pick();
            }
          });
        });
        set(0);
        let io = null;
        if (window.IntersectionObserver) {
          io = new IntersectionObserver(
            (es) => {
              inView = es[0].isIntersecting;
            },
            { threshold: 0.25 },
          );
          io.observe(root);
        }
        if (!rm && n > 1)
          t = setInterval(() => {
            if (!inView || Date.now() < hold) return;
            set((s + 1) % n);
          }, 3200);
        this.hwKill = () => {
          clearInterval(t);
          if (io) io.disconnect();
        };
      };
    return {
      sv,
      hwRef: this._hwRef,
      ist,
      eng,
      pr,
      inds,
      acc,
      indX: -Math.min(ia, INDS.length - 4) * 298,
      indPrev: () => {
        this.indHold = true;
        this.setState({ ind: (ia + INDS.length - 1) % INDS.length });
      },
      indNext: () => {
        this.indHold = true;
        this.setState({ ind: (ia + 1) % INDS.length });
      },
      indOut: () => {
        this.indHold = false;
      },
      L: LANGS[li],
      langs,
      sendLabel: contactLabel(this.state),
      sent: (e) => sendContact(e, this),
      ...v,
      picked,
      count: picked.length,
    };
  }
}
