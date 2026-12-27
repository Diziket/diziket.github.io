// Generated from the design export. Page behaviour (state, timers, hover cards).
/* eslint-disable */
import { DCLogic, sendContact, contactLabel } from "./dc";

export class Component extends DCLogic {
  componentDidMount() {
    this.tick = () => this.setState({ now: Date.now() });
    this.clock = setInterval(this.tick, 30000);
    this.rm = window.matchMedia("(prefers-reduced-motion: reduce)");
  }
  componentWillUnmount() {
    clearInterval(this.clock);
    clearInterval(this.rot);
    clearInterval(this.langT);
    clearInterval(this.indT);
    if (this.prObs) this.prObs.disconnect();
    cancelAnimationFrame(this.gRaf);
    clearInterval(this.gT);
    clearInterval(this.gS);
    clearInterval(this.gL);
    if (this.wKill) this.wKill();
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
    if (!this._gRef) {
      const C = [
        { c: "READING, UK", n: "AG Caravela \u00b7 United Kingdom", la: 51.45, lo: -0.97 },
        { c: "AHMEDABAD", n: "Aditya Dental Clinic \u00b7 Ahmedabad", la: 23.03, lo: 72.58 },
        { c: "TAKAKA, NZ", n: "Mandakini \u00b7 New Zealand", la: -40.85, lo: 172.8 },
        { c: "KOLKATA", n: "Four Bridges Loans \u00b7 Kolkata", la: 22.57, lo: 88.36 },
        { c: "RAS AL KHAIMAH", n: "Masar Groups \u00b7 UAE", la: 25.79, lo: 55.94 },
        { c: "VISAKHAPATNAM", n: "Venkat Padma Ortho \u00b7 Visakhapatnam", la: 17.69, lo: 83.22 },
        { c: "PUNE", n: "Pitch Perfect India \u00b7 Pune", la: 18.52, lo: 73.86 },
        { c: "VIJAYAWADA", n: "Aashritha \u00b7 Vijayawada", la: 16.51, lo: 80.65 },
        { c: "BENGALURU", n: "Arthtattva \u00b7 Bengaluru", la: 12.97, lo: 77.59 },
        { c: "KERALA", n: "Neo MLM Software \u00b7 Kerala", la: 11.05, lo: 76.07 },
      ];
      this.GC = C;
      const HQ = { la: 28.74, lo: 77.07 };
      const rad = Math.PI / 180;
      const toV = (la, lo) => [Math.cos(la * rad) * Math.cos(lo * rad), Math.cos(la * rad) * Math.sin(lo * rad), Math.sin(la * rad)];
      const vHQ = toV(HQ.la, HQ.lo);
      const g = (this.g = { clon: 77, clat: 18, act: 0, prog: 0, hold: 0 });
      const scramble = (txt) => {
        clearInterval(this.gS);
        let k = 0;
        const A = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        this.gS = setInterval(() => {
          k++;
          const n = Math.floor((txt.length * k) / 12);
          const s = txt
            .split("")
            .map((ch, i) => (i < n || ch === " " ? ch : A[Math.floor(Math.random() * 26)]))
            .join("");
          if (this.shipEl) this.shipEl.textContent = s;
          if (k >= 12) {
            clearInterval(this.gS);
            if (this.shipEl) this.shipEl.textContent = txt;
          }
        }, 45);
      };
      this.gPick = (i) => {
        g.act = i;
        g.prog = 0;
        g.hold = Date.now() + 9000;
        this.setState({ gAct: i });
        scramble(C[i].n);
      };
      this._gRef = (cv) => {
        if (!cv || this.gCv === cv) return;
        this.gCv = cv;
        const ctx = cv.getContext("2d");
        if (!ctx) return;
        const S = 560,
          dpr = Math.min(2, window.devicePixelRatio || 1);
        cv.width = S * dpr;
        cv.height = S * dpr;
        ctx.scale(dpr, dpr);
        const R = 200,
          cx = S / 2,
          cy = S / 2;
        const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const proj = (v, h) => {
          const c1 = Math.cos(-g.clon * rad),
            s1 = Math.sin(-g.clon * rad);
          const x1 = v[0] * c1 - v[1] * s1,
            y1 = v[0] * s1 + v[1] * c1;
          const c2 = Math.cos(g.clat * rad),
            s2 = Math.sin(g.clat * rad);
          const x2 = x1 * c2 + v[2] * s2,
            z2 = -x1 * s2 + v[2] * c2;
          return [cx + y1 * R * h, cy - z2 * R * h, x2, h];
        };
        const MER = [],
          PAR = [];
        for (let lo = -180; lo < 180; lo += 20) {
          const p = [];
          for (let la = -90; la <= 90; la += 6) p.push(toV(la, lo));
          MER.push(p);
        }
        for (let la = -60; la <= 60; la += 20) {
          const p = [];
          for (let lo = -180; lo <= 180; lo += 6) p.push(toV(la, lo));
          PAR.push(p);
        }
        const arcPts = (b) => {
          const d = Math.max(-1, Math.min(1, vHQ[0] * b[0] + vHQ[1] * b[1] + vHQ[2] * b[2]));
          const w = Math.acos(d),
            sw = Math.sin(w) || 1;
          const pts = [];
          for (let i = 0; i <= 48; i++) {
            const t = i / 48;
            const A = Math.sin((1 - t) * w) / sw,
              B = Math.sin(t * w) / sw;
            pts.push([
              [A * vHQ[0] + B * b[0], A * vHQ[1] + B * b[1], A * vHQ[2] + B * b[2]],
              1 + 0.32 * Math.sin(Math.PI * t) * (w / Math.PI + 0.3),
            ]);
          }
          return pts;
        };
        const ARCS = C.map((c) => arcPts(toV(c.la, c.lo)));
        const vis = (q) => q[2] > 0 || Math.hypot(q[0] - cx, q[1] - cy) > R;
        const stroke = (pts, upto, col, w) => {
          ctx.lineWidth = w;
          ctx.strokeStyle = col;
          let prev = null;
          const n = Math.floor(upto * (pts.length - 1));
          for (let i = 0; i <= n; i++) {
            const q = proj(pts[i][0], pts[i][1]);
            if (prev && vis(q) && vis(prev)) {
              ctx.beginPath();
              ctx.moveTo(prev[0], prev[1]);
              ctx.lineTo(q[0], q[1]);
              ctx.stroke();
            }
            prev = q;
          }
          return prev;
        };
        const frame = (now) => {
          const tgt = C[g.act];
          let dlo = ((tgt.lo - HQ.lo + 540) % 360) - 180;
          const mlo = HQ.lo + dlo / 2,
            mla = ((HQ.la + tgt.la) / 2) * 0.7;
          const dl = ((mlo - g.clon + 540) % 360) - 180;
          const k = reduce ? 1 : 0.03;
          g.clon += dl * k;
          g.clat += (mla - g.clat) * k;
          g.prog = reduce ? 1 : Math.min(1, g.prog + 0.014);
          ctx.clearRect(0, 0, S, S);
          ctx.save();
          ctx.translate(cx, cy);
          const rot = reduce ? 0 : now * 0.00003;
          for (let i = 0; i < 120; i++) {
            const a = i * 3 * rad + rot;
            const lg = i % 10 === 0;
            const r1 = R + 34,
              r2 = r1 + (lg ? 11 : 5);
            ctx.strokeStyle = lg ? "rgba(10,13,26,0.42)" : "rgba(10,13,26,0.18)";
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(Math.cos(a) * r1, Math.sin(a) * r1);
            ctx.lineTo(Math.cos(a) * r2, Math.sin(a) * r2);
            ctx.stroke();
          }
          ctx.beginPath();
          ctx.arc(0, 0, R + 34, 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(10,13,26,0.10)";
          ctx.stroke();
          ctx.strokeStyle = "rgba(10,13,26,0.5)";
          ctx.beginPath();
          ctx.moveTo(-7, -(R + 62));
          ctx.lineTo(7, -(R + 62));
          ctx.moveTo(0, -(R + 69));
          ctx.lineTo(0, -(R + 55));
          ctx.stroke();
          ctx.restore();
          const grd = ctx.createRadialGradient(cx - 70, cy - 80, 10, cx, cy, R);
          grd.addColorStop(0, "#FFFFFF");
          grd.addColorStop(1, "#EAF0FF");
          ctx.beginPath();
          ctx.arc(cx, cy, R, 0, Math.PI * 2);
          ctx.fillStyle = grd;
          ctx.fill();
          ctx.lineWidth = 1.3;
          ctx.strokeStyle = "rgba(10,13,26,0.45)";
          ctx.stroke();
          ctx.lineWidth = 1;
          const grid = (pts) => {
            let prev = null;
            for (const p of pts) {
              const q = proj(p, 1);
              if (prev) {
                ctx.strokeStyle = q[2] > 0 && prev[2] > 0 ? "rgba(10,13,26,0.20)" : "rgba(10,13,26,0.05)";
                ctx.beginPath();
                ctx.moveTo(prev[0], prev[1]);
                ctx.lineTo(q[0], q[1]);
                ctx.stroke();
              }
              prev = q;
            }
          };
          MER.forEach(grid);
          PAR.forEach(grid);
          ARCS.forEach((a, i) => {
            if (i !== g.act) stroke(a, 1, "rgba(31,79,224,0.13)", 1);
          });
          const head = stroke(ARCS[g.act], g.prog, "#1F4FE0", 1.8);
          if (head && g.prog < 1 && vis(head)) {
            ctx.fillStyle = "#1F4FE0";
            ctx.beginPath();
            ctx.arc(head[0], head[1], 3.5, 0, 7);
            ctx.fill();
          }
          C.forEach((c, i) => {
            const q = proj(toV(c.la, c.lo), 1);
            if (q[2] < 0) return;
            const on = i === g.act;
            ctx.globalAlpha = Math.min(1, q[2] * 3);
            ctx.strokeStyle = on ? "#1F4FE0" : "rgba(10,13,26,0.65)";
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(q[0] - 5, q[1]);
            ctx.lineTo(q[0] + 5, q[1]);
            ctx.moveTo(q[0], q[1] - 5);
            ctx.lineTo(q[0], q[1] + 5);
            ctx.stroke();
            if (on && g.prog >= 1) {
              ctx.beginPath();
              ctx.arc(q[0], q[1], 9 + 3 * Math.sin(now / 260), 0, 7);
              ctx.stroke();
            }
            ctx.font = '500 11px "JetBrains Mono", monospace';
            if (on) {
              ctx.fillStyle = "#1F4FE0";
              ctx.fillText(c.c, q[0] + 10, q[1] - 6);
            }
            ctx.globalAlpha = 1;
          });
          const h = proj(vHQ, 1);
          if (h[2] > 0) {
            ctx.fillStyle = "#0A0D1A";
            ctx.beginPath();
            ctx.arc(h[0], h[1], 4, 0, 7);
            ctx.fill();
            ctx.strokeStyle = "rgba(10,13,26,0.45)";
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.arc(h[0], h[1], 11, 0, 7);
            ctx.stroke();
            ctx.textAlign = "right";
            ctx.font = '500 10px "JetBrains Mono", monospace';
            ctx.fillStyle = "rgba(10,13,26,0.5)";
            ctx.fillText("HQ", h[0] - 18, h[1] - 8);
            ctx.font = "600 13px Inter, sans-serif";
            ctx.fillStyle = "#0A0D1A";
            ctx.fillText("Diziket · Delhi", h[0] - 18, h[1] + 8);
            ctx.textAlign = "left";
          }
          if (!reduce) this.gRaf = requestAnimationFrame(frame);
        };
        this.gRaf = requestAnimationFrame(frame);
        const fmt = (v, w) => (v < 0 ? "−" : "+") + Math.abs(v).toFixed(2).padStart(w, "0");
        this.gL = setInterval(() => {
          const _t = "LAT " + fmt(g.clat, 5) + "° · LON " + fmt(((g.clon + 540) % 360) - 180, 6) + "°";
          if (this.gllEl) this.gllEl.textContent = _t;
        }, 300);
        if (!reduce)
          this.gT = setInterval(() => {
            if (Date.now() < g.hold) return;
            const i = (g.act + 1) % C.length;
            g.act = i;
            g.prog = 0;
            scramble(C[i].n);
          }, 3600);
      };
    }
    const GS = this.state || {};
    const gAct = GS.gAct || 0;
    const gc = {};
    this.GC.forEach((c, i) => {
      const on = i === gAct;
      gc["bg" + i] = on ? "#EEF2FE" : "#FFFFFF";
      gc["ln" + i] = on ? "#1F4FE0" : "#E4E8F1";
      gc["fg" + i] = on ? "#1F4FE0" : "#8A90A6";
      gc["p" + i] = () => this.gPick(i);
    });
    if (!this._wRef) {
      const ACC = [
        "#1F4FE0",
        "#2BB3A3",
        "#C2552D",
        "#C99A4E",
        "#7C93D6",
        "#25D366",
        "#D9A441",
        "#8E5BD9",
        "#1F4FE0",
        "#2BB3A3",
        "#C2552D",
        "#C99A4E",
        "#7C93D6",
        "#25D366",
        "#D9A441",
        "#8E5BD9",
        "#1F4FE0",
        "#2BB3A3",
      ];
      const S = (this.wS = { pos: 0 });
      this._wRef = (root) => {
        if (!root || this.wRoot === root) return;
        if (this.wKill) this.wKill();
        this.wRoot = root;
        const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const $ = (q) => root.querySelector(q),
          $$ = (q) => Array.prototype.slice.call(root.querySelectorAll(q));
        const stage = $(".wstage"),
          wrapEl = $(".wwrap"),
          cards = $$(".wc"),
          infos = $$(".wi"),
          dots = $$(".wdot");
        const glow = $(".wglow"),
          cur = $(".wcur"),
          curT = cur.firstChild,
          numEl = $(".wnum"),
          bar = $(".wbar i");
        const AUTO = 5200,
          TAU = 190;
        const N = cards.length;
        let pos = S.pos,
          target = Math.round(pos),
          raf = 0,
          last = 0,
          el = 0,
          act = -1,
          lastLayout = NaN;
        let drag = null,
          hover = false,
          inView = true,
          wheelT = 0,
          wheeling = false,
          cx = 0,
          cy = 0,
          tx = 0,
          ty = 0,
          mouse = false;
        let peekC = null,
          peekT = 0,
          overAct = false;
        const wrap = (d) => {
          if (N < 2) return 0;
          d = ((d % N) + N) % N;
          return d > N / 2 ? d - N : d;
        };
        const W = () => cards[0].offsetWidth || 700;
        const load = (c) => {
          const im = c.querySelector("img[data-src]");
          if (im) {
            im.src = im.dataset.src;
            im.removeAttribute("data-src");
          }
        };
        const layout = () => {
          const w = W();
          for (let i = 0; i < N; i++) {
            const c = cards[i],
              d = wrap(i - pos),
              a = Math.abs(d),
              s = d < 0 ? -1 : 1;
            const x = s * (Math.min(a, 1) * 0.64 + Math.max(a - 1, 0) * 0.36) * w;
            const z = -Math.min(a, 3) * 280;
            const ry = -s * Math.min(a, 1) * 42;
            const op = Math.max(0, Math.min(1, 2.7 - a));
            c.style.visibility = op < 0.01 ? "hidden" : "visible";
            c.style.opacity = op.toFixed(3);
            c.style.zIndex = String(100 - Math.round(a * 10));
            c.style.transform =
              "translate(-50%, -50%) translate3d(" + x.toFixed(1) + "px, 0, " + z.toFixed(1) + "px) rotateY(" + ry.toFixed(2) + "deg)";
            c.style.setProperty("--dim", Math.min(a, 1).toFixed(3));
            if (a < 2.5) load(c);
          }
          const k = ((Math.round(pos) % N) + N) % N;
          if (k !== act) setActive(k);
        };
        const setActive = (i) => {
          const first = act === -1;
          act = i;
          unpeek();
          infos.forEach((x) => x.classList.toggle("on", +x.dataset.i === i));
          dots.forEach((x) => x.classList.toggle("on", +x.dataset.i === i));
          if (!first) {
            numEl.classList.remove("roll");
            void numEl.offsetWidth;
            numEl.classList.add("roll");
          }
          numEl.textContent = String(i + 1).padStart(2, "0");
          glow.style.backgroundColor = ACC[i % ACC.length];
          cards.forEach((c, j) => c.classList.toggle("act", j === i));
          el = 0;
        };
        const peek = (c) => {
          if (peekC === c) return;
          unpeek();
          peekC = c;
          c.classList.add("peek");
          const im = c.querySelector(".wsimg"),
            fr = c.querySelector(".wshot");
          if (im && fr) {
            const go = () => {
              if (peekC !== c) return;
              const dy = Math.max(0, im.offsetHeight - fr.clientHeight);
              im.style.transition = "transform " + Math.max(2.5, dy / 420).toFixed(2) + "s cubic-bezier(.45,.05,.55,.95) .35s";
              im.style.transform = "translate3d(0," + -dy + "px,0)";
            };
            if (im.complete && im.naturalHeight) go();
            else im.addEventListener("load", go, { once: true });
          }
        };
        const unpeek = () => {
          if (!peekC) return;
          const c = peekC;
          peekC = null;
          c.classList.remove("peek");
          const im = c.querySelector(".wsimg");
          if (im) {
            im.style.transition = "transform .9s cubic-bezier(.2,.8,.2,1)";
            im.style.transform = "translate3d(0,0,0)";
          }
        };
        const go = (k) => {
          target = Math.round(target) + k;
          el = 0;
          kick();
        };
        const goTo = (i) => {
          const r = Math.round(pos);
          target = r + wrap(i - r);
          el = 0;
          kick();
        };
        const frame = (now) => {
          raf = 0;
          const dt = Math.min(64, last ? now - last : 16);
          last = now;
          if (wheeling && now - wheelT > 160) {
            wheeling = false;
            target = Math.round(pos);
          }
          if (!drag && !wheeling && pos !== target) {
            pos += (target - pos) * (1 - Math.exp(-dt / TAU));
            if (Math.abs(target - pos) < 0.0008) pos = target;
          }
          S.pos = pos;
          if (pos !== lastLayout) {
            layout();
            lastLayout = pos;
          }
          if (peekT && now >= peekT && overAct && !drag && pos === target) {
            peekT = 0;
            peek(cards[act]);
          }
          const running = !rm && !hover && !drag && N > 1 && !document.hidden;
          if (running) {
            el += dt;
            if (el >= AUTO) go(1);
          }
          bar.style.transform = "scaleX(" + Math.min(1, el / AUTO).toFixed(4) + ")";
          if (mouse) {
            const q = 1 - Math.exp(-dt / 70);
            cx += (tx - cx) * q;
            cy += (ty - cy) * q;
            cur.style.transform = "translate3d(" + cx.toFixed(1) + "px, " + cy.toFixed(1) + "px, 0) translate(-50%, -50%)";
          }
          if (inView) raf = requestAnimationFrame(frame);
        };
        const kick = () => {
          if (!raf) {
            last = 0;
            raf = requestAnimationFrame(frame);
          }
        };
        const track = (e) => {
          const over = e.target.closest && e.target.closest(".wc");
          const onAct = !!(over && +over.dataset.i === act) && !drag;
          if (onAct && !overAct) {
            overAct = true;
            peekT = performance.now() + 220;
          }
          if (!onAct && overAct) {
            overAct = false;
            peekT = 0;
            unpeek();
          }
          cur.classList.toggle("hide", onAct);
          cur.classList.toggle("big", !!(over && +over.dataset.i !== act));
          curT.textContent = over && +over.dataset.i !== act ? "VIEW" : "DRAG";
        };
        const onDown = (e) => {
          if (e.button !== undefined && e.button !== 0) return;
          if (e.target.closest && e.target.closest(".wcs")) return;
          drag = { x0: e.clientX, p0: pos, moved: false, hist: [[performance.now(), e.clientX]], t: e.target };
          stage.classList.add("grab");
          cur.classList.add("down");
          kick();
        };
        const onMove = (e) => {
          if (e.pointerType === "mouse") {
            const r = wrapEl.getBoundingClientRect();
            tx = e.clientX - r.left;
            ty = e.clientY - r.top;
            if (!mouse && hover) {
              mouse = true;
              cx = tx;
              cy = ty;
              wrapEl.classList.add("mouse");
            }
          }
          if (drag) {
            const dx = e.clientX - drag.x0;
            if (!drag.moved && Math.abs(dx) > 6) {
              drag.moved = true;
              unpeek();
              overAct = false;
              peekT = 0;
              try {
                stage.setPointerCapture(e.pointerId);
              } catch (_) {}
            }
            if (drag.moved) {
              pos = drag.p0 - dx / (W() * 0.64);
              drag.hist.push([performance.now(), e.clientX]);
              if (drag.hist.length > 6) drag.hist.shift();
            }
          }
          if (hover) track(e);
          kick();
        };
        const onUp = (e) => {
          if (!drag) return;
          const d = drag;
          drag = null;
          stage.classList.remove("grab");
          cur.classList.remove("down");
          if (!d.moved) {
            const c = d.t.closest && d.t.closest(".wc");
            if (c && +c.dataset.i !== act) goTo(+c.dataset.i);
            return;
          }
          const h = d.hist,
            a = h[0],
            b = h[h.length - 1],
            v = (b[1] - a[1]) / Math.max(1, b[0] - a[0]);
          const proj = pos - (v * 260) / (W() * 0.64);
          target = Math.round(Math.max(pos - 3, Math.min(pos + 3, proj)));
          el = 0;
          kick();
        };
        const onWheel = (e) => {
          if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || N < 2) return;
          e.preventDefault();
          wheeling = true;
          wheelT = performance.now();
          unpeek();
          pos += e.deltaX / (W() * 1.2);
          el = 0;
          kick();
        };
        const onKey = (e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            go(1);
          }
          if (e.key === "ArrowLeft") {
            e.preventDefault();
            go(-1);
          }
        };
        const onEnter = (e) => {
          hover = true;
          if (e.pointerType === "mouse") {
            mouse = true;
            const r = wrapEl.getBoundingClientRect();
            cx = tx = e.clientX - r.left;
            cy = ty = e.clientY - r.top;
            wrapEl.classList.add("mouse");
          }
        };
        const onLeave = () => {
          hover = false;
          mouse = false;
          overAct = false;
          peekT = 0;
          wrapEl.classList.remove("mouse");
          unpeek();
        };
        stage.addEventListener("pointerdown", onDown);
        stage.addEventListener("pointerenter", onEnter);
        stage.addEventListener("pointerleave", onLeave);
        window.addEventListener("pointermove", onMove, { passive: true });
        window.addEventListener("pointerup", onUp);
        window.addEventListener("pointercancel", onUp);
        stage.addEventListener("wheel", onWheel, { passive: false });
        stage.addEventListener("keydown", onKey);
        stage.addEventListener("dragstart", (e) => e.preventDefault());
        stage.addEventListener("click", (e) => {
          const c = e.target.closest(".wcs");
          if (c && c.getAttribute("href") === "#") e.preventDefault();
        });
        $(".wprev").addEventListener("click", () => go(-1));
        $(".wnext").addEventListener("click", () => go(1));
        dots.forEach((d) => d.addEventListener("click", () => goTo(+d.dataset.i)));
        let io = null;
        if (window.IntersectionObserver) {
          io = new IntersectionObserver(
            (es) => {
              inView = es[0].isIntersecting;
              if (inView) kick();
            },
            { rootMargin: "120px" },
          );
          io.observe(wrapEl);
        }
        layout();
        kick();
        this.wKill = () => {
          cancelAnimationFrame(raf);
          raf = 0;
          inView = false;
          if (io) io.disconnect();
          window.removeEventListener("pointermove", onMove);
          window.removeEventListener("pointerup", onUp);
          window.removeEventListener("pointercancel", onUp);
        };
      };
      this._shipRef = (e) => {
        this.shipEl = e;
      };
      this._gllRef = (e) => {
        this.gllEl = e;
      };
    }
    const GX = { gRef: this._gRef, gc, wRef: this._wRef, shipRef: this._shipRef, gllRef: this._gllRef };

    return {
      ...GX,
      ist,
      eng,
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
