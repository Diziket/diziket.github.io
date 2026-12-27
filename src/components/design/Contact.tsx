"use client";
// Generated from the design export (Contact). Edit the copy here; layout and styles come from the design.
/* eslint-disable @typescript-eslint/no-explicit-any, @next/next/no-img-element */
import { useDC } from "./dc";
import { Component } from "./Contact.logic";
import "./Contact.css";

export function ContactPage() {
  const v: any = useDC(Component);
  return (
    <div
      className="dz dz-contact"
      style={{
        backgroundColor: "#FFFFFF",
        backgroundImage: "radial-gradient(rgba(10,13,26,0.14) 1px, transparent 1.5px)",
        backgroundSize: "28px 28px",
        color: "#0A0D1A",
        fontFamily: "var(--font-inter), sans-serif",
        overflow: "clip",
      }}
    >
      {" "}
      <section
        style={{
          maxWidth: "1240px",
          margin: "0 auto",
          paddingLeft: "24px",
          paddingRight: "24px",
          boxSizing: "border-box",
          paddingTop: "clamp(43px, 7.5vw, 96px)",
          display: "flex",
          flexDirection: "column",
          gap: "48px",
        }}
      >
        {" "}
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "32px" }}>
          {" "}
          <div style={{ display: "flex", flexDirection: "column", gap: "22px", maxWidth: "760px" }}>
            {" "}
            <span
              className="up"
              style={{
                alignSelf: "flex-start",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                fontFamily: "var(--font-jetbrains), monospace",
                fontSize: "12px",
                letterSpacing: "0.12em",
                color: "#1F4FE0",
                background: "#EEF2FE",
                borderRadius: "999px",
                padding: "7px 14px",
              }}
            >
              <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#1F4FE0" }} />
              {"CONTACT · NEW DELHI"}
            </span>{" "}
            <h1
              className="up d1"
              style={{
                margin: "0",
                fontFamily: "var(--font-inter-tight), sans-serif",
                fontWeight: "600",
                fontSize: "clamp(48px, 7vw, 96px)",
                lineHeight: "0.95",
                letterSpacing: "-0.045em",
              }}
            >
              {"Tell us what you’re "}
              <span style={{ color: "#1F4FE0" }}>{"building."}</span>
            </h1>{" "}
            <p className="up d2" style={{ margin: "0", maxWidth: "560px", fontSize: "20px", lineHeight: "1.55", color: "#5A6178" }}>
              {"Websites, apps, AI, ads or a plan. Message us the way you like. A senior person replies, not a bot."}
            </p>{" "}
          </div>{" "}
          <span
            className="up d2"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              fontSize: "15px",
              color: "#0F7A63",
              background: "#E8F7F2",
              borderRadius: "999px",
              padding: "10px 16px",
            }}
          >
            <span className="node" style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#22C55E" }} />
            {"Usually replies within the hour, Mon–Sat, 10 AM–7 PM IST"}
          </span>{" "}
        </div>{" "}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "16px" }}>
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://wa.me/919696315698"
            className="card reveal"
            style={{
              textDecoration: "none",
              color: "#0A0D1A",
              background: "#FFFFFF",
              border: "1px solid #E4E8F1",
              borderRadius: "24px",
              padding: "24px",
              display: "flex",
              flexDirection: "column",
              gap: "14px",
              transition: "transform .3s, box-shadow .3s",
            }}
          >
            {" "}
            <span
              style={{
                width: "46px",
                height: "46px",
                borderRadius: "14px",
                background: "#E8F7F2",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <img
                src="/design/df8486cf344a.svg"
                alt=""
                width="24"
                height="24"
                style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
              />
            </span>{" "}
            <span style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              <span
                style={{ fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "600", fontSize: "22px", letterSpacing: "-0.02em" }}
              >
                {"WhatsApp"}
              </span>
              <span style={{ fontSize: "14px", color: "#5A6178" }}>{"Fastest. Usually within the hour."}</span>
            </span>{" "}
            <span style={{ marginTop: "auto", fontSize: "16px", fontWeight: "600", color: "#0F7A63", lineHeight: "1.5" }}>
              {"+91 969 631 5698"}
            </span>
          </a>
          <a
            href="tel:+919696315698"
            className="card reveal"
            style={{
              textDecoration: "none",
              color: "#0A0D1A",
              background: "#FFFFFF",
              border: "1px solid #E4E8F1",
              borderRadius: "24px",
              padding: "24px",
              display: "flex",
              flexDirection: "column",
              gap: "14px",
              transition: "transform .3s, box-shadow .3s",
            }}
          >
            {" "}
            <span
              style={{
                width: "46px",
                height: "46px",
                borderRadius: "14px",
                background: "#EEF2FE",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg
                viewBox="0 0 24 24"
                width="22"
                height="22"
                fill="none"
                stroke="#1F4FE0"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                style={{ flex: "none" }}
              >
                <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
              </svg>
            </span>{" "}
            <span style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              <span
                style={{ fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "600", fontSize: "22px", letterSpacing: "-0.02em" }}
              >
                {"Call us"}
              </span>
              <span style={{ fontSize: "14px", color: "#5A6178" }}>{"Mon–Sat, 10 AM–7 PM IST"}</span>
            </span>{" "}
            <span style={{ marginTop: "auto", fontSize: "16px", fontWeight: "600", color: "#1F4FE0", lineHeight: "1.5" }}>
              {"+91 969 631 5698"}
              <br />
              {"+91 700 775 8360"}
            </span>
          </a>
          <a
            href="mailto:support@diziket.com"
            className="card reveal"
            style={{
              textDecoration: "none",
              color: "#0A0D1A",
              background: "#FFFFFF",
              border: "1px solid #E4E8F1",
              borderRadius: "24px",
              padding: "24px",
              display: "flex",
              flexDirection: "column",
              gap: "14px",
              transition: "transform .3s, box-shadow .3s",
            }}
          >
            {" "}
            <span
              style={{
                width: "46px",
                height: "46px",
                borderRadius: "14px",
                background: "#EEF2FE",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg
                viewBox="0 0 24 24"
                width="22"
                height="22"
                fill="none"
                stroke="#1F4FE0"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                style={{ flex: "none" }}
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M3 7l9 6 9-6" />
              </svg>
            </span>{" "}
            <span style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              <span
                style={{ fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "600", fontSize: "22px", letterSpacing: "-0.02em" }}
              >
                {"Email"}
              </span>
              <span style={{ fontSize: "14px", color: "#5A6178" }}>{"Replies within one working day."}</span>
            </span>{" "}
            <span style={{ marginTop: "auto", fontSize: "16px", fontWeight: "600", color: "#1F4FE0", lineHeight: "1.5" }}>
              {"support@diziket.com"}
            </span>
          </a>
          <a
            href="#form"
            className="card reveal"
            style={{
              textDecoration: "none",
              color: "#0A0D1A",
              background: "#FFFFFF",
              border: "1px solid #E4E8F1",
              borderRadius: "24px",
              padding: "24px",
              display: "flex",
              flexDirection: "column",
              gap: "14px",
              transition: "transform .3s, box-shadow .3s",
            }}
          >
            {" "}
            <span
              style={{
                width: "46px",
                height: "46px",
                borderRadius: "14px",
                background: "#EEF2FE",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg
                viewBox="0 0 24 24"
                width="22"
                height="22"
                fill="none"
                stroke="#1F4FE0"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                style={{ flex: "none" }}
              >
                <rect x="3" y="5" width="18" height="16" rx="2" />
                <path d="M3 10h18M8 3v4M16 3v4" />
              </svg>
            </span>{" "}
            <span style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              <span
                style={{ fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "600", fontSize: "22px", letterSpacing: "-0.02em" }}
              >
                {"Book a free call"}
              </span>
              <span style={{ fontSize: "14px", color: "#5A6178" }}>{"30 minutes, no obligation."}</span>
            </span>{" "}
            <span style={{ marginTop: "auto", fontSize: "16px", fontWeight: "600", color: "#1F4FE0", lineHeight: "1.5" }}>
              {"Pick a time →"}
            </span>
          </a>
        </div>{" "}
      </section>{" "}
      <div
        id="form"
        style={{
          maxWidth: "1240px",
          margin: "0 auto",
          paddingLeft: "24px",
          paddingRight: "24px",
          boxSizing: "border-box",
          paddingTop: "clamp(40px, 5.63vw, 72px)",
        }}
      >
        <div
          className="dk reveal"
          style={{
            backgroundColor: "#0A0F24",
            backgroundImage: "radial-gradient(rgba(143,169,255,0.12) 1px, transparent 1.4px)",
            backgroundSize: "28px 28px",
            borderRadius: "32px",
            color: "#EEF1FF",
            padding: "clamp(32px, 6vw, 80px)",
            display: "flex",
            flexWrap: "wrap",
            gap: "48px",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {" "}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              width: "640px",
              height: "640px",
              left: "-200px",
              bottom: "-320px",
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(31,79,224,0.45), transparent 65%)",
            }}
          />{" "}
          <div style={{ position: "relative", flex: "1 1 380px", minWidth: "0", display: "flex", flexDirection: "column", gap: "20px" }}>
            {" "}
            <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "13px", letterSpacing: "0.14em", color: "#8FA9FF" }}>
              {"CONTACT"}
            </span>{" "}
            <h2
              style={{
                margin: "0",
                fontFamily: "var(--font-inter-tight), sans-serif",
                fontWeight: "600",
                fontSize: "clamp(40px, 5.6vw, 76px)",
                lineHeight: "0.98",
                letterSpacing: "-0.04em",
                color: "#FFFFFF",
              }}
            >
              {"Let’s talk."}
            </h2>{" "}
            <p style={{ margin: "0", maxWidth: "420px", fontSize: "18px", lineHeight: "1.6", color: "#A3ABCF" }}>
              {"Tell us what you do and where. A senior person replies within one working day, usually much sooner."}
            </p>{" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "17px" }}>
              <a target="_blank" rel="noopener noreferrer" href="https://wa.me/919696315698" style={{ color: "#4ADE80" }}>
                {"WhatsApp +91 969 631 5698"}
              </a>
              <a href="mailto:support@diziket.com">{"support@diziket.com"}</a>
              <span style={{ color: "#FFFFFF" }}>{"+91 969 631 5698 · +91 700 775 8360"}</span>
              <span style={{ color: "#A3ABCF" }}>{"Rohini, New Delhi – 110085 · Mon–Sat, 10 AM–7 PM IST"}</span>
            </div>{" "}
          </div>{" "}
          <form
            onSubmit={v.sent}
            style={{
              position: "relative",
              flex: "1 1 420px",
              minWidth: "0",
              background: "#FFFFFF",
              borderRadius: "24px",
              padding: "28px",
              display: "grid",
              gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
              gap: "14px",
              color: "#0A0D1A",
            }}
          >
            {" "}
            <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "500" }}>
              {"Full name"}
              <input type="text" name="name" autoComplete="name" required />
            </label>{" "}
            <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "500" }}>
              {"Email"}
              <input type="email" name="email" autoComplete="email" required />
            </label>{" "}
            <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "500" }}>
              {"Phone (optional)"}
              <input type="tel" name="phone" autoComplete="tel" placeholder="+91" />
            </label>{" "}
            <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "500" }}>
              {"Business and city"}
              <input type="text" name="business" />
            </label>{" "}
            <label
              style={{ gridColumn: "1 / -1", display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "500" }}
            >
              {"What do you need?"}
              <select name="service" defaultValue={"Not sure yet"}>
                <option>{"New website"}</option>
                <option>{"Website redesign"}</option>
                <option>{"App development"}</option>
                <option>{"UI/UX design"}</option>
                <option>{"AI & automation"}</option>
                <option>{"Digital strategy & consulting"}</option>
                <option>{"Google Ads (SEM & PPC)"}</option>
                <option>{"SEO & AI SEO"}</option>
                <option>{"Social media management"}</option>
                <option>{"Social media marketing"}</option>
                <option>{"Email marketing"}</option>
                <option>{"Graphic design"}</option>
                <option>{"Logo design"}</option>
                <option>{"Content writing"}</option>
                <option>{"Free website audit"}</option>
                <option>{"Not sure yet"}</option>
              </select>
            </label>{" "}
            <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "500" }}>
              {"Budget"}
              <select name="budget" defaultValue={"Not sure yet"}>
                <option>{"Not sure yet"}</option>
                <option>{"Under ₹50,000"}</option>
                <option>{"₹50,000 – ₹2 lakh"}</option>
                <option>{"₹2 – 5 lakh"}</option>
                <option>{"Above ₹5 lakh"}</option>
              </select>
            </label>
            <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "500" }}>
              {"Best way to reach you"}
              <select name="reach" defaultValue={"WhatsApp"}>
                <option>{"WhatsApp"}</option>
                <option>{"Phone call"}</option>
                <option>{"Email"}</option>
              </select>
            </label>
            <label
              style={{ gridColumn: "1 / -1", display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "500" }}
            >
              {"Message"}
              <textarea name="message" rows={4} />
            </label>{" "}
            <button
              className="pill"
              type="submit"
              style={{
                gridColumn: "1 / -1",
                font: "600 17px var(--font-inter), sans-serif",
                color: "#FFFFFF",
                background: "#1F4FE0",
                border: "0",
                borderRadius: "999px",
                padding: "17px",
                cursor: "pointer",
              }}
            >
              {v.sendLabel}
            </button>{" "}
            <span style={{ gridColumn: "1 / -1", fontSize: "13px", lineHeight: "1.5", color: "#5A6178" }}>
              {"By sending, you agree we can contact you about your inquiry by phone, WhatsApp or email. "}
              <a href="#" style={{ color: "#1F4FE0", textDecoration: "underline" }}>
                {"Privacy policy"}
              </a>
            </span>{" "}
          </form>{" "}
        </div>
      </div>{" "}
      <section
        style={{
          maxWidth: "1240px",
          margin: "0 auto",
          paddingLeft: "24px",
          paddingRight: "24px",
          boxSizing: "border-box",
          paddingTop: "clamp(63px, 10.94vw, 140px)",
          display: "flex",
          flexDirection: "column",
          gap: "40px",
        }}
      >
        {" "}
        <div
          className="reveal"
          style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "20px" }}
        >
          {" "}
          <div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "700px" }}>
            <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "13px", letterSpacing: "0.14em", color: "#1F4FE0" }}>
              {"WHAT HAPPENS NEXT"}
            </span>
            <h2
              style={{
                margin: "0",
                fontFamily: "var(--font-inter-tight), sans-serif",
                fontWeight: "600",
                fontSize: "clamp(36px, 5vw, 64px)",
                lineHeight: "1",
                letterSpacing: "-0.035em",
                color: "#0A0D1A",
              }}
            >
              {"No sales script. Just four steps."}
            </h2>
          </div>{" "}
          <p style={{ margin: "0", maxWidth: "360px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
            {"If we’re not the right fit, we’ll say so and suggest who might be."}
          </p>{" "}
        </div>{" "}
        <div className="reveal st-track" aria-hidden="true" style={{ position: "relative", height: "14px", margin: "0 7px" }}>
          <span
            style={{
              position: "absolute",
              left: "0",
              right: "0",
              top: "50%",
              height: "3px",
              marginTop: "-1.5px",
              borderRadius: "2px",
              background: "#E4E8F1",
              overflow: "hidden",
            }}
          >
            <span
              className="tl-fill"
              style={{ display: "block", height: "100%", background: "linear-gradient(90deg, #1F4FE0, #22D3EE)", transformOrigin: "left" }}
            />
          </span>
          <span
            style={{
              position: "absolute",
              left: "0.000%",
              top: "50%",
              transform: "translate(-50%, -50%)",
              width: "14px",
              height: "14px",
              borderRadius: "50%",
              background: "#FFFFFF",
              border: "3px solid #1F4FE0",
              boxSizing: "border-box",
              boxShadow: "0 0 0 6px rgba(31,79,224,0.10)",
            }}
          />
          <span
            style={{
              position: "absolute",
              left: "33.333%",
              top: "50%",
              transform: "translate(-50%, -50%)",
              width: "14px",
              height: "14px",
              borderRadius: "50%",
              background: "#FFFFFF",
              border: "3px solid #1F4FE0",
              boxSizing: "border-box",
              boxShadow: "0 0 0 6px rgba(31,79,224,0.10)",
            }}
          />
          <span
            style={{
              position: "absolute",
              left: "66.667%",
              top: "50%",
              transform: "translate(-50%, -50%)",
              width: "14px",
              height: "14px",
              borderRadius: "50%",
              background: "#FFFFFF",
              border: "3px solid #1F4FE0",
              boxSizing: "border-box",
              boxShadow: "0 0 0 6px rgba(31,79,224,0.10)",
            }}
          />
          <span
            style={{
              position: "absolute",
              left: "100.000%",
              top: "50%",
              transform: "translate(-50%, -50%)",
              width: "14px",
              height: "14px",
              borderRadius: "50%",
              background: "#FFFFFF",
              border: "3px solid #1F4FE0",
              boxSizing: "border-box",
              boxShadow: "0 0 0 6px rgba(31,79,224,0.10)",
            }}
          />
        </div>{" "}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "12px" }} className="st-grid">
          <div
            className="card reveal stp"
            style={{
              background: "#FFFFFF",
              border: "1px solid #E4E8F1",
              borderRadius: "20px",
              padding: "20px",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            {" "}
            <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.1em", color: "#1F4FE0" }}>
              {"01"}
            </span>{" "}
            <span
              style={{
                fontFamily: "var(--font-inter-tight), sans-serif",
                fontWeight: "600",
                fontSize: "19px",
                letterSpacing: "-0.015em",
                lineHeight: "1.2",
              }}
            >
              {"We read it"}
            </span>{" "}
            <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>
              {"A senior person reads every message, the same day."}
            </span>{" "}
          </div>
          <div
            className="card reveal stp"
            style={{
              background: "#FFFFFF",
              border: "1px solid #E4E8F1",
              borderRadius: "20px",
              padding: "20px",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            {" "}
            <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.1em", color: "#1F4FE0" }}>
              {"02"}
            </span>{" "}
            <span
              style={{
                fontFamily: "var(--font-inter-tight), sans-serif",
                fontWeight: "600",
                fontSize: "19px",
                letterSpacing: "-0.015em",
                lineHeight: "1.2",
              }}
            >
              {"We reply"}
            </span>{" "}
            <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>
              {"With questions, honest advice and whether we’re the right fit."}
            </span>{" "}
          </div>
          <div
            className="card reveal stp"
            style={{
              background: "#FFFFFF",
              border: "1px solid #E4E8F1",
              borderRadius: "20px",
              padding: "20px",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            {" "}
            <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.1em", color: "#1F4FE0" }}>
              {"03"}
            </span>{" "}
            <span
              style={{
                fontFamily: "var(--font-inter-tight), sans-serif",
                fontWeight: "600",
                fontSize: "19px",
                letterSpacing: "-0.015em",
                lineHeight: "1.2",
              }}
            >
              {"Free call"}
            </span>{" "}
            <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>
              {"30 minutes on your goals, budget and timeline."}
            </span>{" "}
          </div>
          <div
            className="card reveal stp"
            style={{
              background: "#FFFFFF",
              border: "1px solid #E4E8F1",
              borderRadius: "20px",
              padding: "20px",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            {" "}
            <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.1em", color: "#1F4FE0" }}>
              {"04"}
            </span>{" "}
            <span
              style={{
                fontFamily: "var(--font-inter-tight), sans-serif",
                fontWeight: "600",
                fontSize: "19px",
                letterSpacing: "-0.015em",
                lineHeight: "1.2",
              }}
            >
              {"Fixed quote"}
            </span>{" "}
            <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>
              {"A written plan and one price, within 48 hours of the call."}
            </span>{" "}
          </div>
        </div>{" "}
      </section>{" "}
      <section
        style={{
          maxWidth: "1240px",
          margin: "0 auto",
          paddingLeft: "24px",
          paddingRight: "24px",
          boxSizing: "border-box",
          paddingTop: "clamp(54px, 9.38vw, 120px)",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
          gap: "20px",
        }}
      >
        {" "}
        <div
          className="card reveal"
          style={{
            background: "#FFFFFF",
            border: "1px solid #E4E8F1",
            borderRadius: "28px",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {" "}
          <div style={{ position: "relative", height: "260px", background: "#F1EEE8" }}>
            <svg viewBox="0 0 400 280" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <rect x="14" y="98" width="40" height="30" rx="6" fill="#E3E8DE" />
              <rect x="110" y="100" width="60" height="34" rx="6" fill="#E6E3F2" />
              <rect x="200" y="112" width="46" height="28" rx="6" fill="#E3E8DE" />
              <rect x="300" y="100" width="70" height="40" rx="6" fill="#EDE7DD" />
              <rect x="20" y="216" width="70" height="40" rx="6" fill="#EDE7DD" />
              <rect x="120" y="214" width="50" height="50" rx="6" fill="#D8EAD5" />
              <rect x="290" y="220" width="80" height="46" rx="6" fill="#E6E3F2" />
              <path d="M-10 80 C120 70 220 110 420 90" stroke="#FFFFFF" strokeWidth="10" fill="none" strokeLinecap="round" />
              <path d="M60 -10 C80 90 70 180 100 290" stroke="#FFFFFF" strokeWidth="8" fill="none" strokeLinecap="round" />
              <path d="M260 -10 C250 100 280 190 270 290" stroke="#FFFFFF" strokeWidth="8" fill="none" strokeLinecap="round" />
              <path d="M-10 200 C140 190 260 220 420 200" stroke="#FFFFFF" strokeWidth="6" fill="none" strokeLinecap="round" />
              <path d="M150 0 L190 290" stroke="#FFFFFF" strokeWidth="4" fill="none" strokeLinecap="round" />
              <path d="M330 0 L360 290" stroke="#FFFFFF" strokeWidth="4" fill="none" strokeLinecap="round" />
              <path d="M0 140 L420 150" stroke="#FFFFFF" strokeWidth="4" fill="none" strokeLinecap="round" />
            </svg>{" "}
            <span
              style={{
                position: "absolute",
                left: "50%",
                top: "46%",
                transform: "translate(-50%, -100%)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <span
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  background: "#0A0D1A",
                  color: "#FFFFFF",
                  fontSize: "13px",
                  fontWeight: "600",
                  padding: "8px 12px",
                  borderRadius: "12px",
                  whiteSpace: "nowrap",
                  boxShadow: "0 10px 24px rgba(10,13,26,0.25)",
                }}
              >
                {"Diziket · Rohini"}
              </span>
              <span style={{ width: "2px", height: "14px", background: "#0A0D1A" }} />
              <span
                className="node"
                style={{
                  width: "14px",
                  height: "14px",
                  borderRadius: "50%",
                  background: "#1F4FE0",
                  border: "3px solid #FFFFFF",
                  boxShadow: "0 0 0 6px rgba(31,79,224,0.2)",
                }}
              />
            </span>{" "}
            <span
              style={{
                position: "absolute",
                left: "14px",
                bottom: "12px",
                fontSize: "11px",
                color: "#8A90A6",
                background: "rgba(255,255,255,0.85)",
                borderRadius: "6px",
                padding: "3px 8px",
              }}
            >
              {"Map illustration"}
            </span>
          </div>{" "}
          <div style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "12px" }}>
            {" "}
            <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "13px", letterSpacing: "0.14em", color: "#1F4FE0" }}>
              {"VISIT"}
            </span>
            <span
              style={{ fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "600", fontSize: "28px", letterSpacing: "-0.03em" }}
            >
              {"Rohini, New Delhi – 110085"}
            </span>{" "}
            <span style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", color: "#5A6178" }}>
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="#5A6178"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                style={{ flex: "none" }}
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </svg>
              {"Mon–Sat, 10 AM–7 PM IST · by appointment"}
            </span>{" "}
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://www.google.com/maps/search/?api=1&query=Rohini%2C+New+Delhi+110085"
              style={{
                alignSelf: "flex-start",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                fontSize: "15px",
                fontWeight: "600",
                color: "#1F4FE0",
                textDecoration: "none",
                border: "1px solid #DCE4FB",
                background: "#F4F7FF",
                borderRadius: "999px",
                padding: "10px 16px",
              }}
            >
              <img
                src="/design/f7debd0f93e5.svg"
                alt=""
                width="16"
                height="16"
                style={{ width: "16px", height: "16px", display: "block", flex: "none" }}
              />
              {"Open in Google Maps"}
            </a>{" "}
          </div>{" "}
        </div>{" "}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          {" "}
          <div
            className="card reveal"
            style={{
              background: "#FFFFFF",
              border: "1px solid #E4E8F1",
              borderRadius: "28px",
              padding: "24px",
              display: "flex",
              flexDirection: "column",
              gap: "8px",
            }}
          >
            <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "13px", letterSpacing: "0.14em", color: "#1F4FE0" }}>
              {"FOLLOW"}
            </span>
            <span
              style={{
                fontFamily: "var(--font-inter-tight), sans-serif",
                fontWeight: "600",
                fontSize: "28px",
                letterSpacing: "-0.03em",
                marginBottom: "6px",
              }}
            >
              {"See our latest work"}
            </span>
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://www.instagram.com/diziketagency"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: "12px 0",
                borderTop: "1px solid #EEF1F6",
                textDecoration: "none",
                color: "#0A0D1A",
              }}
            >
              <img
                src="/design/a7ba5eab3082.svg"
                alt=""
                width="22"
                height="22"
                style={{ width: "22px", height: "22px", display: "block", flex: "none" }}
              />
              <span style={{ fontSize: "15px", fontWeight: "600" }}>{"Instagram"}</span>
              <span style={{ marginLeft: "auto", fontSize: "14px", color: "#5A6178" }}>{"@diziketagency"}</span>
            </a>
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://www.facebook.com/diziketagency"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: "12px 0",
                borderTop: "1px solid #EEF1F6",
                textDecoration: "none",
                color: "#0A0D1A",
              }}
            >
              <img
                src="/design/3bac409d851a.svg"
                alt=""
                width="22"
                height="22"
                style={{ width: "22px", height: "22px", display: "block", flex: "none" }}
              />
              <span style={{ fontSize: "15px", fontWeight: "600" }}>{"Facebook"}</span>
              <span style={{ marginLeft: "auto", fontSize: "14px", color: "#5A6178" }}>{"diziketagency"}</span>
            </a>
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://www.linkedin.com/company/diziketagency"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: "12px 0",
                borderTop: "1px solid #EEF1F6",
                textDecoration: "none",
                color: "#0A0D1A",
              }}
            >
              <span
                style={{
                  width: "22px",
                  height: "22px",
                  borderRadius: "5px",
                  background: "#0A66C2",
                  color: "#FFFFFF",
                  fontSize: "13px",
                  fontWeight: "800",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {"in"}
              </span>
              <span style={{ fontSize: "15px", fontWeight: "600" }}>{"LinkedIn"}</span>
              <span style={{ marginLeft: "auto", fontSize: "14px", color: "#5A6178" }}>{"Diziket Agency"}</span>
            </a>
          </div>{" "}
          <div
            className="card reveal"
            style={{
              background: "#FFF8EC",
              border: "1px solid #F5DEB3",
              borderRadius: "28px",
              padding: "24px",
              display: "flex",
              gap: "14px",
              alignItems: "flex-start",
            }}
          >
            <svg
              viewBox="0 0 24 24"
              width="26"
              height="26"
              fill="none"
              stroke="#B54708"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              style={{ flex: "none" }}
            >
              <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
              <path d="M9 12l2 2 4-4" />
            </svg>
            <span style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <strong style={{ fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "600", fontSize: "20px", color: "#7A3E06" }}>
                {"Beware of fake job offers"}
              </strong>
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#7A5A2E" }}>
                {
                  "We’re not on Telegram, and we never offer paid tasks or jobs over chat. If someone does, it isn’t us. Check with us at support@diziket.com."
                }
              </span>
            </span>
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <section
        id="contact"
        style={{
          maxWidth: "1240px",
          margin: "0 auto",
          paddingLeft: "24px",
          paddingRight: "24px",
          boxSizing: "border-box",
          paddingTop: "0",
          paddingBottom: "clamp(54px, 9.38vw, 120px)",
        }}
      >
        {" "}
        <section
          style={{
            fontFamily: "var(--font-inter), sans-serif",
            color: "rgb(10, 13, 26)",
            maxWidth: "1240px",
            margin: "0 auto",
            paddingLeft: "24px",
            paddingRight: "24px",
            boxSizing: "border-box",
            paddingTop: "40px",
            paddingBottom: "clamp(54px, 9.38vw, 120px)",
            display: "flex",
            flexDirection: "column",
            gap: "24px",
          }}
        >
          {" "}
          <div className="reveal" style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "13px", letterSpacing: "0.14em", color: "#1F4FE0" }}>
              {"FAQ"}
            </span>
            <h2
              style={{
                margin: "0",
                fontFamily: "var(--font-inter-tight), sans-serif",
                fontWeight: "600",
                fontSize: "clamp(36px, 5vw, 64px)",
                lineHeight: "1",
                letterSpacing: "-0.035em",
              }}
            >
              {"Questions, answered straight"}
            </h2>
          </div>{" "}
          <div style={{ borderTop: "1px solid #E4E8F1" }}>
            <details className="reveal" style={{ borderBottom: "1px solid #E4E8F1", padding: "24px 0" }}>
              {" "}
              <summary
                style={{
                  cursor: "pointer",
                  listStyle: "none",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "24px",
                }}
              >
                <span style={{ display: "flex", alignItems: "baseline", gap: "18px", flexWrap: "wrap" }}>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "30px",
                      letterSpacing: "-0.03em",
                      color: "#1F4FE0",
                    }}
                  >
                    {"One day."}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "24px",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {"How fast do you reply?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"Usually within the hour on WhatsApp during Mon–Sat, 10 AM–7 PM IST, and within one working day by email."}
              </p>{" "}
            </details>
            <details className="reveal" style={{ borderBottom: "1px solid #E4E8F1", padding: "24px 0" }}>
              {" "}
              <summary
                style={{
                  cursor: "pointer",
                  listStyle: "none",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "24px",
                }}
              >
                <span style={{ display: "flex", alignItems: "baseline", gap: "18px", flexWrap: "wrap" }}>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "30px",
                      letterSpacing: "-0.03em",
                      color: "#1F4FE0",
                    }}
                  >
                    {"Free."}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "24px",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {"Does the first call cost anything?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"No. The first 30-minute call is free, with no obligation to work with us."}
              </p>{" "}
            </details>
            <details className="reveal" style={{ borderBottom: "1px solid #E4E8F1", padding: "24px 0" }}>
              {" "}
              <summary
                style={{
                  cursor: "pointer",
                  listStyle: "none",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "24px",
                }}
              >
                <span style={{ display: "flex", alignItems: "baseline", gap: "18px", flexWrap: "wrap" }}>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "30px",
                      letterSpacing: "-0.03em",
                      color: "#1F4FE0",
                    }}
                  >
                    {"Yes."}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "24px",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {"Do you work outside Delhi?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"Yes. We work with businesses across India and abroad, mostly over calls and WhatsApp."}
              </p>{" "}
            </details>
            <details className="reveal" style={{ borderBottom: "1px solid #E4E8F1", padding: "24px 0" }}>
              {" "}
              <summary
                style={{
                  cursor: "pointer",
                  listStyle: "none",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "24px",
                }}
              >
                <span style={{ display: "flex", alignItems: "baseline", gap: "18px", flexWrap: "wrap" }}>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "30px",
                      letterSpacing: "-0.03em",
                      color: "#1F4FE0",
                    }}
                  >
                    {"Yes."}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "24px",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {"Can we meet in person?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"Yes, in Rohini, New Delhi – 110085, by appointment. Message us first so the right person is there."}
              </p>{" "}
            </details>
            <details className="reveal" style={{ borderBottom: "1px solid #E4E8F1", padding: "24px 0" }}>
              {" "}
              <summary
                style={{
                  cursor: "pointer",
                  listStyle: "none",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "24px",
                }}
              >
                <span style={{ display: "flex", alignItems: "baseline", gap: "18px", flexWrap: "wrap" }}>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "30px",
                      letterSpacing: "-0.03em",
                      color: "#1F4FE0",
                    }}
                  >
                    {"Not yet?"}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "24px",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {"What if I don’t know what I need?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"That’s fine. Pick “Not sure yet” in the form and tell us the problem. We’ll suggest where to start."}
              </p>{" "}
            </details>
            <details className="reveal" style={{ borderBottom: "1px solid #E4E8F1", padding: "24px 0" }}>
              {" "}
              <summary
                style={{
                  cursor: "pointer",
                  listStyle: "none",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "24px",
                }}
              >
                <span style={{ display: "flex", alignItems: "baseline", gap: "18px", flexWrap: "wrap" }}>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "30px",
                      letterSpacing: "-0.03em",
                      color: "#1F4FE0",
                    }}
                  >
                    {"Yes."}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "24px",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {"Will you sign an NDA?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"Yes, on request, before you share anything confidential."}
              </p>{" "}
            </details>
          </div>{" "}
        </section>{" "}
      </section>{" "}
    </div>
  );
}
