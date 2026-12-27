// Generated from the design export. Page behaviour (state, timers, hover cards).
/* eslint-disable */
import { DCLogic, sendContact, contactLabel } from "./dc";

export class Component extends DCLogic {
  componentDidMount() {
    this.tick = () => this.setState({ now: Date.now() });
    this.clock = setInterval(this.tick, 30000);
    this.rm = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!this.rm.matches)
      this.indT = setInterval(() => {
        if (!this.indHold) this.indMove(((this.state && this.state.ind) || 0) + 1);
      }, 3200);
  }
  // Industries carousel position. The track holds the 8 cards twice, so it can keep
  // moving forward; once past the last real card it snaps back by 8 with no animation
  // (the copy looks identical), which makes the loop seamless.
  indMove(to) {
    const N = 8;
    const unsnap = () => requestAnimationFrame(() => requestAnimationFrame(() => this.setState({ indSnap: false })));
    if (to < 0) {
      this.setState({ ind: N, indSnap: true });
      requestAnimationFrame(() => requestAnimationFrame(() => this.setState({ ind: N - 1, indSnap: false })));
      return;
    }
    this.setState({ ind: Math.min(to, 2 * N - 1), indSnap: false });
    clearTimeout(this.indWrap);
    if (to >= N)
      this.indWrap = setTimeout(() => {
        const c = this.state.ind || 0;
        if (c >= N) {
          this.setState({ ind: c - N, indSnap: true });
          unsnap();
        }
      }, 850);
  }
  componentWillUnmount() {
    clearInterval(this.clock);
    clearInterval(this.rot);
    clearInterval(this.langT);
    clearInterval(this.indT);
    clearTimeout(this.indWrap);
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
        const pos = this.state.ind || 0;
        if (pos % INDS.length !== i) this.indMove(pos >= INDS.length ? i + INDS.length : i);
      };
    });
    if (!this._prRef)
      this._prRef = (el) => {
        if (!el || this.prObs || typeof IntersectionObserver === "undefined") return;
        this.prObs = new IntersectionObserver(
          (es) => {
            const e = es[es.length - 1];
            const r = e.isIntersecting ? e.intersectionRatio : 0;
            const st = this.state || {};
            if (!st.prArmed) {
              if (r < 0.5) this.setState({ prArmed: true, prOn: false });
              return;
            }
            const on = r >= 0.55;
            if (on !== !!st.prOn) this.setState({ prOn: on });
          },
          { threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.55, 0.6, 0.7, 0.8, 0.9, 1] },
        );
        this.prObs.observe(el);
      };
    const pst = this.state || {};
    return {
      ist,
      prRef: this._prRef,
      prCls: !pst.prArmed ? "pr-dark" : pst.prOn ? "pr-dark pr-full pr-strike" : "",
      baW: pst.ba == null ? 50 : pst.ba,
      baR: 100 - (pst.ba == null ? 50 : pst.ba),
      baLo: (pst.ba == null ? 50 : pst.ba) > 12 ? 1 : 0,
      baRo: (pst.ba == null ? 50 : pst.ba) < 88 ? 1 : 0,
      baSet: (e) => {
        const v = Number(e && e.target ? e.target.value : 50);
        if (v !== this.state.ba) this.setState({ ba: v });
      },
      inds,
      acc,
      indX: -(st.ind || 0) * 298,
      indSnap: !!st.indSnap,
      indPrev: () => {
        this.indHold = true;
        this.indMove((this.state.ind || 0) - 1);
      },
      indNext: () => {
        this.indHold = true;
        this.indMove((this.state.ind || 0) + 1);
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
