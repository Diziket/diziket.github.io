"use client";
// Generated from the design export (Pricing). Edit the copy here; layout and styles come from the design.
/* eslint-disable @typescript-eslint/no-explicit-any */
import Link from "next/link";
import { useDC } from "./dc";
import { Component } from "./Pricing.logic";
import "./Pricing.css";

export function PricingPage() {
  const v: any = useDC(Component);
  return (
    <div
      className="dz dz-pricing"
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
          paddingBottom: "20px",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: "56px",
        }}
      >
        {" "}
        <div style={{ flex: "1 1 460px", minWidth: "0", display: "flex", flexDirection: "column", gap: "26px" }}>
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
            {"PRICING · IN RUPEES"}
          </span>{" "}
          <h1
            className="up d1"
            style={{
              margin: "0",
              fontFamily: "var(--font-inter-tight), sans-serif",
              fontWeight: "600",
              fontSize: "clamp(44px, 6.2vw, 88px)",
              lineHeight: "0.98",
              letterSpacing: "-0.045em",
            }}
          >
            {"Pick a plan."}
            <br />
            <span style={{ color: "#1F4FE0" }}>{"Know the price."}</span>
          </h1>{" "}
          <p className="up d2" style={{ margin: "0", maxWidth: "520px", fontSize: "19px", lineHeight: "1.6", color: "#5A6178" }}>
            {"Fixed plans for websites, SEO, social media, ads and design. Need something different? We’ll quote it."}
          </p>{" "}
          <div className="up d3" style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
            <a
              href="#plans"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                background: "#0A0D1A",
                color: "#FFFFFF",
                textDecoration: "none",
                fontWeight: "600",
                fontSize: "16px",
                padding: "15px 24px",
                borderRadius: "999px",
              }}
            >
              {"See the plans "}
              <span aria-hidden="true">{"→"}</span>
            </a>
            <a
              href="#contact"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                background: "#FFFFFF",
                color: "#0A0D1A",
                textDecoration: "none",
                fontWeight: "600",
                fontSize: "16px",
                padding: "15px 24px",
                borderRadius: "999px",
                border: "1px solid #DDE2EC",
              }}
            >
              {"Get a custom quote"}
            </a>
          </div>{" "}
        </div>{" "}
        <div className="up d2" style={{ flex: "1 1 480px", minWidth: "0", position: "relative" }}>
          {" "}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: "-40px",
              background: "radial-gradient(closest-side, rgba(31,79,224,0.14), transparent)",
              pointerEvents: "none",
            }}
          />{" "}
          <div
            style={{
              position: "relative",
              background: "#FFFFFF",
              border: "1px solid #E4E8F1",
              borderRadius: "28px",
              padding: "10px 10px",
              boxShadow: "0 30px 60px -30px rgba(10,13,26,0.25)",
            }}
          >
            {" "}
            <div style={{ padding: "14px 18px 10px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.12em", color: "#5A6178" }}>
                {"STARTING PRICES"}
              </span>
              <span style={{ fontSize: "12px", color: "#8A90A6" }}>{"Tap to see the plan"}</span>
            </div>{" "}
            <div style={{ display: "flex", flexDirection: "column" }}>
              <a href="#plans" className="pidx" onClick={v.pr.p0}>
                <span style={{ fontSize: "16px", fontWeight: "500" }}>{"Websites"}</span>
                <span style={{ display: "flex", alignItems: "baseline", gap: "6px" }}>
                  <span style={{ fontSize: "13px", color: "#8A90A6" }}>{"from"}</span>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "20px",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {"₹7,999"}
                  </span>
                  <span style={{ fontSize: "13px", color: "#8A90A6" }}>{"one-time"}</span>
                  <span className="pidx-ar" aria-hidden="true">
                    {"→"}
                  </span>
                </span>
              </a>
              <a href="#plans" className="pidx" onClick={v.pr.p1}>
                <span style={{ fontSize: "16px", fontWeight: "500" }}>{"Website care"}</span>
                <span style={{ display: "flex", alignItems: "baseline", gap: "6px" }}>
                  <span style={{ fontSize: "13px", color: "#8A90A6" }}>{"from"}</span>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "20px",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {"₹4,999"}
                  </span>
                  <span style={{ fontSize: "13px", color: "#8A90A6" }}>{"/month"}</span>
                  <span className="pidx-ar" aria-hidden="true">
                    {"→"}
                  </span>
                </span>
              </a>
              <a href="#plans" className="pidx" onClick={v.pr.p2}>
                <span style={{ fontSize: "16px", fontWeight: "500" }}>{"Social media"}</span>
                <span style={{ display: "flex", alignItems: "baseline", gap: "6px" }}>
                  <span style={{ fontSize: "13px", color: "#8A90A6" }}>{"from"}</span>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "20px",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {"₹9,999"}
                  </span>
                  <span style={{ fontSize: "13px", color: "#8A90A6" }}>{"/month"}</span>
                  <span className="pidx-ar" aria-hidden="true">
                    {"→"}
                  </span>
                </span>
              </a>
              <a href="#plans" className="pidx" onClick={v.pr.p3}>
                <span style={{ fontSize: "16px", fontWeight: "500" }}>{"Graphic design"}</span>
                <span style={{ display: "flex", alignItems: "baseline", gap: "6px" }}>
                  <span style={{ fontSize: "13px", color: "#8A90A6" }}>{"from"}</span>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "20px",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {"₹399"}
                  </span>
                  <span style={{ fontSize: "13px", color: "#8A90A6" }}>{"per post"}</span>
                  <span className="pidx-ar" aria-hidden="true">
                    {"→"}
                  </span>
                </span>
              </a>
              <a href="#plans" className="pidx" onClick={v.pr.p4}>
                <span style={{ fontSize: "16px", fontWeight: "500" }}>{"SEO"}</span>
                <span style={{ display: "flex", alignItems: "baseline", gap: "6px" }}>
                  <span style={{ fontSize: "13px", color: "#8A90A6" }}>{"from"}</span>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "20px",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {"₹14,999"}
                  </span>
                  <span style={{ fontSize: "13px", color: "#8A90A6" }}>{"/month"}</span>
                  <span className="pidx-ar" aria-hidden="true">
                    {"→"}
                  </span>
                </span>
              </a>
              <a href="#plans" className="pidx" onClick={v.pr.p5}>
                <span style={{ fontSize: "16px", fontWeight: "500" }}>{"Facebook ads"}</span>
                <span style={{ display: "flex", alignItems: "baseline", gap: "6px" }}>
                  <span style={{ fontSize: "13px", color: "#8A90A6" }}>{"from"}</span>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "20px",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {"₹8,999"}
                  </span>
                  <span style={{ fontSize: "13px", color: "#8A90A6" }}>{"/month"}</span>
                  <span className="pidx-ar" aria-hidden="true">
                    {"→"}
                  </span>
                </span>
              </a>
              <a href="#plans" className="pidx" onClick={v.pr.p6}>
                <span style={{ fontSize: "16px", fontWeight: "500" }}>{"Instagram ads"}</span>
                <span style={{ display: "flex", alignItems: "baseline", gap: "6px" }}>
                  <span style={{ fontSize: "13px", color: "#8A90A6" }}>{"from"}</span>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "20px",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {"₹6,999"}
                  </span>
                  <span style={{ fontSize: "13px", color: "#8A90A6" }}>{"/month"}</span>
                  <span className="pidx-ar" aria-hidden="true">
                    {"→"}
                  </span>
                </span>
              </a>
              <a href="#plans" className="pidx" onClick={v.pr.p7}>
                <span style={{ fontSize: "16px", fontWeight: "500" }}>{"Full digital plan"}</span>
                <span style={{ display: "flex", alignItems: "baseline", gap: "6px" }}>
                  <span style={{ fontSize: "13px", color: "#8A90A6" }}>{"from"}</span>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "20px",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {"₹19,999"}
                  </span>
                  <span style={{ fontSize: "13px", color: "#8A90A6" }}>{"/month"}</span>
                  <span className="pidx-ar" aria-hidden="true">
                    {"→"}
                  </span>
                </span>
              </a>
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <section
        id="plans"
        style={{
          maxWidth: "1240px",
          margin: "0 auto",
          paddingLeft: "24px",
          paddingRight: "24px",
          boxSizing: "border-box",
          paddingTop: "clamp(50px, 8.59vw, 110px)",
          display: "flex",
          flexDirection: "column",
          gap: "40px",
        }}
      >
        {" "}
        <div className="ptabs" role="group" aria-label="Choose a service">
          <button
            type="button"
            className="ptab"
            onClick={v.pr.p0}
            aria-pressed={v.pr.a0}
            style={{ background: v.pr.b0, color: v.pr.f0, borderColor: v.pr.l0 }}
          >
            {"Websites"}
          </button>
          <button
            type="button"
            className="ptab"
            onClick={v.pr.p1}
            aria-pressed={v.pr.a1}
            style={{ background: v.pr.b1, color: v.pr.f1, borderColor: v.pr.l1 }}
          >
            {"Website care"}
          </button>
          <button
            type="button"
            className="ptab"
            onClick={v.pr.p2}
            aria-pressed={v.pr.a2}
            style={{ background: v.pr.b2, color: v.pr.f2, borderColor: v.pr.l2 }}
          >
            {"Social media"}
          </button>
          <button
            type="button"
            className="ptab"
            onClick={v.pr.p3}
            aria-pressed={v.pr.a3}
            style={{ background: v.pr.b3, color: v.pr.f3, borderColor: v.pr.l3 }}
          >
            {"Graphic design"}
          </button>
          <button
            type="button"
            className="ptab"
            onClick={v.pr.p4}
            aria-pressed={v.pr.a4}
            style={{ background: v.pr.b4, color: v.pr.f4, borderColor: v.pr.l4 }}
          >
            {"SEO"}
          </button>
          <button
            type="button"
            className="ptab"
            onClick={v.pr.p5}
            aria-pressed={v.pr.a5}
            style={{ background: v.pr.b5, color: v.pr.f5, borderColor: v.pr.l5 }}
          >
            {"Facebook ads"}
          </button>
          <button
            type="button"
            className="ptab"
            onClick={v.pr.p6}
            aria-pressed={v.pr.a6}
            style={{ background: v.pr.b6, color: v.pr.f6, borderColor: v.pr.l6 }}
          >
            {"Instagram ads"}
          </button>
          <button
            type="button"
            className="ptab"
            onClick={v.pr.p7}
            aria-pressed={v.pr.a7}
            style={{ background: v.pr.b7, color: v.pr.f7, borderColor: v.pr.l7 }}
          >
            {"Full digital plan"}
          </button>
        </div>{" "}
        <div style={{ display: v.pr.d0, flexDirection: "column", gap: "32px" }}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "20px" }}>
            {" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "720px" }}>
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "13px", letterSpacing: "0.14em", color: "#1F4FE0" }}>
                {"WORDPRESS WEBSITES"}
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
                {"A website for every stage."}
              </h2>
            </div>{" "}
            <p style={{ margin: "0", maxWidth: "380px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
              {"One payment covers design, build, domain and hosting for the first year."}
            </p>{" "}
          </div>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div
              role="group"
              aria-label="Website type"
              style={{ display: "inline-flex", gap: "4px", padding: "5px", background: "#F1F3F8", borderRadius: "999px" }}
            >
              <button
                type="button"
                className="psub"
                onClick={v.pr.s0}
                aria-pressed={v.pr.sa0}
                style={{ background: v.pr.sb0, color: v.pr.sf0 }}
              >
                {"Informative website"}
              </button>
              <button
                type="button"
                className="psub"
                onClick={v.pr.s1}
                aria-pressed={v.pr.sa1}
                style={{ background: v.pr.sb1, color: v.pr.sf1 }}
              >
                {"Business website"}
              </button>
              <button
                type="button"
                className="psub"
                onClick={v.pr.s2}
                aria-pressed={v.pr.sa2}
                style={{ background: v.pr.sb2, color: v.pr.sf2 }}
              >
                {"E-commerce website"}
              </button>
            </div>
          </div>
          <div style={{ display: v.pr.sd0, flexDirection: "column", gap: "22px" }}>
            <div className="pgrid" style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "18px" }}>
              <div
                className="card"
                style={{
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  color: "#0A0D1A",
                  borderRadius: "28px",
                  padding: "30px 28px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "20px",
                }}
              >
                {" "}
                <span
                  style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#1F4FE0" }}
                >
                  {"STARTUP"}
                </span>{" "}
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "48px",
                      letterSpacing: "-0.04em",
                      lineHeight: "1",
                    }}
                  >
                    {"₹7,999"}
                    <span style={{ fontSize: "20px", letterSpacing: "-0.01em", color: "#5A6178" }} />
                  </span>
                  <span style={{ fontSize: "13px", color: "#5A6178" }}>{"One-time · 1-year validity"}</span>
                </div>{" "}
                <span style={{ height: "1px", background: "#EEF0F5" }} />{" "}
                <ul
                  style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "11px", flex: "1" }}
                >
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#1F4FE0"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>{"5 pages"}</span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#1F4FE0"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>{"1 professional email"}</span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#1F4FE0"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>{"100 GB SSD storage"}</span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#1F4FE0"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>{"1 revision"}</span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#1F4FE0"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>{"Handles 25,000 visitors"}</span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5", color: "#A3A9BA" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#B9BFD0"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M7 7l10 10M17 7L7 17" />
                    </svg>
                    <span>{"Full customisation"}</span>
                  </li>
                </ul>{" "}
                <a
                  href="#contact"
                  style={{
                    alignSelf: "flex-start",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    background: "#0A0D1A",
                    color: "#FFFFFF",
                    textDecoration: "none",
                    fontWeight: "600",
                    fontSize: "15px",
                    padding: "13px 20px",
                    borderRadius: "999px",
                  }}
                >
                  {"Get started "}
                  <span aria-hidden="true">{"→"}</span>
                </a>{" "}
              </div>
              <div
                className="card dk"
                style={{
                  backgroundColor: "#0A0F24",
                  backgroundImage: "radial-gradient(rgba(143,169,255,0.10) 1px, transparent 1.4px)",
                  backgroundSize: "28px 28px",
                  color: "#EEF1FF",
                  borderRadius: "28px",
                  padding: "30px 28px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "20px",
                }}
              >
                {" "}
                <span
                  style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#8FA9FF" }}
                >
                  {"STANDARD"}
                </span>{" "}
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "48px",
                      letterSpacing: "-0.04em",
                      lineHeight: "1",
                    }}
                  >
                    {"₹9,999"}
                    <span style={{ fontSize: "20px", letterSpacing: "-0.01em", color: "#A3ABCF" }} />
                  </span>
                  <span style={{ fontSize: "13px", color: "#A3ABCF" }}>{"One-time · 1-year validity"}</span>
                </div>{" "}
                <span style={{ height: "1px", background: "rgba(143,169,255,0.18)" }} />{" "}
                <ul
                  style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "11px", flex: "1" }}
                >
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#22D3EE"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>{"7 pages"}</span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#22D3EE"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>{"2 professional emails"}</span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#22D3EE"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>{"100 GB SSD storage"}</span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#22D3EE"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>{"5 revisions"}</span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#22D3EE"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>{"Handles 50,000 visitors"}</span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#22D3EE"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>{"Full customisation (one time)"}</span>
                  </li>
                </ul>{" "}
                <a
                  href="#contact"
                  style={{
                    alignSelf: "flex-start",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    background: "#1F4FE0",
                    color: "#FFFFFF",
                    textDecoration: "none",
                    fontWeight: "600",
                    fontSize: "15px",
                    padding: "13px 20px",
                    borderRadius: "999px",
                  }}
                >
                  {"Get started "}
                  <span aria-hidden="true">{"→"}</span>
                </a>{" "}
              </div>
              <div
                className="card"
                style={{
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  color: "#0A0D1A",
                  borderRadius: "28px",
                  padding: "30px 28px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "20px",
                }}
              >
                {" "}
                <span
                  style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#1F4FE0" }}
                >
                  {"PREMIUM"}
                </span>{" "}
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "48px",
                      letterSpacing: "-0.04em",
                      lineHeight: "1",
                    }}
                  >
                    {"₹10,999"}
                    <span style={{ fontSize: "20px", letterSpacing: "-0.01em", color: "#5A6178" }} />
                  </span>
                  <span style={{ fontSize: "13px", color: "#5A6178" }}>{"One-time · 1-year validity"}</span>
                </div>{" "}
                <span style={{ height: "1px", background: "#EEF0F5" }} />{" "}
                <ul
                  style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "11px", flex: "1" }}
                >
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#1F4FE0"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>{"10 pages"}</span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#1F4FE0"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>{"10 professional emails"}</span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#1F4FE0"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>{"200 GB SSD storage"}</span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#1F4FE0"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>{"Unlimited revisions"}</span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#1F4FE0"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>{"Handles 100,000 visitors"}</span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#1F4FE0"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>{"Full customisation (two times)"}</span>
                  </li>
                </ul>{" "}
                <a
                  href="#contact"
                  style={{
                    alignSelf: "flex-start",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    background: "#0A0D1A",
                    color: "#FFFFFF",
                    textDecoration: "none",
                    fontWeight: "600",
                    fontSize: "15px",
                    padding: "13px 20px",
                    borderRadius: "999px",
                  }}
                >
                  {"Get started "}
                  <span aria-hidden="true">{"→"}</span>
                </a>{" "}
              </div>
            </div>{" "}
            <div
              style={{
                background: "#F7F9FD",
                border: "1px solid #E9ECF3",
                borderRadius: "24px",
                padding: "26px 28px",
                display: "flex",
                flexDirection: "column",
                gap: "18px",
              }}
            >
              {" "}
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#5A6178" }}>
                {"EVERY PLAN INCLUDES"}
              </span>{" "}
              <ul className="pinc" style={{ listStyle: "none", margin: "0", padding: "0" }}>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{".com or .in domain"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"Fast hosting by Diziket"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"Admin panel"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"SSL secured"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"Blog section"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"24/7 support"}</span>
                </li>
              </ul>{" "}
            </div>
          </div>
          <div style={{ display: v.pr.sd1, flexDirection: "column", gap: "22px" }}>
            <div className="pgrid" style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "18px" }}>
              <div
                className="card"
                style={{
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  color: "#0A0D1A",
                  borderRadius: "28px",
                  padding: "30px 28px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "20px",
                }}
              >
                {" "}
                <span
                  style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#1F4FE0" }}
                >
                  {"STARTUP"}
                </span>{" "}
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "48px",
                      letterSpacing: "-0.04em",
                      lineHeight: "1",
                    }}
                  >
                    {"₹11,999"}
                    <span style={{ fontSize: "20px", letterSpacing: "-0.01em", color: "#5A6178" }} />
                  </span>
                  <span style={{ fontSize: "13px", color: "#5A6178" }}>{"One-time · 1-year validity"}</span>
                </div>{" "}
                <span style={{ height: "1px", background: "#EEF0F5" }} />{" "}
                <ul
                  style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "11px", flex: "1" }}
                >
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#1F4FE0"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>{"Fast hosting by Diziket"}</span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#1F4FE0"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>{"7 pages"}</span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#1F4FE0"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>{"1 landing page"}</span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#1F4FE0"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>{"Detailed About section"}</span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#1F4FE0"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>{"1 professional email"}</span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#1F4FE0"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>{"100 GB SSD storage"}</span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#1F4FE0"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>{"3 revisions"}</span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5", color: "#A3A9BA" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#B9BFD0"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M7 7l10 10M17 7L7 17" />
                    </svg>
                    <span>{"Chatbot integration"}</span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5", color: "#A3A9BA" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#B9BFD0"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M7 7l10 10M17 7L7 17" />
                    </svg>
                    <span>{"User login panel"}</span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#1F4FE0"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>{"Handles 25,000 visitors"}</span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5", color: "#A3A9BA" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#B9BFD0"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M7 7l10 10M17 7L7 17" />
                    </svg>
                    <span>{"Full customisation"}</span>
                  </li>
                </ul>{" "}
                <a
                  href="#contact"
                  style={{
                    alignSelf: "flex-start",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    background: "#0A0D1A",
                    color: "#FFFFFF",
                    textDecoration: "none",
                    fontWeight: "600",
                    fontSize: "15px",
                    padding: "13px 20px",
                    borderRadius: "999px",
                  }}
                >
                  {"Get started "}
                  <span aria-hidden="true">{"→"}</span>
                </a>{" "}
              </div>
              <div
                className="card dk"
                style={{
                  backgroundColor: "#0A0F24",
                  backgroundImage: "radial-gradient(rgba(143,169,255,0.10) 1px, transparent 1.4px)",
                  backgroundSize: "28px 28px",
                  color: "#EEF1FF",
                  borderRadius: "28px",
                  padding: "30px 28px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "20px",
                }}
              >
                {" "}
                <span
                  style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#8FA9FF" }}
                >
                  {"STANDARD"}
                </span>{" "}
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "48px",
                      letterSpacing: "-0.04em",
                      lineHeight: "1",
                    }}
                  >
                    {"₹14,999"}
                    <span style={{ fontSize: "20px", letterSpacing: "-0.01em", color: "#A3ABCF" }} />
                  </span>
                  <span style={{ fontSize: "13px", color: "#A3ABCF" }}>{"One-time · 1-year validity"}</span>
                </div>{" "}
                <span style={{ height: "1px", background: "rgba(143,169,255,0.18)" }} />{" "}
                <ul
                  style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "11px", flex: "1" }}
                >
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#22D3EE"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>{"Dedicated fast hosting"}</span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#22D3EE"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>{"10 pages"}</span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#22D3EE"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>{"2 landing pages"}</span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#22D3EE"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>{"Detailed pages"}</span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#22D3EE"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>{"10 professional emails"}</span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#22D3EE"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>{"100 GB SSD storage"}</span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#22D3EE"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>{"5 revisions"}</span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#22D3EE"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>{"Chatbot integration"}</span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#22D3EE"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>{"User login panel"}</span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#22D3EE"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>{"Handles 50,000 visitors"}</span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#22D3EE"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>{"Full customisation (one time)"}</span>
                  </li>
                </ul>{" "}
                <a
                  href="#contact"
                  style={{
                    alignSelf: "flex-start",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    background: "#1F4FE0",
                    color: "#FFFFFF",
                    textDecoration: "none",
                    fontWeight: "600",
                    fontSize: "15px",
                    padding: "13px 20px",
                    borderRadius: "999px",
                  }}
                >
                  {"Get started "}
                  <span aria-hidden="true">{"→"}</span>
                </a>{" "}
              </div>
              <div
                className="card"
                style={{
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  color: "#0A0D1A",
                  borderRadius: "28px",
                  padding: "30px 28px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "20px",
                }}
              >
                {" "}
                <span
                  style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#1F4FE0" }}
                >
                  {"PREMIUM"}
                </span>{" "}
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "48px",
                      letterSpacing: "-0.04em",
                      lineHeight: "1",
                    }}
                  >
                    {"₹17,999"}
                    <span style={{ fontSize: "20px", letterSpacing: "-0.01em", color: "#5A6178" }} />
                  </span>
                  <span style={{ fontSize: "13px", color: "#5A6178" }}>{"One-time · 1-year validity"}</span>
                </div>{" "}
                <span style={{ height: "1px", background: "#EEF0F5" }} />{" "}
                <ul
                  style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "11px", flex: "1" }}
                >
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#1F4FE0"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>{"Dedicated fast hosting"}</span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#1F4FE0"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>{"13 pages"}</span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#1F4FE0"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>{"Multiple landing pages"}</span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#1F4FE0"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>{"More detailed sections"}</span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#1F4FE0"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>{"100 professional emails"}</span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#1F4FE0"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>{"200 GB SSD storage"}</span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#1F4FE0"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>{"Unlimited revisions"}</span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#1F4FE0"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>{"Chatbot integration"}</span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#1F4FE0"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>{"User login panel"}</span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#1F4FE0"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>{"Handles 100,000 visitors"}</span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#1F4FE0"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>{"Full customisation (two times)"}</span>
                  </li>
                </ul>{" "}
                <a
                  href="#contact"
                  style={{
                    alignSelf: "flex-start",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    background: "#0A0D1A",
                    color: "#FFFFFF",
                    textDecoration: "none",
                    fontWeight: "600",
                    fontSize: "15px",
                    padding: "13px 20px",
                    borderRadius: "999px",
                  }}
                >
                  {"Get started "}
                  <span aria-hidden="true">{"→"}</span>
                </a>{" "}
              </div>
            </div>{" "}
            <div
              style={{
                background: "#F7F9FD",
                border: "1px solid #E9ECF3",
                borderRadius: "24px",
                padding: "26px 28px",
                display: "flex",
                flexDirection: "column",
                gap: "18px",
              }}
            >
              {" "}
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#5A6178" }}>
                {"EVERY PLAN INCLUDES"}
              </span>{" "}
              <ul className="pinc" style={{ listStyle: "none", margin: "0", padding: "0" }}>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{".com or .in domain"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"Admin panel"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"SSL secured"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"Blog section"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"24/7 support"}</span>
                </li>
              </ul>{" "}
            </div>
          </div>
          <div style={{ display: v.pr.sd2, flexDirection: "column", gap: "22px" }}>
            <div className="pgrid" style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "18px" }}>
              <div
                className="card"
                style={{
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  color: "#0A0D1A",
                  borderRadius: "28px",
                  padding: "30px 28px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "20px",
                }}
              >
                {" "}
                <span
                  style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#1F4FE0" }}
                >
                  {"STARTUP"}
                </span>{" "}
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "48px",
                      letterSpacing: "-0.04em",
                      lineHeight: "1",
                    }}
                  >
                    {"₹14,999"}
                    <span style={{ fontSize: "20px", letterSpacing: "-0.01em", color: "#5A6178" }} />
                  </span>
                  <span style={{ fontSize: "13px", color: "#5A6178" }}>{"One-time · 1-year validity"}</span>
                </div>{" "}
                <span style={{ height: "1px", background: "#EEF0F5" }} />{" "}
                <ul
                  style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "11px", flex: "1" }}
                >
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#1F4FE0"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>{"30 products listed"}</span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#1F4FE0"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>{"5 pages"}</span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#1F4FE0"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>{"1 professional email"}</span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#1F4FE0"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>{"3 revisions"}</span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#1F4FE0"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>{"Handles 25,000 visitors"}</span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5", color: "#A3A9BA" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#B9BFD0"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M7 7l10 10M17 7L7 17" />
                    </svg>
                    <span>{"And many more features"}</span>
                  </li>
                </ul>{" "}
                <a
                  href="#contact"
                  style={{
                    alignSelf: "flex-start",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    background: "#0A0D1A",
                    color: "#FFFFFF",
                    textDecoration: "none",
                    fontWeight: "600",
                    fontSize: "15px",
                    padding: "13px 20px",
                    borderRadius: "999px",
                  }}
                >
                  {"Get started "}
                  <span aria-hidden="true">{"→"}</span>
                </a>{" "}
              </div>
              <div
                className="card dk"
                style={{
                  backgroundColor: "#0A0F24",
                  backgroundImage: "radial-gradient(rgba(143,169,255,0.10) 1px, transparent 1.4px)",
                  backgroundSize: "28px 28px",
                  color: "#EEF1FF",
                  borderRadius: "28px",
                  padding: "30px 28px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "20px",
                }}
              >
                {" "}
                <span
                  style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#8FA9FF" }}
                >
                  {"STANDARD"}
                </span>{" "}
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "48px",
                      letterSpacing: "-0.04em",
                      lineHeight: "1",
                    }}
                  >
                    {"₹19,999"}
                    <span style={{ fontSize: "20px", letterSpacing: "-0.01em", color: "#A3ABCF" }} />
                  </span>
                  <span style={{ fontSize: "13px", color: "#A3ABCF" }}>{"One-time · 1-year validity"}</span>
                </div>{" "}
                <span style={{ height: "1px", background: "rgba(143,169,255,0.18)" }} />{" "}
                <ul
                  style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "11px", flex: "1" }}
                >
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#22D3EE"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>{"50 products listed"}</span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#22D3EE"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>{"7 pages"}</span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#22D3EE"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>{"10 professional emails"}</span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#22D3EE"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>{"5 revisions"}</span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#22D3EE"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>{"Handles 50,000 visitors"}</span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5", color: "#6B7396" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#B9BFD0"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M7 7l10 10M17 7L7 17" />
                    </svg>
                    <span>{"And many more features"}</span>
                  </li>
                </ul>{" "}
                <a
                  href="#contact"
                  style={{
                    alignSelf: "flex-start",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    background: "#1F4FE0",
                    color: "#FFFFFF",
                    textDecoration: "none",
                    fontWeight: "600",
                    fontSize: "15px",
                    padding: "13px 20px",
                    borderRadius: "999px",
                  }}
                >
                  {"Get started "}
                  <span aria-hidden="true">{"→"}</span>
                </a>{" "}
              </div>
              <div
                className="card"
                style={{
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  color: "#0A0D1A",
                  borderRadius: "28px",
                  padding: "30px 28px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "20px",
                }}
              >
                {" "}
                <span
                  style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#1F4FE0" }}
                >
                  {"PREMIUM"}
                </span>{" "}
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "48px",
                      letterSpacing: "-0.04em",
                      lineHeight: "1",
                    }}
                  >
                    {"₹24,999"}
                    <span style={{ fontSize: "20px", letterSpacing: "-0.01em", color: "#5A6178" }} />
                  </span>
                  <span style={{ fontSize: "13px", color: "#5A6178" }}>{"One-time · 1-year validity"}</span>
                </div>{" "}
                <span style={{ height: "1px", background: "#EEF0F5" }} />{" "}
                <ul
                  style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "11px", flex: "1" }}
                >
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#1F4FE0"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>{"100 products listed"}</span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#1F4FE0"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>{"10 pages"}</span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#1F4FE0"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>{"100 professional emails"}</span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#1F4FE0"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>{"Unlimited revisions"}</span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#1F4FE0"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>{"Handles 100,000 visitors"}</span>
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#1F4FE0"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                    <span>{"And many more features"}</span>
                  </li>
                </ul>{" "}
                <a
                  href="#contact"
                  style={{
                    alignSelf: "flex-start",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    background: "#0A0D1A",
                    color: "#FFFFFF",
                    textDecoration: "none",
                    fontWeight: "600",
                    fontSize: "15px",
                    padding: "13px 20px",
                    borderRadius: "999px",
                  }}
                >
                  {"Get started "}
                  <span aria-hidden="true">{"→"}</span>
                </a>{" "}
              </div>
            </div>{" "}
            <div
              style={{
                background: "#F7F9FD",
                border: "1px solid #E9ECF3",
                borderRadius: "24px",
                padding: "26px 28px",
                display: "flex",
                flexDirection: "column",
                gap: "18px",
              }}
            >
              {" "}
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#5A6178" }}>
                {"EVERY PLAN INCLUDES"}
              </span>{" "}
              <ul className="pinc" style={{ listStyle: "none", margin: "0", padding: "0" }}>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{".com or .in domain"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"Dedicated fast hosting"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"Admin panel"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"SSL secured"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"Customer login panel"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"Payment integration"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"Full customisation"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"24/7 support"}</span>
                </li>
              </ul>{" "}
            </div>
          </div>
        </div>
        <div style={{ display: v.pr.d1, flexDirection: "column", gap: "32px" }}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "20px" }}>
            {" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "720px" }}>
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "13px", letterSpacing: "0.14em", color: "#1F4FE0" }}>
                {"WEBSITE MANAGEMENT"}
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
                {"We keep your site in shape."}
              </h2>
            </div>{" "}
            <p style={{ margin: "0", maxWidth: "380px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
              {"Monthly upkeep for a live website: SEO basics, fixes, new pages and a report."}
            </p>{" "}
          </div>
          <div
            className="pgrid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
              gap: "18px",
              maxWidth: "860px",
              margin: "0 auto",
              width: "100%",
            }}
          >
            <div
              className="card"
              style={{
                background: "#FFFFFF",
                border: "1px solid #E4E8F1",
                color: "#0A0D1A",
                borderRadius: "28px",
                padding: "30px 28px",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}
            >
              {" "}
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#1F4FE0" }}>
                {"BUSINESS"}
              </span>{" "}
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "48px",
                    letterSpacing: "-0.04em",
                    lineHeight: "1",
                  }}
                >
                  {"₹4,999"}
                  <span style={{ fontSize: "20px", letterSpacing: "-0.01em", color: "#5A6178" }}>{"/mo"}</span>
                </span>
                <span style={{ fontSize: "13px", color: "#5A6178" }}>{"Monthly plan"}</span>
              </div>{" "}
              <span style={{ height: "1px", background: "#EEF0F5" }} />{" "}
              <ul
                style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "11px", flex: "1" }}
              >
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"3 high-quality blogs"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5", color: "#A3A9BA" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#B9BFD0"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M7 7l10 10M17 7L7 17" />
                  </svg>
                  <span>{"Website speed optimisation"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5", color: "#A3A9BA" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#B9BFD0"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M7 7l10 10M17 7L7 17" />
                  </svg>
                  <span>{"100 product listings"}</span>
                </li>
              </ul>{" "}
              <a
                href="#contact"
                style={{
                  alignSelf: "flex-start",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  background: "#0A0D1A",
                  color: "#FFFFFF",
                  textDecoration: "none",
                  fontWeight: "600",
                  fontSize: "15px",
                  padding: "13px 20px",
                  borderRadius: "999px",
                }}
              >
                {"Get started "}
                <span aria-hidden="true">{"→"}</span>
              </a>{" "}
            </div>
            <div
              className="card dk"
              style={{
                backgroundColor: "#0A0F24",
                backgroundImage: "radial-gradient(rgba(143,169,255,0.10) 1px, transparent 1.4px)",
                backgroundSize: "28px 28px",
                color: "#EEF1FF",
                borderRadius: "28px",
                padding: "30px 28px",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}
            >
              {" "}
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#8FA9FF" }}>
                {"E-COMMERCE"}
              </span>{" "}
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "48px",
                    letterSpacing: "-0.04em",
                    lineHeight: "1",
                  }}
                >
                  {"₹6,999"}
                  <span style={{ fontSize: "20px", letterSpacing: "-0.01em", color: "#A3ABCF" }}>{"/mo"}</span>
                </span>
                <span style={{ fontSize: "13px", color: "#A3ABCF" }}>{"Monthly plan"}</span>
              </div>{" "}
              <span style={{ height: "1px", background: "rgba(143,169,255,0.18)" }} />{" "}
              <ul
                style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "11px", flex: "1" }}
              >
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5", color: "#6B7396" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#B9BFD0"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M7 7l10 10M17 7L7 17" />
                  </svg>
                  <span>{"3 high-quality blogs"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#22D3EE"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"Website speed optimisation"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#22D3EE"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"100 product listings"}</span>
                </li>
              </ul>{" "}
              <a
                href="#contact"
                style={{
                  alignSelf: "flex-start",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  background: "#1F4FE0",
                  color: "#FFFFFF",
                  textDecoration: "none",
                  fontWeight: "600",
                  fontSize: "15px",
                  padding: "13px 20px",
                  borderRadius: "999px",
                }}
              >
                {"Get started "}
                <span aria-hidden="true">{"→"}</span>
              </a>{" "}
            </div>
          </div>{" "}
          <div
            style={{
              background: "#F7F9FD",
              border: "1px solid #E9ECF3",
              borderRadius: "24px",
              padding: "26px 28px",
              display: "flex",
              flexDirection: "column",
              gap: "18px",
            }}
          >
            {" "}
            <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#5A6178" }}>
              {"EVERY PLAN INCLUDES"}
            </span>{" "}
            <ul className="pinc" style={{ listStyle: "none", margin: "0", padding: "0" }}>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "3px" }}
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                <span>{"Basic on-page SEO"}</span>
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "3px" }}
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                <span>{"100+ backlinks"}</span>
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "3px" }}
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                <span>{"3 landing pages"}</span>
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "3px" }}
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                <span>{"1 full customisation"}</span>
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "3px" }}
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                <span>{"Basic client requests"}</span>
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "3px" }}
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                <span>{"SEO report"}</span>
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "3px" }}
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                <span>{"Website performance report"}</span>
              </li>
            </ul>{" "}
          </div>
        </div>
        <div style={{ display: v.pr.d2, flexDirection: "column", gap: "32px" }}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "20px" }}>
            {" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "720px" }}>
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "13px", letterSpacing: "0.14em", color: "#1F4FE0" }}>
                {"SOCIAL MEDIA MANAGEMENT"}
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
                {"Posting, done for you."}
              </h2>
            </div>{" "}
            <p style={{ margin: "0", maxWidth: "380px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
              {"We set up your pages and keep them posting every month."}
            </p>{" "}
          </div>
          <div className="pgrid" style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "18px" }}>
            <div
              className="card"
              style={{
                background: "#FFFFFF",
                border: "1px solid #E4E8F1",
                color: "#0A0D1A",
                borderRadius: "28px",
                padding: "30px 28px",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}
            >
              {" "}
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#1F4FE0" }}>
                {"STARTUP"}
              </span>{" "}
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "48px",
                    letterSpacing: "-0.04em",
                    lineHeight: "1",
                  }}
                >
                  {"₹9,999"}
                  <span style={{ fontSize: "20px", letterSpacing: "-0.01em", color: "#5A6178" }}>{"/mo"}</span>
                </span>
                <span style={{ fontSize: "13px", color: "#5A6178" }}>{"Monthly plan"}</span>
              </div>{" "}
              <span style={{ height: "1px", background: "#EEF0F5" }} />{" "}
              <ul
                style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "11px", flex: "1" }}
              >
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"10 Instagram posts"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"10 Facebook posts (same as Instagram)"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"2 reels edited"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5", color: "#A3A9BA" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#B9BFD0"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M7 7l10 10M17 7L7 17" />
                  </svg>
                  <span>{"LinkedIn account setup"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5", color: "#A3A9BA" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#B9BFD0"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M7 7l10 10M17 7L7 17" />
                  </svg>
                  <span>{"LinkedIn posts"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"3 Quora backlink posts"}</span>
                </li>
              </ul>{" "}
              <a
                href="#contact"
                style={{
                  alignSelf: "flex-start",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  background: "#0A0D1A",
                  color: "#FFFFFF",
                  textDecoration: "none",
                  fontWeight: "600",
                  fontSize: "15px",
                  padding: "13px 20px",
                  borderRadius: "999px",
                }}
              >
                {"Get started "}
                <span aria-hidden="true">{"→"}</span>
              </a>{" "}
            </div>
            <div
              className="card dk"
              style={{
                backgroundColor: "#0A0F24",
                backgroundImage: "radial-gradient(rgba(143,169,255,0.10) 1px, transparent 1.4px)",
                backgroundSize: "28px 28px",
                color: "#EEF1FF",
                borderRadius: "28px",
                padding: "30px 28px",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}
            >
              {" "}
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#8FA9FF" }}>
                {"STANDARD"}
              </span>{" "}
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "48px",
                    letterSpacing: "-0.04em",
                    lineHeight: "1",
                  }}
                >
                  {"₹14,999"}
                  <span style={{ fontSize: "20px", letterSpacing: "-0.01em", color: "#A3ABCF" }}>{"/mo"}</span>
                </span>
                <span style={{ fontSize: "13px", color: "#A3ABCF" }}>{"Monthly plan"}</span>
              </div>{" "}
              <span style={{ height: "1px", background: "rgba(143,169,255,0.18)" }} />{" "}
              <ul
                style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "11px", flex: "1" }}
              >
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#22D3EE"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"15 Instagram posts"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#22D3EE"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"15 Facebook posts (same as Instagram)"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#22D3EE"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"4 reels edited"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#22D3EE"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"LinkedIn account setup"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#22D3EE"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"5 LinkedIn posts"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#22D3EE"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"5 Quora backlink posts"}</span>
                </li>
              </ul>{" "}
              <a
                href="#contact"
                style={{
                  alignSelf: "flex-start",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  background: "#1F4FE0",
                  color: "#FFFFFF",
                  textDecoration: "none",
                  fontWeight: "600",
                  fontSize: "15px",
                  padding: "13px 20px",
                  borderRadius: "999px",
                }}
              >
                {"Get started "}
                <span aria-hidden="true">{"→"}</span>
              </a>{" "}
            </div>
            <div
              className="card"
              style={{
                background: "#FFFFFF",
                border: "1px solid #E4E8F1",
                color: "#0A0D1A",
                borderRadius: "28px",
                padding: "30px 28px",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}
            >
              {" "}
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#1F4FE0" }}>
                {"PREMIUM"}
              </span>{" "}
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "48px",
                    letterSpacing: "-0.04em",
                    lineHeight: "1",
                  }}
                >
                  {"₹19,999"}
                  <span style={{ fontSize: "20px", letterSpacing: "-0.01em", color: "#5A6178" }}>{"/mo"}</span>
                </span>
                <span style={{ fontSize: "13px", color: "#5A6178" }}>{"Monthly plan"}</span>
              </div>{" "}
              <span style={{ height: "1px", background: "#EEF0F5" }} />{" "}
              <ul
                style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "11px", flex: "1" }}
              >
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"20 Instagram posts"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"20 Facebook posts (same as Instagram)"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"6 reels edited"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"LinkedIn account setup"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"10 LinkedIn posts"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"7 Quora backlink posts"}</span>
                </li>
              </ul>{" "}
              <a
                href="#contact"
                style={{
                  alignSelf: "flex-start",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  background: "#0A0D1A",
                  color: "#FFFFFF",
                  textDecoration: "none",
                  fontWeight: "600",
                  fontSize: "15px",
                  padding: "13px 20px",
                  borderRadius: "999px",
                }}
              >
                {"Get started "}
                <span aria-hidden="true">{"→"}</span>
              </a>{" "}
            </div>
          </div>{" "}
          <div
            style={{
              background: "#F7F9FD",
              border: "1px solid #E9ECF3",
              borderRadius: "24px",
              padding: "26px 28px",
              display: "flex",
              flexDirection: "column",
              gap: "18px",
            }}
          >
            {" "}
            <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#5A6178" }}>
              {"EVERY PLAN INCLUDES"}
            </span>{" "}
            <ul className="pinc" style={{ listStyle: "none", margin: "0", padding: "0" }}>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "3px" }}
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                <span>{"Facebook page setup"}</span>
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "3px" }}
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                <span>{"Instagram account setup"}</span>
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "3px" }}
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                <span>{"User engagement"}</span>
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "3px" }}
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                <span>{"Brand awareness"}</span>
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "3px" }}
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                <span>{"Bio optimisation"}</span>
              </li>
            </ul>{" "}
          </div>
        </div>
        <div style={{ display: v.pr.d3, flexDirection: "column", gap: "32px" }}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "20px" }}>
            {" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "720px" }}>
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "13px", letterSpacing: "0.14em", color: "#1F4FE0" }}>
                {"GRAPHIC DESIGN"}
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
                {"Posts and reels that look like you."}
              </h2>
            </div>{" "}
            <p style={{ margin: "0", maxWidth: "380px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
              {"Monthly design packs, or pay per piece when you need one."}
            </p>{" "}
          </div>
          <div className="pgrid" style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "18px" }}>
            <div
              className="card"
              style={{
                background: "#FFFFFF",
                border: "1px solid #E4E8F1",
                color: "#0A0D1A",
                borderRadius: "28px",
                padding: "30px 28px",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}
            >
              {" "}
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#1F4FE0" }}>
                {"STARTUP"}
              </span>{" "}
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "48px",
                    letterSpacing: "-0.04em",
                    lineHeight: "1",
                  }}
                >
                  {"₹5,400"}
                  <span style={{ fontSize: "20px", letterSpacing: "-0.01em", color: "#5A6178" }} />
                </span>
                <span style={{ fontSize: "13px", color: "#5A6178" }}>{"Per pack"}</span>
              </div>{" "}
              <span style={{ height: "1px", background: "#EEF0F5" }} />{" "}
              <ul
                style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "11px", flex: "1" }}
              >
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"10 posts"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"2 reels edited"}</span>
                </li>
              </ul>{" "}
              <a
                href="#contact"
                style={{
                  alignSelf: "flex-start",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  background: "#0A0D1A",
                  color: "#FFFFFF",
                  textDecoration: "none",
                  fontWeight: "600",
                  fontSize: "15px",
                  padding: "13px 20px",
                  borderRadius: "999px",
                }}
              >
                {"Get started "}
                <span aria-hidden="true">{"→"}</span>
              </a>{" "}
            </div>
            <div
              className="card dk"
              style={{
                backgroundColor: "#0A0F24",
                backgroundImage: "radial-gradient(rgba(143,169,255,0.10) 1px, transparent 1.4px)",
                backgroundSize: "28px 28px",
                color: "#EEF1FF",
                borderRadius: "28px",
                padding: "30px 28px",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}
            >
              {" "}
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#8FA9FF" }}>
                {"STANDARD"}
              </span>{" "}
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "48px",
                    letterSpacing: "-0.04em",
                    lineHeight: "1",
                  }}
                >
                  {"₹9,100"}
                  <span style={{ fontSize: "20px", letterSpacing: "-0.01em", color: "#A3ABCF" }} />
                </span>
                <span style={{ fontSize: "13px", color: "#A3ABCF" }}>{"Per pack"}</span>
              </div>{" "}
              <span style={{ height: "1px", background: "rgba(143,169,255,0.18)" }} />{" "}
              <ul
                style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "11px", flex: "1" }}
              >
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#22D3EE"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"15 posts"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#22D3EE"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"4 reels edited"}</span>
                </li>
              </ul>{" "}
              <a
                href="#contact"
                style={{
                  alignSelf: "flex-start",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  background: "#1F4FE0",
                  color: "#FFFFFF",
                  textDecoration: "none",
                  fontWeight: "600",
                  fontSize: "15px",
                  padding: "13px 20px",
                  borderRadius: "999px",
                }}
              >
                {"Get started "}
                <span aria-hidden="true">{"→"}</span>
              </a>{" "}
            </div>
            <div
              className="card"
              style={{
                background: "#FFFFFF",
                border: "1px solid #E4E8F1",
                color: "#0A0D1A",
                borderRadius: "28px",
                padding: "30px 28px",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}
            >
              {" "}
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#1F4FE0" }}>
                {"PREMIUM"}
              </span>{" "}
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "48px",
                    letterSpacing: "-0.04em",
                    lineHeight: "1",
                  }}
                >
                  {"₹12,700"}
                  <span style={{ fontSize: "20px", letterSpacing: "-0.01em", color: "#5A6178" }} />
                </span>
                <span style={{ fontSize: "13px", color: "#5A6178" }}>{"Per pack"}</span>
              </div>{" "}
              <span style={{ height: "1px", background: "#EEF0F5" }} />{" "}
              <ul
                style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "11px", flex: "1" }}
              >
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"20 posts"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"6 reels edited"}</span>
                </li>
              </ul>{" "}
              <a
                href="#contact"
                style={{
                  alignSelf: "flex-start",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  background: "#0A0D1A",
                  color: "#FFFFFF",
                  textDecoration: "none",
                  fontWeight: "600",
                  fontSize: "15px",
                  padding: "13px 20px",
                  borderRadius: "999px",
                }}
              >
                {"Get started "}
                <span aria-hidden="true">{"→"}</span>
              </a>{" "}
            </div>
          </div>{" "}
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#5A6178" }}>
              {"OR PAY PER PIECE"}
            </span>{" "}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "14px" }}>
              <div
                style={{
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  borderRadius: "22px",
                  padding: "22px 24px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "16px",
                }}
              >
                {" "}
                <span style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "19px",
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {"Post design"}
                  </span>
                  <span style={{ fontSize: "13px", color: "#5A6178" }}>{"per post"}</span>
                </span>{" "}
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "32px",
                    letterSpacing: "-0.03em",
                  }}
                >
                  {"₹399"}
                </span>
              </div>
              <div
                style={{
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  borderRadius: "22px",
                  padding: "22px 24px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "16px",
                }}
              >
                {" "}
                <span style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "19px",
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {"Reel editing"}
                  </span>
                  <span style={{ fontSize: "13px", color: "#5A6178" }}>{"per reel"}</span>
                </span>{" "}
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "32px",
                    letterSpacing: "-0.03em",
                  }}
                >
                  {"₹999"}
                </span>
              </div>
              <div
                style={{
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  borderRadius: "22px",
                  padding: "22px 24px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "16px",
                }}
              >
                {" "}
                <span style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "19px",
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {"Video editing, up to 1 min"}
                  </span>
                  <span style={{ fontSize: "13px", color: "#5A6178" }}>{"per video"}</span>
                </span>{" "}
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "32px",
                    letterSpacing: "-0.03em",
                  }}
                >
                  {"₹2,499"}
                </span>
              </div>
            </div>
          </div>
        </div>
        <div style={{ display: v.pr.d4, flexDirection: "column", gap: "32px" }}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "20px" }}>
            {" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "720px" }}>
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "13px", letterSpacing: "0.14em", color: "#1F4FE0" }}>
                {"SEARCH ENGINE OPTIMISATION"}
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
                {"Rankings, built month by month."}
              </h2>
            </div>{" "}
            <p style={{ margin: "0", maxWidth: "380px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
              {"Full SEO with a minimum term of six months, because search takes time."}
            </p>{" "}
          </div>
          <div className="pgrid" style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "18px" }}>
            <div
              className="card"
              style={{
                background: "#FFFFFF",
                border: "1px solid #E4E8F1",
                color: "#0A0D1A",
                borderRadius: "28px",
                padding: "30px 28px",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}
            >
              {" "}
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#1F4FE0" }}>
                {"STARTUP"}
              </span>{" "}
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "48px",
                    letterSpacing: "-0.04em",
                    lineHeight: "1",
                  }}
                >
                  {"₹14,999"}
                  <span style={{ fontSize: "20px", letterSpacing: "-0.01em", color: "#5A6178" }}>{"/mo"}</span>
                </span>
                <span style={{ fontSize: "13px", color: "#5A6178" }}>{"Monthly plan · minimum 6 months"}</span>
              </div>{" "}
              <span style={{ height: "1px", background: "#EEF0F5" }} />{" "}
              <ul
                style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "11px", flex: "1" }}
              >
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"5+ target keywords"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"150 backlinks"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"2 blog posts optimised"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"2 new blogs on your site"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"1 guest post"}</span>
                </li>
              </ul>{" "}
              <a
                href="#contact"
                style={{
                  alignSelf: "flex-start",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  background: "#0A0D1A",
                  color: "#FFFFFF",
                  textDecoration: "none",
                  fontWeight: "600",
                  fontSize: "15px",
                  padding: "13px 20px",
                  borderRadius: "999px",
                }}
              >
                {"Get started "}
                <span aria-hidden="true">{"→"}</span>
              </a>{" "}
            </div>
            <div
              className="card dk"
              style={{
                backgroundColor: "#0A0F24",
                backgroundImage: "radial-gradient(rgba(143,169,255,0.10) 1px, transparent 1.4px)",
                backgroundSize: "28px 28px",
                color: "#EEF1FF",
                borderRadius: "28px",
                padding: "30px 28px",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}
            >
              {" "}
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#8FA9FF" }}>
                {"STANDARD"}
              </span>{" "}
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "48px",
                    letterSpacing: "-0.04em",
                    lineHeight: "1",
                  }}
                >
                  {"₹19,999"}
                  <span style={{ fontSize: "20px", letterSpacing: "-0.01em", color: "#A3ABCF" }}>{"/mo"}</span>
                </span>
                <span style={{ fontSize: "13px", color: "#A3ABCF" }}>{"Monthly plan · minimum 6 months"}</span>
              </div>{" "}
              <span style={{ height: "1px", background: "rgba(143,169,255,0.18)" }} />{" "}
              <ul
                style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "11px", flex: "1" }}
              >
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#22D3EE"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"10+ target keywords"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#22D3EE"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"300 backlinks"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#22D3EE"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"5 blog posts optimised"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#22D3EE"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"4 new blogs on your site"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#22D3EE"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"2 guest posts"}</span>
                </li>
              </ul>{" "}
              <a
                href="#contact"
                style={{
                  alignSelf: "flex-start",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  background: "#1F4FE0",
                  color: "#FFFFFF",
                  textDecoration: "none",
                  fontWeight: "600",
                  fontSize: "15px",
                  padding: "13px 20px",
                  borderRadius: "999px",
                }}
              >
                {"Get started "}
                <span aria-hidden="true">{"→"}</span>
              </a>{" "}
            </div>
            <div
              className="card"
              style={{
                background: "#FFFFFF",
                border: "1px solid #E4E8F1",
                color: "#0A0D1A",
                borderRadius: "28px",
                padding: "30px 28px",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}
            >
              {" "}
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#1F4FE0" }}>
                {"PREMIUM"}
              </span>{" "}
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "48px",
                    letterSpacing: "-0.04em",
                    lineHeight: "1",
                  }}
                >
                  {"₹24,999"}
                  <span style={{ fontSize: "20px", letterSpacing: "-0.01em", color: "#5A6178" }}>{"/mo"}</span>
                </span>
                <span style={{ fontSize: "13px", color: "#5A6178" }}>{"Monthly plan · minimum 6 months"}</span>
              </div>{" "}
              <span style={{ height: "1px", background: "#EEF0F5" }} />{" "}
              <ul
                style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "11px", flex: "1" }}
              >
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"15+ target keywords"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"450 backlinks"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"7 blog posts optimised"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"6 new blogs on your site"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"3 guest posts"}</span>
                </li>
              </ul>{" "}
              <a
                href="#contact"
                style={{
                  alignSelf: "flex-start",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  background: "#0A0D1A",
                  color: "#FFFFFF",
                  textDecoration: "none",
                  fontWeight: "600",
                  fontSize: "15px",
                  padding: "13px 20px",
                  borderRadius: "999px",
                }}
              >
                {"Get started "}
                <span aria-hidden="true">{"→"}</span>
              </a>{" "}
            </div>
          </div>{" "}
          <div
            style={{
              background: "#F7F9FD",
              border: "1px solid #E9ECF3",
              borderRadius: "24px",
              padding: "26px 28px",
              display: "flex",
              flexDirection: "column",
              gap: "18px",
            }}
          >
            {" "}
            <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#5A6178" }}>
              {"EVERY PLAN INCLUDES"}
            </span>{" "}
            <ul className="pinc" style={{ listStyle: "none", margin: "0", padding: "0" }}>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "3px" }}
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                <span>{"Website and competitor analysis"}</span>
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "3px" }}
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                <span>{"Keyword research"}</span>
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "3px" }}
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                <span>{"Initial ranking report"}</span>
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "3px" }}
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                <span>{"Content duplicity check"}</span>
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "3px" }}
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                <span>{"On-page SEO analysis"}</span>
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "3px" }}
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                <span>{"Meta tags"}</span>
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "3px" }}
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                <span>{"Canonical tags"}</span>
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "3px" }}
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                <span>{"URL structure"}</span>
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "3px" }}
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                <span>{"Content and image optimisation"}</span>
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "3px" }}
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                <span>{"Heading tags"}</span>
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "3px" }}
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                <span>{"Website speed optimisation"}</span>
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "3px" }}
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                <span>{"Robots.txt and sitemap"}</span>
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "3px" }}
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                <span>{"Google Analytics and Search Console"}</span>
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "3px" }}
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                <span>{"Local SEO setup"}</span>
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "3px" }}
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                <span>{"Google Maps on your site"}</span>
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "3px" }}
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                <span>{"Google Business Profile setup"}</span>
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "3px" }}
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                <span>{"Content marketing"}</span>
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "3px" }}
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                <span>{"Broken and resource link building"}</span>
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "3px" }}
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                <span>{"Competitor backlink research"}</span>
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "3px" }}
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                <span>{"Monthly, ranking, analytics and links reports"}</span>
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "3px" }}
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                <span>{"Support by email, chat and call"}</span>
              </li>
            </ul>{" "}
          </div>
        </div>
        <div style={{ display: v.pr.d5, flexDirection: "column", gap: "32px" }}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "20px" }}>
            {" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "720px" }}>
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "13px", letterSpacing: "0.14em", color: "#1F4FE0" }}>
                {"FACEBOOK MARKETING"}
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
                {"A Facebook page that sells."}
              </h2>
            </div>{" "}
            <p style={{ margin: "0", maxWidth: "380px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
              {"Page management and Facebook ads together. Ad spend is paid to Facebook, on top of the plan."}
            </p>{" "}
          </div>
          <div className="pgrid" style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "18px" }}>
            <div
              className="card"
              style={{
                background: "#FFFFFF",
                border: "1px solid #E4E8F1",
                color: "#0A0D1A",
                borderRadius: "28px",
                padding: "30px 28px",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}
            >
              {" "}
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#1F4FE0" }}>
                {"STARTUP"}
              </span>{" "}
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "48px",
                    letterSpacing: "-0.04em",
                    lineHeight: "1",
                  }}
                >
                  {"₹8,999"}
                  <span style={{ fontSize: "20px", letterSpacing: "-0.01em", color: "#5A6178" }}>{"/mo"}</span>
                </span>
                <span style={{ fontSize: "13px", color: "#5A6178" }}>{"Monthly plan"}</span>
              </div>{" "}
              <span style={{ height: "1px", background: "#EEF0F5" }} />{" "}
              <ul
                style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "11px", flex: "1" }}
              >
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"1 post a week"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"For ad spend up to ₹10,000/mo"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"1 campaign · 1 ad set · 1 ad"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5", color: "#A3A9BA" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#B9BFD0"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M7 7l10 10M17 7L7 17" />
                  </svg>
                  <span>{"Facebook tabs"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5", color: "#A3A9BA" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#B9BFD0"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M7 7l10 10M17 7L7 17" />
                  </svg>
                  <span>{"Polls, quizzes and group sharing"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5", color: "#A3A9BA" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#B9BFD0"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M7 7l10 10M17 7L7 17" />
                  </svg>
                  <span>{"1 video a month (30 sec)"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5", color: "#A3A9BA" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#B9BFD0"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M7 7l10 10M17 7L7 17" />
                  </svg>
                  <span>{"Competitor analysis"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5", color: "#A3A9BA" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#B9BFD0"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M7 7l10 10M17 7L7 17" />
                  </svg>
                  <span>{"Pixel and remarketing"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5", color: "#A3A9BA" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#B9BFD0"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M7 7l10 10M17 7L7 17" />
                  </svg>
                  <span>{"Catalogue and dynamic ads"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5", color: "#A3A9BA" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#B9BFD0"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M7 7l10 10M17 7L7 17" />
                  </svg>
                  <span>{"Carousel and collection ads"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5", color: "#A3A9BA" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#B9BFD0"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M7 7l10 10M17 7L7 17" />
                  </svg>
                  <span>{"Google Analytics report"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5", color: "#A3A9BA" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#B9BFD0"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M7 7l10 10M17 7L7 17" />
                  </svg>
                  <span>{"Replies to comments"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5", color: "#A3A9BA" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#B9BFD0"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M7 7l10 10M17 7L7 17" />
                  </svg>
                  <span>{"Influencer research"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5", color: "#A3A9BA" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#B9BFD0"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M7 7l10 10M17 7L7 17" />
                  </svg>
                  <span>{"A/B testing of ads"}</span>
                </li>
              </ul>{" "}
              <a
                href="#contact"
                style={{
                  alignSelf: "flex-start",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  background: "#0A0D1A",
                  color: "#FFFFFF",
                  textDecoration: "none",
                  fontWeight: "600",
                  fontSize: "15px",
                  padding: "13px 20px",
                  borderRadius: "999px",
                }}
              >
                {"Get started "}
                <span aria-hidden="true">{"→"}</span>
              </a>{" "}
            </div>
            <div
              className="card dk"
              style={{
                backgroundColor: "#0A0F24",
                backgroundImage: "radial-gradient(rgba(143,169,255,0.10) 1px, transparent 1.4px)",
                backgroundSize: "28px 28px",
                color: "#EEF1FF",
                borderRadius: "28px",
                padding: "30px 28px",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}
            >
              {" "}
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#8FA9FF" }}>
                {"STANDARD"}
              </span>{" "}
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "48px",
                    letterSpacing: "-0.04em",
                    lineHeight: "1",
                  }}
                >
                  {"₹12,999"}
                  <span style={{ fontSize: "20px", letterSpacing: "-0.01em", color: "#A3ABCF" }}>{"/mo"}</span>
                </span>
                <span style={{ fontSize: "13px", color: "#A3ABCF" }}>{"Monthly plan"}</span>
              </div>{" "}
              <span style={{ height: "1px", background: "rgba(143,169,255,0.18)" }} />{" "}
              <ul
                style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "11px", flex: "1" }}
              >
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#22D3EE"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"2 posts a week"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#22D3EE"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"For ad spend up to ₹25,000/mo"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#22D3EE"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"2 campaigns · 3 ad sets · 3 ads"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#22D3EE"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"Facebook tabs"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#22D3EE"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"Polls, quizzes and group sharing"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#22D3EE"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"1 video a month (30 sec)"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#22D3EE"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"Competitor analysis"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#22D3EE"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"Pixel and remarketing"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#22D3EE"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"Catalogue and dynamic ads"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#22D3EE"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"Carousel and collection ads"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#22D3EE"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"Google Analytics report"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5", color: "#6B7396" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#B9BFD0"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M7 7l10 10M17 7L7 17" />
                  </svg>
                  <span>{"Replies to comments"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5", color: "#6B7396" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#B9BFD0"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M7 7l10 10M17 7L7 17" />
                  </svg>
                  <span>{"Influencer research"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5", color: "#6B7396" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#B9BFD0"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M7 7l10 10M17 7L7 17" />
                  </svg>
                  <span>{"A/B testing of ads"}</span>
                </li>
              </ul>{" "}
              <a
                href="#contact"
                style={{
                  alignSelf: "flex-start",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  background: "#1F4FE0",
                  color: "#FFFFFF",
                  textDecoration: "none",
                  fontWeight: "600",
                  fontSize: "15px",
                  padding: "13px 20px",
                  borderRadius: "999px",
                }}
              >
                {"Get started "}
                <span aria-hidden="true">{"→"}</span>
              </a>{" "}
            </div>
            <div
              className="card"
              style={{
                background: "#FFFFFF",
                border: "1px solid #E4E8F1",
                color: "#0A0D1A",
                borderRadius: "28px",
                padding: "30px 28px",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}
            >
              {" "}
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#1F4FE0" }}>
                {"PREMIUM"}
              </span>{" "}
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "48px",
                    letterSpacing: "-0.04em",
                    lineHeight: "1",
                  }}
                >
                  {"₹16,999"}
                  <span style={{ fontSize: "20px", letterSpacing: "-0.01em", color: "#5A6178" }}>{"/mo"}</span>
                </span>
                <span style={{ fontSize: "13px", color: "#5A6178" }}>{"Monthly plan"}</span>
              </div>{" "}
              <span style={{ height: "1px", background: "#EEF0F5" }} />{" "}
              <ul
                style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "11px", flex: "1" }}
              >
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"3 posts a week"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"For ad spend of ₹25,000+/mo"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"3 campaigns · 5 ad sets · 5 ads"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"Facebook tabs"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"Polls, quizzes and group sharing"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"1 video a month (30 sec)"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"Competitor analysis"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"Pixel and remarketing"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"Catalogue and dynamic ads"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"Carousel and collection ads"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"Google Analytics report"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"Replies to comments"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"Influencer research"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"A/B testing of ads"}</span>
                </li>
              </ul>{" "}
              <a
                href="#contact"
                style={{
                  alignSelf: "flex-start",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  background: "#0A0D1A",
                  color: "#FFFFFF",
                  textDecoration: "none",
                  fontWeight: "600",
                  fontSize: "15px",
                  padding: "13px 20px",
                  borderRadius: "999px",
                }}
              >
                {"Get started "}
                <span aria-hidden="true">{"→"}</span>
              </a>{" "}
            </div>
          </div>{" "}
          <div
            style={{
              background: "#F7F9FD",
              border: "1px solid #E9ECF3",
              borderRadius: "24px",
              padding: "26px 28px",
              display: "flex",
              flexDirection: "column",
              gap: "18px",
            }}
          >
            {" "}
            <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#5A6178" }}>
              {"EVERY PLAN INCLUDES"}
            </span>{" "}
            <ul className="pinc" style={{ listStyle: "none", margin: "0", padding: "0" }}>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "3px" }}
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                <span>{"Page creation and optimisation"}</span>
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "3px" }}
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                <span>{"Cover and profile picture"}</span>
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "3px" }}
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                <span>{"Call-to-action button"}</span>
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "3px" }}
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                <span>{"Hashtag research"}</span>
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "3px" }}
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                <span>{"Page monitoring"}</span>
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "3px" }}
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                <span>{"Facebook ads management"}</span>
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "3px" }}
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                <span>{"Business Manager setup"}</span>
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "3px" }}
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                <span>{"Detailed and custom audiences"}</span>
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "3px" }}
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                <span>{"Ad campaign monitoring"}</span>
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "3px" }}
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                <span>{"Ad placement settings"}</span>
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "3px" }}
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                <span>{"Analytics and traffic monitoring"}</span>
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "3px" }}
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                <span>{"Monthly report"}</span>
              </li>
            </ul>{" "}
          </div>
        </div>
        <div style={{ display: v.pr.d6, flexDirection: "column", gap: "32px" }}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "20px" }}>
            {" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "720px" }}>
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "13px", letterSpacing: "0.14em", color: "#1F4FE0" }}>
                {"INSTAGRAM MARKETING"}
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
                {"Instagram, growing every week."}
              </h2>
            </div>{" "}
            <p style={{ margin: "0", maxWidth: "380px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
              {"Profile, posts, stories and Instagram ads, managed in one plan."}
            </p>{" "}
          </div>
          <div className="pgrid" style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "18px" }}>
            <div
              className="card"
              style={{
                background: "#FFFFFF",
                border: "1px solid #E4E8F1",
                color: "#0A0D1A",
                borderRadius: "28px",
                padding: "30px 28px",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}
            >
              {" "}
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#1F4FE0" }}>
                {"STARTUP"}
              </span>{" "}
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "48px",
                    letterSpacing: "-0.04em",
                    lineHeight: "1",
                  }}
                >
                  {"₹6,999"}
                  <span style={{ fontSize: "20px", letterSpacing: "-0.01em", color: "#5A6178" }}>{"/mo"}</span>
                </span>
                <span style={{ fontSize: "13px", color: "#5A6178" }}>{"Monthly plan"}</span>
              </div>{" "}
              <span style={{ height: "1px", background: "#EEF0F5" }} />{" "}
              <ul
                style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "11px", flex: "1" }}
              >
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"1 post a week"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"1 story a week"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"1 campaign · 1 ad set · 1 ad"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"1 video upload (you provide it)"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5", color: "#A3A9BA" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#B9BFD0"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M7 7l10 10M17 7L7 17" />
                  </svg>
                  <span>{"Competitor analysis"}</span>
                </li>
              </ul>{" "}
              <a
                href="#contact"
                style={{
                  alignSelf: "flex-start",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  background: "#0A0D1A",
                  color: "#FFFFFF",
                  textDecoration: "none",
                  fontWeight: "600",
                  fontSize: "15px",
                  padding: "13px 20px",
                  borderRadius: "999px",
                }}
              >
                {"Get started "}
                <span aria-hidden="true">{"→"}</span>
              </a>{" "}
            </div>
            <div
              className="card dk"
              style={{
                backgroundColor: "#0A0F24",
                backgroundImage: "radial-gradient(rgba(143,169,255,0.10) 1px, transparent 1.4px)",
                backgroundSize: "28px 28px",
                color: "#EEF1FF",
                borderRadius: "28px",
                padding: "30px 28px",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}
            >
              {" "}
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#8FA9FF" }}>
                {"STANDARD"}
              </span>{" "}
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "48px",
                    letterSpacing: "-0.04em",
                    lineHeight: "1",
                  }}
                >
                  {"₹8,999"}
                  <span style={{ fontSize: "20px", letterSpacing: "-0.01em", color: "#A3ABCF" }}>{"/mo"}</span>
                </span>
                <span style={{ fontSize: "13px", color: "#A3ABCF" }}>{"Monthly plan"}</span>
              </div>{" "}
              <span style={{ height: "1px", background: "rgba(143,169,255,0.18)" }} />{" "}
              <ul
                style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "11px", flex: "1" }}
              >
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#22D3EE"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"2 posts a week"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#22D3EE"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"2 stories a week"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#22D3EE"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"2 campaigns · 3 ad sets · 3 ads"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#22D3EE"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"1 video upload (you provide it)"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#22D3EE"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"Competitor analysis"}</span>
                </li>
              </ul>{" "}
              <a
                href="#contact"
                style={{
                  alignSelf: "flex-start",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  background: "#1F4FE0",
                  color: "#FFFFFF",
                  textDecoration: "none",
                  fontWeight: "600",
                  fontSize: "15px",
                  padding: "13px 20px",
                  borderRadius: "999px",
                }}
              >
                {"Get started "}
                <span aria-hidden="true">{"→"}</span>
              </a>{" "}
            </div>
            <div
              className="card"
              style={{
                background: "#FFFFFF",
                border: "1px solid #E4E8F1",
                color: "#0A0D1A",
                borderRadius: "28px",
                padding: "30px 28px",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}
            >
              {" "}
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#1F4FE0" }}>
                {"PREMIUM"}
              </span>{" "}
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "48px",
                    letterSpacing: "-0.04em",
                    lineHeight: "1",
                  }}
                >
                  {"₹12,999"}
                  <span style={{ fontSize: "20px", letterSpacing: "-0.01em", color: "#5A6178" }}>{"/mo"}</span>
                </span>
                <span style={{ fontSize: "13px", color: "#5A6178" }}>{"Monthly plan"}</span>
              </div>{" "}
              <span style={{ height: "1px", background: "#EEF0F5" }} />{" "}
              <ul
                style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "11px", flex: "1" }}
              >
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"3 posts a week"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"4 stories a week"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"3 campaigns · 5 ad sets · 5 ads"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"2 video uploads (you provide them)"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"Competitor analysis"}</span>
                </li>
              </ul>{" "}
              <a
                href="#contact"
                style={{
                  alignSelf: "flex-start",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  background: "#0A0D1A",
                  color: "#FFFFFF",
                  textDecoration: "none",
                  fontWeight: "600",
                  fontSize: "15px",
                  padding: "13px 20px",
                  borderRadius: "999px",
                }}
              >
                {"Get started "}
                <span aria-hidden="true">{"→"}</span>
              </a>{" "}
            </div>
          </div>{" "}
          <div
            style={{
              background: "#F7F9FD",
              border: "1px solid #E9ECF3",
              borderRadius: "24px",
              padding: "26px 28px",
              display: "flex",
              flexDirection: "column",
              gap: "18px",
            }}
          >
            {" "}
            <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#5A6178" }}>
              {"EVERY PLAN INCLUDES"}
            </span>{" "}
            <ul className="pinc" style={{ listStyle: "none", margin: "0", padding: "0" }}>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "3px" }}
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                <span>{"Business profile setup and optimisation"}</span>
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "3px" }}
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                <span>{"Hashtag research"}</span>
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "3px" }}
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                <span>{"Replies to comments"}</span>
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "3px" }}
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                <span>{"Engagement strategy"}</span>
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "3px" }}
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                <span>{"Linked to your Facebook page"}</span>
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "3px" }}
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                <span>{"Analytics and monitoring"}</span>
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "3px" }}
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                <span>{"Monthly report"}</span>
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "3px" }}
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                <span>{"Audience research"}</span>
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "3px" }}
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                <span>{"Ad campaign setup"}</span>
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "3px" }}
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                <span>{"Ad creatives designed"}</span>
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "3px" }}
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                <span>{"Ads monitoring and management"}</span>
              </li>
            </ul>{" "}
          </div>
        </div>
        <div style={{ display: v.pr.d7, flexDirection: "column", gap: "32px" }}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "20px" }}>
            {" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "720px" }}>
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "13px", letterSpacing: "0.14em", color: "#1F4FE0" }}>
                {"DIGITAL MARKETING PLAN"}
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
                {"Website, SEO and social, in one plan."}
              </h2>
            </div>{" "}
            <p style={{ margin: "0", maxWidth: "380px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
              {"A new or redesigned website plus monthly SEO and social media."}
            </p>{" "}
          </div>
          <div className="pgrid" style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "18px" }}>
            <div
              className="card"
              style={{
                background: "#FFFFFF",
                border: "1px solid #E4E8F1",
                color: "#0A0D1A",
                borderRadius: "28px",
                padding: "30px 28px",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}
            >
              {" "}
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#1F4FE0" }}>
                {"STARTUP"}
              </span>{" "}
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "48px",
                    letterSpacing: "-0.04em",
                    lineHeight: "1",
                  }}
                >
                  {"₹19,999"}
                  <span style={{ fontSize: "20px", letterSpacing: "-0.01em", color: "#5A6178" }}>{"/mo"}</span>
                </span>
                <span style={{ fontSize: "13px", color: "#5A6178" }}>{"Monthly plan"}</span>
              </div>{" "}
              <span style={{ height: "1px", background: "#EEF0F5" }} />{" "}
              <ul
                style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "11px", flex: "1" }}
              >
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"Local SEO"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5", color: "#A3A9BA" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#B9BFD0"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M7 7l10 10M17 7L7 17" />
                  </svg>
                  <span>{"On-page SEO"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5", color: "#A3A9BA" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#B9BFD0"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M7 7l10 10M17 7L7 17" />
                  </svg>
                  <span>{"Keyword targeting"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"50+ backlinks"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"10 posts a month"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"3 blogs a month"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"5 days of post promotion"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"Estimated reach 10k+"}</span>
                </li>
              </ul>{" "}
              <a
                href="#contact"
                style={{
                  alignSelf: "flex-start",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  background: "#0A0D1A",
                  color: "#FFFFFF",
                  textDecoration: "none",
                  fontWeight: "600",
                  fontSize: "15px",
                  padding: "13px 20px",
                  borderRadius: "999px",
                }}
              >
                {"Get started "}
                <span aria-hidden="true">{"→"}</span>
              </a>{" "}
            </div>
            <div
              className="card dk"
              style={{
                backgroundColor: "#0A0F24",
                backgroundImage: "radial-gradient(rgba(143,169,255,0.10) 1px, transparent 1.4px)",
                backgroundSize: "28px 28px",
                color: "#EEF1FF",
                borderRadius: "28px",
                padding: "30px 28px",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}
            >
              {" "}
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#8FA9FF" }}>
                {"STANDARD"}
              </span>{" "}
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "48px",
                    letterSpacing: "-0.04em",
                    lineHeight: "1",
                  }}
                >
                  {"₹24,999"}
                  <span style={{ fontSize: "20px", letterSpacing: "-0.01em", color: "#A3ABCF" }}>{"/mo"}</span>
                </span>
                <span style={{ fontSize: "13px", color: "#A3ABCF" }}>{"Monthly plan"}</span>
              </div>{" "}
              <span style={{ height: "1px", background: "rgba(143,169,255,0.18)" }} />{" "}
              <ul
                style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "11px", flex: "1" }}
              >
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#22D3EE"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"Local SEO+"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5", color: "#6B7396" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#B9BFD0"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M7 7l10 10M17 7L7 17" />
                  </svg>
                  <span>{"On-page SEO"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#22D3EE"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"3 target keywords"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#22D3EE"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"100+ backlinks"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#22D3EE"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"15 posts a month"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#22D3EE"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"5 blogs a month"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#22D3EE"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"1 week of post promotion"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#22D3EE"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"Estimated reach 25k+"}</span>
                </li>
              </ul>{" "}
              <a
                href="#contact"
                style={{
                  alignSelf: "flex-start",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  background: "#1F4FE0",
                  color: "#FFFFFF",
                  textDecoration: "none",
                  fontWeight: "600",
                  fontSize: "15px",
                  padding: "13px 20px",
                  borderRadius: "999px",
                }}
              >
                {"Get started "}
                <span aria-hidden="true">{"→"}</span>
              </a>{" "}
            </div>
            <div
              className="card"
              style={{
                background: "#FFFFFF",
                border: "1px solid #E4E8F1",
                color: "#0A0D1A",
                borderRadius: "28px",
                padding: "30px 28px",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}
            >
              {" "}
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#1F4FE0" }}>
                {"PREMIUM"}
              </span>{" "}
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "48px",
                    letterSpacing: "-0.04em",
                    lineHeight: "1",
                  }}
                >
                  {"₹29,999"}
                  <span style={{ fontSize: "20px", letterSpacing: "-0.01em", color: "#5A6178" }}>{"/mo"}</span>
                </span>
                <span style={{ fontSize: "13px", color: "#5A6178" }}>{"Monthly plan"}</span>
              </div>{" "}
              <span style={{ height: "1px", background: "#EEF0F5" }} />{" "}
              <ul
                style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "11px", flex: "1" }}
              >
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"Off-page SEO"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"On-page SEO"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"5 target keywords"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"150+ backlinks"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"20+ posts a month"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"7 blogs a month"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"1 week of post promotion"}</span>
                </li>
                <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  <span>{"Estimated reach 50k+"}</span>
                </li>
              </ul>{" "}
              <a
                href="#contact"
                style={{
                  alignSelf: "flex-start",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  background: "#0A0D1A",
                  color: "#FFFFFF",
                  textDecoration: "none",
                  fontWeight: "600",
                  fontSize: "15px",
                  padding: "13px 20px",
                  borderRadius: "999px",
                }}
              >
                {"Get started "}
                <span aria-hidden="true">{"→"}</span>
              </a>{" "}
            </div>
          </div>{" "}
          <div
            style={{
              background: "#F7F9FD",
              border: "1px solid #E9ECF3",
              borderRadius: "24px",
              padding: "26px 28px",
              display: "flex",
              flexDirection: "column",
              gap: "18px",
            }}
          >
            {" "}
            <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#5A6178" }}>
              {"EVERY PLAN INCLUDES"}
            </span>{" "}
            <ul className="pinc" style={{ listStyle: "none", margin: "0", padding: "0" }}>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "3px" }}
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                <span>{"Website design or redesign"}</span>
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "3px" }}
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                <span>{"Domain for 1 year"}</span>
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "3px" }}
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                <span>{"Hosting for 1 year"}</span>
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "3px" }}
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                <span>{"Social media management"}</span>
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "3px" }}
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                <span>{"Profile optimisation"}</span>
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "3px" }}
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                <span>{"Reports twice a month"}</span>
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5" }}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "3px" }}
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                <span>{"Instagram, Facebook and LinkedIn"}</span>
              </li>
            </ul>{" "}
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
          paddingTop: "clamp(50px, 8.59vw, 110px)",
        }}
      >
        {" "}
        <div
          className="card"
          style={{
            background: "linear-gradient(180deg, #F4F7FF, #EEF2FE)",
            border: "1px solid #DCE4FB",
            borderRadius: "28px",
            padding: "36px 40px",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "24px",
          }}
        >
          {" "}
          <div style={{ display: "flex", flexDirection: "column", gap: "10px", maxWidth: "640px" }}>
            {" "}
            <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.12em", color: "#1F4FE0" }}>
              {"NOT SURE WHICH PLAN?"}
            </span>{" "}
            <span
              style={{
                fontFamily: "var(--font-inter-tight), sans-serif",
                fontWeight: "600",
                fontSize: "34px",
                letterSpacing: "-0.03em",
                lineHeight: "1.05",
              }}
            >
              {"Tell us what you need. We’ll pick the plan with you."}
            </span>{" "}
            <span style={{ fontSize: "16px", lineHeight: "1.6", color: "#5A6178" }}>
              {"A free 30-minute call, then one clear price. If a custom mix suits you better, we’ll quote that instead."}
            </span>{" "}
          </div>{" "}
          <span style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <a
              href="#contact"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                background: "#0A0D1A",
                color: "#FFFFFF",
                textDecoration: "none",
                fontWeight: "600",
                fontSize: "16px",
                padding: "15px 24px",
                borderRadius: "999px",
              }}
            >
              {"Book a free call "}
              <span aria-hidden="true">{"→"}</span>
            </a>
            <Link
              href="/check"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                background: "#FFFFFF",
                color: "#0A0D1A",
                textDecoration: "none",
                fontWeight: "600",
                fontSize: "16px",
                padding: "15px 24px",
                borderRadius: "999px",
                border: "1px solid #DDE2EC",
              }}
            >
              {"Free visibility check"}
            </Link>
          </span>{" "}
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
                    {"In rupees."}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "24px",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {"What currency are these prices in?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"Every price on this page is in Indian rupees."}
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
                    {"Separately."}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "24px",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {"Is ad spend included in the ads plans?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"No. The plans cover our work. The ad spend shown in each Facebook plan is paid to Facebook directly, on top of the plan."}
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
                    {"6 months."}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "24px",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {"Is there a minimum term for SEO?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"Yes. SEO plans run for at least six months, because rankings take time to build."}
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
                    {"1 year."}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "24px",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {"What does 1-year validity mean?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {
                  "Website plans include the domain, hosting and support for the first year. We’ll remind you before anything needs renewing."
                }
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
                    {"Can I get a custom plan?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"Yes. Tell us what you need and we’ll put together a plan with one fixed price."}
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
                    {"Do terms and conditions apply?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"Yes. Each plan has terms, and we share them with your quote before any work starts."}
              </p>{" "}
            </details>
          </div>{" "}
        </section>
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
              {"Tell us which plan you’re looking at, or what you need. We’ll confirm the price and the next steps."}
            </p>{" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "17px" }}>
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
              <select name="service" defaultValue={"New website"}>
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
        </div>{" "}
      </section>{" "}
    </div>
  );
}
