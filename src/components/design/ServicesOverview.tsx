"use client";
// Generated from the design export (Services). Edit the copy here; layout and styles come from the design.
/* eslint-disable @typescript-eslint/no-explicit-any */
import { Fragment, type CSSProperties } from "react";
import Link from "next/link";
import { ServiceContact } from "./ServiceContact";
import { useDC } from "./dc";
import { Component } from "./ServicesOverview.logic";
import "./ServicesOverview.css";

export function ServicesPage() {
  const v: any = useDC(Component);
  return (
    <div
      className="dz dz-services"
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
            {"SERVICES · NEW DELHI"}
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
            {"Everything you need "}
            <span style={{ color: "#1F4FE0" }}>{"to grow online."}</span>
          </h1>{" "}
          <p className="up d2" style={{ margin: "0", maxWidth: "520px", fontSize: "19px", lineHeight: "1.6", color: "#5A6178" }}>
            {
              "Websites, apps, search, social, design and AI, from one team in Rohini. Pick one service, or let us put the right mix together."
            }
          </p>{" "}
          <div className="up d3 dz-btns" style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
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
              {"Book a call "}
              <span aria-hidden="true">{"→"}</span>
            </a>
            <Link
              href="/pricing"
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
              {"See pricing"}
            </Link>
          </div>{" "}
          <div className="up d3" style={{ display: "flex", flexWrap: "wrap", gap: "28px", paddingTop: "6px" }}>
            {" "}
            <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
              <span
                style={{ fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "600", fontSize: "30px", letterSpacing: "-0.03em" }}
              >
                {"14"}
              </span>
              <span style={{ fontSize: "14px", color: "#5A6178" }}>{"services"}</span>
            </span>{" "}
            <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
              <span
                style={{ fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "600", fontSize: "30px", letterSpacing: "-0.03em" }}
              >
                {"6"}
              </span>
              <span style={{ fontSize: "14px", color: "#5A6178" }}>{"areas"}</span>
            </span>{" "}
            <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
              <span
                style={{ fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "600", fontSize: "30px", letterSpacing: "-0.03em" }}
              >
                {"1"}
              </span>
              <span style={{ fontSize: "14px", color: "#5A6178" }}>{"team, one point of contact"}</span>
            </span>{" "}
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
              padding: "24px",
              boxShadow: "0 30px 60px -30px rgba(10,13,26,0.25)",
              display: "flex",
              flexDirection: "column",
              gap: "18px",
            }}
          >
            {" "}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.12em", color: "#5A6178" }}>
                {"WHAT DO YOU NEED?"}
              </span>
              <span style={{ fontSize: "12px", color: "#8A90A6" }}>{"Pick a goal"}</span>
            </div>{" "}
            <div role="tablist" aria-label="Goals" style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {" "}
              {(v.sv.goals || []).map((g: any, i_g: number) => (
                <Fragment key={i_g}>
                  <button type="button" role="tab" className={g.cls} aria-selected={g.on} onClick={g.pick}>
                    {g.t}
                  </button>
                </Fragment>
              ))}{" "}
            </div>{" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {" "}
              {(v.sv.recs || []).map((r: any, i_r: number) => (
                <Fragment key={i_r}>
                  <a href={r.href} className="fr" style={{ "--d": r.d } as CSSProperties}>
                    {" "}
                    <span className="fr-i">{r.n}</span>{" "}
                    <span style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "2px" }}>
                      <span style={{ fontSize: "16px", fontWeight: "600", color: "#0A0D1A" }}>{r.name}</span>
                      <span style={{ fontSize: "14px", color: "#5A6178" }}>{r.why}</span>
                    </span>{" "}
                    <span className="fr-ar" aria-hidden="true">
                      {"→"}
                    </span>{" "}
                  </a>
                </Fragment>
              ))}{" "}
            </div>{" "}
            <span style={{ fontSize: "13px", color: "#8A90A6" }}>{"Not sure? Book a free call and we’ll suggest the mix."}</span>{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <section
        id="all"
        style={{
          maxWidth: "1240px",
          margin: "0 auto",
          paddingLeft: "24px",
          paddingRight: "24px",
          boxSizing: "border-box",
          paddingTop: "clamp(63px, 10.94vw, 140px)",
          display: "flex",
          flexDirection: "column",
          gap: "36px",
        }}
      >
        {" "}
        <div
          className="reveal"
          style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "20px" }}
        >
          {" "}
          <div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "760px" }}>
            <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "13px", letterSpacing: "0.14em", color: "#1F4FE0" }}>
              {"WHAT WE DO"}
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
              {"Six areas. One team."}
            </h2>
          </div>{" "}
          <p style={{ margin: "0", maxWidth: "380px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
            {"Every service has its own page with examples, steps and prices. Start anywhere."}
          </p>{" "}
        </div>{" "}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            className="reveal sv-row"
            style={{ display: "flex", flexWrap: "wrap", gap: "32px", padding: "36px 0", borderTop: "1px solid #E4E8F1" }}
          >
            {" "}
            <div style={{ flex: "1 1 260px", minWidth: "0", display: "flex", flexDirection: "column", gap: "10px" }}>
              {" "}
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "13px", letterSpacing: "0.12em", color: "#1F4FE0" }}>
                {"01"}
              </span>{" "}
              <span
                style={{
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: "600",
                  fontSize: "28px",
                  letterSpacing: "-0.025em",
                  lineHeight: "1.1",
                }}
              >
                {"Digital Experiences"}
              </span>{" "}
              <span style={{ fontSize: "16px", lineHeight: "1.55", color: "#5A6178", maxWidth: "280px" }}>
                {"Where customers meet you first."}
              </span>{" "}
            </div>{" "}
            <div
              className="sv-grid"
              style={{ flex: "999 1 640px", minWidth: "0", display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "16px" }}
            >
              <Link
                href="/services/website-design-development"
                className="sv-card"
                style={{
                  textDecoration: "none",
                  color: "#0A0D1A",
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                  padding: "26px",
                  borderRadius: "24px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  minHeight: "210px",
                  boxSizing: "border-box",
                }}
              >
                {" "}
                <span
                  className="sv-ic"
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "14px",
                    background: "#EEF2FE",
                    color: "#1F4FE0",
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
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="3" y="4" width="18" height="16" rx="3" />
                    <path d="M3 9h18" />
                    <path d="M6.5 6.5h.01M9 6.5h.01" />
                  </svg>
                </span>{" "}
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "22px",
                    letterSpacing: "-0.02em",
                    lineHeight: "1.15",
                  }}
                >
                  {"Websites"}
                </span>{" "}
                <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A6178" }}>
                  {"Fast, mobile-first sites that turn visitors into calls and bookings."}
                </span>{" "}
                <span
                  className="sv-go"
                  style={{
                    marginTop: "auto",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    fontSize: "14px",
                    fontWeight: "600",
                    color: "#1F4FE0",
                  }}
                >
                  {"Explore "}
                  <span className="sv-ar" aria-hidden="true">
                    {"→"}
                  </span>
                </span>{" "}
              </Link>
              <Link
                href="/services/app-development"
                className="sv-card"
                style={{
                  textDecoration: "none",
                  color: "#0A0D1A",
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                  padding: "26px",
                  borderRadius: "24px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  minHeight: "210px",
                  boxSizing: "border-box",
                }}
              >
                {" "}
                <span
                  className="sv-ic"
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "14px",
                    background: "#EEF2FE",
                    color: "#1F4FE0",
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
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
                    <path d="M11 18.5h2" />
                  </svg>
                </span>{" "}
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "22px",
                    letterSpacing: "-0.02em",
                    lineHeight: "1.15",
                  }}
                >
                  {"App development"}
                </span>{" "}
                <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A6178" }}>
                  {"iPhone and Android apps from one build, on both stores."}
                </span>{" "}
                <span
                  className="sv-go"
                  style={{
                    marginTop: "auto",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    fontSize: "14px",
                    fontWeight: "600",
                    color: "#1F4FE0",
                  }}
                >
                  {"Explore "}
                  <span className="sv-ar" aria-hidden="true">
                    {"→"}
                  </span>
                </span>{" "}
              </Link>
              <Link
                href="/services/ui-ux-design"
                className="sv-card"
                style={{
                  textDecoration: "none",
                  color: "#0A0D1A",
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                  padding: "26px",
                  borderRadius: "24px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  minHeight: "210px",
                  boxSizing: "border-box",
                }}
              >
                {" "}
                <span
                  className="sv-ic"
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "14px",
                    background: "#EEF2FE",
                    color: "#1F4FE0",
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
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="3" />
                    <path d="M3 9h18M9 21V9" />
                  </svg>
                </span>{" "}
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "22px",
                    letterSpacing: "-0.02em",
                    lineHeight: "1.15",
                  }}
                >
                  {"UI/UX design"}
                </span>{" "}
                <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A6178" }}>
                  {"Screens, flows and clickable prototypes, tested before any code."}
                </span>{" "}
                <span
                  className="sv-go"
                  style={{
                    marginTop: "auto",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    fontSize: "14px",
                    fontWeight: "600",
                    color: "#1F4FE0",
                  }}
                >
                  {"Explore "}
                  <span className="sv-ar" aria-hidden="true">
                    {"→"}
                  </span>
                </span>{" "}
              </Link>
            </div>{" "}
          </div>
          <div
            className="reveal sv-row"
            style={{ display: "flex", flexWrap: "wrap", gap: "32px", padding: "36px 0", borderTop: "1px solid #E4E8F1" }}
          >
            {" "}
            <div style={{ flex: "1 1 260px", minWidth: "0", display: "flex", flexDirection: "column", gap: "10px" }}>
              {" "}
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "13px", letterSpacing: "0.12em", color: "#1F4FE0" }}>
                {"02"}
              </span>{" "}
              <span
                style={{
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: "600",
                  fontSize: "28px",
                  letterSpacing: "-0.025em",
                  lineHeight: "1.1",
                }}
              >
                {"Search & Performance Marketing"}
              </span>{" "}
              <span style={{ fontSize: "16px", lineHeight: "1.55", color: "#5A6178", maxWidth: "280px" }}>
                {"Be found when people are ready to buy."}
              </span>{" "}
            </div>{" "}
            <div
              className="sv-grid"
              style={{ flex: "999 1 640px", minWidth: "0", display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "16px" }}
            >
              <Link
                href="/services/search-engine-optimization"
                className="sv-card"
                style={{
                  textDecoration: "none",
                  color: "#0A0D1A",
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                  padding: "26px",
                  borderRadius: "24px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  minHeight: "210px",
                  boxSizing: "border-box",
                }}
              >
                {" "}
                <span
                  className="sv-ic"
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "14px",
                    background: "#EEF2FE",
                    color: "#1F4FE0",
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
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="11" cy="11" r="6.5" />
                    <path d="M16 16l4.5 4.5" />
                  </svg>
                </span>{" "}
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "22px",
                    letterSpacing: "-0.02em",
                    lineHeight: "1.15",
                  }}
                >
                  {"SEO & AI SEO"}
                </span>{" "}
                <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A6178" }}>
                  {"Show up on Google, Maps and AI answers when people search."}
                </span>{" "}
                <span
                  className="sv-go"
                  style={{
                    marginTop: "auto",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    fontSize: "14px",
                    fontWeight: "600",
                    color: "#1F4FE0",
                  }}
                >
                  {"Explore "}
                  <span className="sv-ar" aria-hidden="true">
                    {"→"}
                  </span>
                </span>{" "}
              </Link>
              <Link
                href="/services/google-business-profile"
                className="sv-card"
                style={{
                  textDecoration: "none",
                  color: "#0A0D1A",
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                  padding: "26px",
                  borderRadius: "24px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  minHeight: "210px",
                  boxSizing: "border-box",
                }}
              >
                {" "}
                <span
                  className="sv-ic"
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "14px",
                    background: "#EEF2FE",
                    color: "#1F4FE0",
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
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7z" />
                    <circle cx="12" cy="9" r="2.5" />
                  </svg>
                </span>{" "}
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "22px",
                    letterSpacing: "-0.02em",
                    lineHeight: "1.15",
                  }}
                >
                  {"Google Business Profile"}
                </span>{" "}
                <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A6178" }}>
                  {"Your Maps listing set up, verified and kept active every week."}
                </span>{" "}
                <span
                  className="sv-go"
                  style={{
                    marginTop: "auto",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    fontSize: "14px",
                    fontWeight: "600",
                    color: "#1F4FE0",
                  }}
                >
                  {"Explore "}
                  <span className="sv-ar" aria-hidden="true">
                    {"→"}
                  </span>
                </span>{" "}
              </Link>
              <Link
                href="/services/search-engine-marketing"
                className="sv-card"
                style={{
                  textDecoration: "none",
                  color: "#0A0D1A",
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                  padding: "26px",
                  borderRadius: "24px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  minHeight: "210px",
                  boxSizing: "border-box",
                }}
              >
                {" "}
                <span
                  className="sv-ic"
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "14px",
                    background: "#EEF2FE",
                    color: "#1F4FE0",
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
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="8.5" />
                    <circle cx="12" cy="12" r="4.5" />
                    <circle cx="12" cy="12" r="1" />
                  </svg>
                </span>{" "}
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "22px",
                    letterSpacing: "-0.02em",
                    lineHeight: "1.15",
                  }}
                >
                  {"SEM & PPC"}
                </span>{" "}
                <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A6178" }}>
                  {"Google Ads aimed at people already searching, tracked to the rupee."}
                </span>{" "}
                <span
                  className="sv-go"
                  style={{
                    marginTop: "auto",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    fontSize: "14px",
                    fontWeight: "600",
                    color: "#1F4FE0",
                  }}
                >
                  {"Explore "}
                  <span className="sv-ar" aria-hidden="true">
                    {"→"}
                  </span>
                </span>{" "}
              </Link>
            </div>{" "}
          </div>
          <div
            className="reveal sv-row"
            style={{ display: "flex", flexWrap: "wrap", gap: "32px", padding: "36px 0", borderTop: "1px solid #E4E8F1" }}
          >
            {" "}
            <div style={{ flex: "1 1 260px", minWidth: "0", display: "flex", flexDirection: "column", gap: "10px" }}>
              {" "}
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "13px", letterSpacing: "0.12em", color: "#1F4FE0" }}>
                {"03"}
              </span>{" "}
              <span
                style={{
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: "600",
                  fontSize: "28px",
                  letterSpacing: "-0.025em",
                  lineHeight: "1.1",
                }}
              >
                {"Social & Growth Marketing"}
              </span>{" "}
              <span style={{ fontSize: "16px", lineHeight: "1.55", color: "#5A6178", maxWidth: "280px" }}>
                {"Stay in front of the people who already know you."}
              </span>{" "}
            </div>{" "}
            <div
              className="sv-grid"
              style={{ flex: "999 1 640px", minWidth: "0", display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "16px" }}
            >
              <Link
                href="/services/social-media-management"
                className="sv-card"
                style={{
                  textDecoration: "none",
                  color: "#0A0D1A",
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                  padding: "26px",
                  borderRadius: "24px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  minHeight: "210px",
                  boxSizing: "border-box",
                }}
              >
                {" "}
                <span
                  className="sv-ic"
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "14px",
                    background: "#EEF2FE",
                    color: "#1F4FE0",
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
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.2A8.5 8.5 0 1 1 21 12z" />
                  </svg>
                </span>{" "}
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "22px",
                    letterSpacing: "-0.02em",
                    lineHeight: "1.15",
                  }}
                >
                  {"Social media management"}
                </span>{" "}
                <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A6178" }}>
                  {"Posts, reels and replies that keep your pages active."}
                </span>{" "}
                <span
                  className="sv-go"
                  style={{
                    marginTop: "auto",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    fontSize: "14px",
                    fontWeight: "600",
                    color: "#1F4FE0",
                  }}
                >
                  {"Explore "}
                  <span className="sv-ar" aria-hidden="true">
                    {"→"}
                  </span>
                </span>{" "}
              </Link>
              <Link
                href="/services/social-media-marketing"
                className="sv-card"
                style={{
                  textDecoration: "none",
                  color: "#0A0D1A",
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                  padding: "26px",
                  borderRadius: "24px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  minHeight: "210px",
                  boxSizing: "border-box",
                }}
              >
                {" "}
                <span
                  className="sv-ic"
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "14px",
                    background: "#EEF2FE",
                    color: "#1F4FE0",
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
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M3 10v4h4l7 5V5L7 10H3z" />
                    <path d="M18 9a4 4 0 0 1 0 6" />
                  </svg>
                </span>{" "}
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "22px",
                    letterSpacing: "-0.02em",
                    lineHeight: "1.15",
                  }}
                >
                  {"Social media marketing"}
                </span>{" "}
                <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A6178" }}>
                  {"Meta and Instagram ads that reach the right local buyers."}
                </span>{" "}
                <span
                  className="sv-go"
                  style={{
                    marginTop: "auto",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    fontSize: "14px",
                    fontWeight: "600",
                    color: "#1F4FE0",
                  }}
                >
                  {"Explore "}
                  <span className="sv-ar" aria-hidden="true">
                    {"→"}
                  </span>
                </span>{" "}
              </Link>
              <Link
                href="/services/email-marketing"
                className="sv-card"
                style={{
                  textDecoration: "none",
                  color: "#0A0D1A",
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                  padding: "26px",
                  borderRadius: "24px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  minHeight: "210px",
                  boxSizing: "border-box",
                }}
              >
                {" "}
                <span
                  className="sv-ic"
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "14px",
                    background: "#EEF2FE",
                    color: "#1F4FE0",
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
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="3" y="5" width="18" height="14" rx="3" />
                    <path d="M3.5 7l8.5 6 8.5-6" />
                  </svg>
                </span>{" "}
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "22px",
                    letterSpacing: "-0.02em",
                    lineHeight: "1.15",
                  }}
                >
                  {"Email marketing"}
                </span>{" "}
                <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A6178" }}>
                  {"Newsletters and automatic emails that sell while you sleep."}
                </span>{" "}
                <span
                  className="sv-go"
                  style={{
                    marginTop: "auto",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    fontSize: "14px",
                    fontWeight: "600",
                    color: "#1F4FE0",
                  }}
                >
                  {"Explore "}
                  <span className="sv-ar" aria-hidden="true">
                    {"→"}
                  </span>
                </span>{" "}
              </Link>
            </div>{" "}
          </div>
          <div
            className="reveal sv-row"
            style={{ display: "flex", flexWrap: "wrap", gap: "32px", padding: "36px 0", borderTop: "1px solid #E4E8F1" }}
          >
            {" "}
            <div style={{ flex: "1 1 260px", minWidth: "0", display: "flex", flexDirection: "column", gap: "10px" }}>
              {" "}
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "13px", letterSpacing: "0.12em", color: "#1F4FE0" }}>
                {"04"}
              </span>{" "}
              <span
                style={{
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: "600",
                  fontSize: "28px",
                  letterSpacing: "-0.025em",
                  lineHeight: "1.1",
                }}
              >
                {"Creative & Brand Identity"}
              </span>{" "}
              <span style={{ fontSize: "16px", lineHeight: "1.55", color: "#5A6178", maxWidth: "280px" }}>
                {"Look and sound like a business people trust."}
              </span>{" "}
            </div>{" "}
            <div
              className="sv-grid"
              style={{ flex: "999 1 640px", minWidth: "0", display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "16px" }}
            >
              <Link
                href="/services/graphic-designing"
                className="sv-card"
                style={{
                  textDecoration: "none",
                  color: "#0A0D1A",
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                  padding: "26px",
                  borderRadius: "24px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  minHeight: "210px",
                  boxSizing: "border-box",
                }}
              >
                {" "}
                <span
                  className="sv-ic"
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "14px",
                    background: "#EEF2FE",
                    color: "#1F4FE0",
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
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="13.5" cy="6.5" r="1.5" />
                    <circle cx="17.5" cy="10.5" r="1.5" />
                    <circle cx="8.5" cy="7.5" r="1.5" />
                    <circle cx="6.5" cy="12.5" r="1.5" />
                    <path d="M12 2a10 10 0 0 0 0 20c1.1 0 2-.9 2-2 0-.5-.2-1-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1.1.9-2 2-2h2.4A5.6 5.6 0 0 0 22 9.8C22 5.5 17.5 2 12 2z" />
                  </svg>
                </span>{" "}
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "22px",
                    letterSpacing: "-0.02em",
                    lineHeight: "1.15",
                  }}
                >
                  {"Graphic design"}
                </span>{" "}
                <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A6178" }}>
                  {"Posts, brochures, menus and packaging in your brand."}
                </span>{" "}
                <span
                  className="sv-go"
                  style={{
                    marginTop: "auto",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    fontSize: "14px",
                    fontWeight: "600",
                    color: "#1F4FE0",
                  }}
                >
                  {"Explore "}
                  <span className="sv-ar" aria-hidden="true">
                    {"→"}
                  </span>
                </span>{" "}
              </Link>
              <Link
                href="/services/logo-design"
                className="sv-card"
                style={{
                  textDecoration: "none",
                  color: "#0A0D1A",
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                  padding: "26px",
                  borderRadius: "24px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  minHeight: "210px",
                  boxSizing: "border-box",
                }}
              >
                {" "}
                <span
                  className="sv-ic"
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "14px",
                    background: "#EEF2FE",
                    color: "#1F4FE0",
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
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" />
                    <path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" />
                  </svg>
                </span>{" "}
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "22px",
                    letterSpacing: "-0.02em",
                    lineHeight: "1.15",
                  }}
                >
                  {"Logo design"}
                </span>{" "}
                <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A6178" }}>
                  {"A logo and brand kit you can use everywhere."}
                </span>{" "}
                <span
                  className="sv-go"
                  style={{
                    marginTop: "auto",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    fontSize: "14px",
                    fontWeight: "600",
                    color: "#1F4FE0",
                  }}
                >
                  {"Explore "}
                  <span className="sv-ar" aria-hidden="true">
                    {"→"}
                  </span>
                </span>{" "}
              </Link>
              <Link
                href="/services/content-writing"
                className="sv-card"
                style={{
                  textDecoration: "none",
                  color: "#0A0D1A",
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                  padding: "26px",
                  borderRadius: "24px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  minHeight: "210px",
                  boxSizing: "border-box",
                }}
              >
                {" "}
                <span
                  className="sv-ic"
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "14px",
                    background: "#EEF2FE",
                    color: "#1F4FE0",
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
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M4 20h4L19 9l-4-4L4 16v4z" />
                    <path d="M13.5 6.5l4 4" />
                  </svg>
                </span>{" "}
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "22px",
                    letterSpacing: "-0.02em",
                    lineHeight: "1.15",
                  }}
                >
                  {"Content writing"}
                </span>{" "}
                <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A6178" }}>
                  {"Pages, blogs and product copy in English, Hindi or Hinglish."}
                </span>{" "}
                <span
                  className="sv-go"
                  style={{
                    marginTop: "auto",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    fontSize: "14px",
                    fontWeight: "600",
                    color: "#1F4FE0",
                  }}
                >
                  {"Explore "}
                  <span className="sv-ar" aria-hidden="true">
                    {"→"}
                  </span>
                </span>{" "}
              </Link>
            </div>{" "}
          </div>
          <div
            className="reveal sv-row"
            style={{ display: "flex", flexWrap: "wrap", gap: "32px", padding: "36px 0", borderTop: "1px solid #E4E8F1" }}
          >
            {" "}
            <div style={{ flex: "1 1 260px", minWidth: "0", display: "flex", flexDirection: "column", gap: "10px" }}>
              {" "}
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "13px", letterSpacing: "0.12em", color: "#1F4FE0" }}>
                {"05"}
              </span>{" "}
              <span
                style={{
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: "600",
                  fontSize: "28px",
                  letterSpacing: "-0.025em",
                  lineHeight: "1.1",
                }}
              >
                {"AI & Intelligent Automation"}
              </span>{" "}
              <span style={{ fontSize: "16px", lineHeight: "1.55", color: "#5A6178", maxWidth: "280px" }}>
                {"Hand the busywork to software."}
              </span>{" "}
            </div>{" "}
            <div style={{ flex: "999 1 640px", minWidth: "0" }}>
              <Link
                href="/services/ai-services"
                className="sv-card sv-wide dk"
                style={{
                  textDecoration: "none",
                  color: "#EEF1FF",
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  gap: "28px",
                  padding: "30px",
                  borderRadius: "24px",
                  backgroundColor: "#0A0F24",
                  backgroundImage: "radial-gradient(rgba(143,169,255,0.10) 1px, transparent 1.4px)",
                  backgroundSize: "28px 28px",
                  border: "1px solid #1E2748",
                  boxSizing: "border-box",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                {" "}
                <span
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    width: "420px",
                    height: "420px",
                    right: "-160px",
                    top: "-200px",
                    borderRadius: "50%",
                    background: "radial-gradient(circle, rgba(31,79,224,0.45), transparent 65%)",
                  }}
                />{" "}
                <span style={{ position: "relative", flex: "1 1 280px", display: "flex", flexDirection: "column", gap: "14px" }}>
                  {" "}
                  <span
                    className="sv-ic"
                    style={{
                      width: "48px",
                      height: "48px",
                      borderRadius: "14px",
                      background: "#1F4FE0",
                      color: "#FFFFFF",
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
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" />
                      <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" />
                    </svg>
                  </span>{" "}
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "26px",
                      letterSpacing: "-0.025em",
                      color: "#FFFFFF",
                    }}
                  >
                    {"AI & automation"}
                  </span>{" "}
                  <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#A3ABCF", maxWidth: "380px" }}>
                    {"Chatbots, document assistants and automations, with a person in charge."}
                  </span>{" "}
                </span>{" "}
                <ul
                  style={{
                    position: "relative",
                    flex: "1 1 240px",
                    listStyle: "none",
                    margin: "0",
                    padding: "0",
                    display: "flex",
                    flexDirection: "column",
                    gap: "12px",
                  }}
                >
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5", color: "#C9D0EC" }}>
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
                    {"WhatsApp and website chatbots"}
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5", color: "#C9D0EC" }}>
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
                    {"AI on your own documents"}
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5", color: "#C9D0EC" }}>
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
                    {"Workflow automation"}
                  </li>
                </ul>{" "}
                <span
                  className="sv-go"
                  style={{
                    position: "relative",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    fontSize: "14px",
                    fontWeight: "600",
                    color: "#8FA9FF",
                    padding: "12px 18px",
                    borderRadius: "999px",
                    border: "1px solid #2A3566",
                  }}
                >
                  {"Explore "}
                  <span className="sv-ar" aria-hidden="true">
                    {"→"}
                  </span>
                </span>{" "}
              </Link>
            </div>{" "}
          </div>
          <div
            className="reveal sv-row"
            style={{ display: "flex", flexWrap: "wrap", gap: "32px", padding: "36px 0", borderTop: "1px solid #E4E8F1" }}
          >
            {" "}
            <div style={{ flex: "1 1 260px", minWidth: "0", display: "flex", flexDirection: "column", gap: "10px" }}>
              {" "}
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "13px", letterSpacing: "0.12em", color: "#1F4FE0" }}>
                {"06"}
              </span>{" "}
              <span
                style={{
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: "600",
                  fontSize: "28px",
                  letterSpacing: "-0.025em",
                  lineHeight: "1.1",
                }}
              >
                {"Strategy & Consulting"}
              </span>{" "}
              <span style={{ fontSize: "16px", lineHeight: "1.55", color: "#5A6178", maxWidth: "280px" }}>
                {"Know what to do next, and why."}
              </span>{" "}
            </div>{" "}
            <div style={{ flex: "999 1 640px", minWidth: "0" }}>
              <Link
                href="/services/consultancy"
                className="sv-card sv-wide dk"
                style={{
                  textDecoration: "none",
                  color: "#EEF1FF",
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  gap: "28px",
                  padding: "30px",
                  borderRadius: "24px",
                  backgroundColor: "#0A0F24",
                  backgroundImage: "radial-gradient(rgba(143,169,255,0.10) 1px, transparent 1.4px)",
                  backgroundSize: "28px 28px",
                  border: "1px solid #1E2748",
                  boxSizing: "border-box",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                {" "}
                <span
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    width: "420px",
                    height: "420px",
                    right: "-160px",
                    top: "-200px",
                    borderRadius: "50%",
                    background: "radial-gradient(circle, rgba(31,79,224,0.45), transparent 65%)",
                  }}
                />{" "}
                <span style={{ position: "relative", flex: "1 1 280px", display: "flex", flexDirection: "column", gap: "14px" }}>
                  {" "}
                  <span
                    className="sv-ic"
                    style={{
                      width: "48px",
                      height: "48px",
                      borderRadius: "14px",
                      background: "#1F4FE0",
                      color: "#FFFFFF",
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
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M9 4L3 6.5v13.5L9 17.5l6 2.5 6-2.5V4l-6 2.5z" />
                      <path d="M9 4v13.5M15 6.5V20" />
                    </svg>
                  </span>{" "}
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "26px",
                      letterSpacing: "-0.025em",
                      color: "#FFFFFF",
                    }}
                  >
                    {"Digital strategy & consulting"}
                  </span>{" "}
                  <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#A3ABCF", maxWidth: "380px" }}>
                    {"A clear plan for what to do online, what to buy and what to skip."}
                  </span>{" "}
                </span>{" "}
                <ul
                  style={{
                    position: "relative",
                    flex: "1 1 240px",
                    listStyle: "none",
                    margin: "0",
                    padding: "0",
                    display: "flex",
                    flexDirection: "column",
                    gap: "12px",
                  }}
                >
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5", color: "#C9D0EC" }}>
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
                    {"Digital audit of where you stand"}
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5", color: "#C9D0EC" }}>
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
                    {"A 90-day roadmap"}
                  </li>
                  <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5", color: "#C9D0EC" }}>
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
                    {"Advice on tools and vendors"}
                  </li>
                </ul>{" "}
                <span
                  className="sv-go"
                  style={{
                    position: "relative",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    fontSize: "14px",
                    fontWeight: "600",
                    color: "#8FA9FF",
                    padding: "12px 18px",
                    borderRadius: "999px",
                    border: "1px solid #2A3566",
                  }}
                >
                  {"Explore "}
                  <span className="sv-ar" aria-hidden="true">
                    {"→"}
                  </span>
                </span>{" "}
              </Link>
            </div>{" "}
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
          paddingTop: "clamp(59px, 10.16vw, 130px)",
          display: "flex",
          flexDirection: "column",
          gap: "44px",
        }}
      >
        {" "}
        <div
          className="reveal"
          style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "20px" }}
        >
          {" "}
          <h2
            style={{
              margin: "0",
              maxWidth: "560px",
              fontFamily: "var(--font-inter-tight), sans-serif",
              fontWeight: "600",
              fontSize: "clamp(36px, 5vw, 64px)",
              lineHeight: "1",
              letterSpacing: "-0.035em",
              color: "#0A0D1A",
            }}
          >
            {"Why one team beats four suppliers"}
          </h2>{" "}
          <p style={{ margin: "0", maxWidth: "380px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
            {"Your website, search, ads and design all affect each other. It works better when the same people do them."}
          </p>{" "}
        </div>{" "}
        <div className="reveal" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "16px" }}>
          {" "}
          <div
            style={{
              borderRadius: "28px",
              background: "#FFFFFF",
              border: "1px solid #E4E8F1",
              padding: "32px",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            {" "}
            <span style={{ fontSize: "15px", fontWeight: "600", color: "#5A6178" }}>{"Hiring separately"}</span>{" "}
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", gap: "14px", padding: "16px 0" }}>
                <span
                  aria-hidden="true"
                  style={{
                    width: "24px",
                    height: "24px",
                    flex: "none",
                    borderRadius: "50%",
                    background: "#EEF0F5",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginTop: "1px",
                  }}
                >
                  <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="#5A6178" strokeWidth="3" strokeLinecap="round">
                    <path d="M6 12h12" />
                  </svg>
                </span>
                <span style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <span style={{ fontSize: "15px", fontWeight: "600", color: "#5A6178" }}>{"Who you talk to"}</span>
                  <span style={{ fontSize: "16px", lineHeight: "1.5", color: "#5A6178" }}>
                    {"A different person for the site, the ads and the design"}
                  </span>
                </span>
              </div>
              <div style={{ display: "flex", gap: "14px", padding: "16px 0", borderTop: "1px solid #E9ECF3" }}>
                <span
                  aria-hidden="true"
                  style={{
                    width: "24px",
                    height: "24px",
                    flex: "none",
                    borderRadius: "50%",
                    background: "#EEF0F5",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginTop: "1px",
                  }}
                >
                  <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="#5A6178" strokeWidth="3" strokeLinecap="round">
                    <path d="M6 12h12" />
                  </svg>
                </span>
                <span style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <span style={{ fontSize: "15px", fontWeight: "600", color: "#5A6178" }}>{"The plan"}</span>
                  <span style={{ fontSize: "16px", lineHeight: "1.5", color: "#5A6178" }}>{"Each supplier plans only their own part"}</span>
                </span>
              </div>
              <div style={{ display: "flex", gap: "14px", padding: "16px 0", borderTop: "1px solid #E9ECF3" }}>
                <span
                  aria-hidden="true"
                  style={{
                    width: "24px",
                    height: "24px",
                    flex: "none",
                    borderRadius: "50%",
                    background: "#EEF0F5",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginTop: "1px",
                  }}
                >
                  <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="#5A6178" strokeWidth="3" strokeLinecap="round">
                    <path d="M6 12h12" />
                  </svg>
                </span>
                <span style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <span style={{ fontSize: "15px", fontWeight: "600", color: "#5A6178" }}>{"Joining the work up"}</span>
                  <span style={{ fontSize: "16px", lineHeight: "1.5", color: "#5A6178" }}>
                    {"You pass files and logins between suppliers"}
                  </span>
                </span>
              </div>
              <div style={{ display: "flex", gap: "14px", padding: "16px 0", borderTop: "1px solid #E9ECF3" }}>
                <span
                  aria-hidden="true"
                  style={{
                    width: "24px",
                    height: "24px",
                    flex: "none",
                    borderRadius: "50%",
                    background: "#EEF0F5",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginTop: "1px",
                  }}
                >
                  <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="#5A6178" strokeWidth="3" strokeLinecap="round">
                    <path d="M6 12h12" />
                  </svg>
                </span>
                <span style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <span style={{ fontSize: "15px", fontWeight: "600", color: "#5A6178" }}>{"Adding a service later"}</span>
                  <span style={{ fontSize: "16px", lineHeight: "1.5", color: "#5A6178" }}>{"Find, brief and onboard someone new"}</span>
                </span>
              </div>
            </div>{" "}
          </div>{" "}
          <div
            className="dk"
            style={{
              position: "relative",
              overflow: "hidden",
              borderRadius: "28px",
              backgroundColor: "#0A0F24",
              backgroundImage: "radial-gradient(rgba(143,169,255,0.12) 1px, transparent 1.4px)",
              backgroundSize: "28px 28px",
              padding: "32px",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            {" "}
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                width: "520px",
                height: "520px",
                right: "-260px",
                top: "-280px",
                borderRadius: "50%",
                background: "radial-gradient(circle, rgba(31,79,224,0.55), transparent 65%)",
              }}
            />{" "}
            <span style={{ position: "relative", fontSize: "15px", fontWeight: "600", color: "#C9D5FF" }}>{"With Diziket"}</span>{" "}
            <div style={{ position: "relative", display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", gap: "14px", padding: "16px 0" }}>
                <span
                  aria-hidden="true"
                  style={{
                    width: "24px",
                    height: "24px",
                    flex: "none",
                    borderRadius: "50%",
                    background: "#1F4FE0",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginTop: "1px",
                  }}
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="13"
                    height="13"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                </span>
                <span style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <span style={{ fontSize: "15px", fontWeight: "600", color: "#A3ABCF" }}>{"Who you talk to"}</span>
                  <span style={{ fontSize: "16px", lineHeight: "1.5", color: "#FFFFFF" }}>{"One point of contact for everything"}</span>
                </span>
              </div>
              <div style={{ display: "flex", gap: "14px", padding: "16px 0", borderTop: "1px solid #26305A" }}>
                <span
                  aria-hidden="true"
                  style={{
                    width: "24px",
                    height: "24px",
                    flex: "none",
                    borderRadius: "50%",
                    background: "#1F4FE0",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginTop: "1px",
                  }}
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="13"
                    height="13"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                </span>
                <span style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <span style={{ fontSize: "15px", fontWeight: "600", color: "#A3ABCF" }}>{"The plan"}</span>
                  <span style={{ fontSize: "16px", lineHeight: "1.5", color: "#FFFFFF" }}>{"One plan that covers every service"}</span>
                </span>
              </div>
              <div style={{ display: "flex", gap: "14px", padding: "16px 0", borderTop: "1px solid #26305A" }}>
                <span
                  aria-hidden="true"
                  style={{
                    width: "24px",
                    height: "24px",
                    flex: "none",
                    borderRadius: "50%",
                    background: "#1F4FE0",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginTop: "1px",
                  }}
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="13"
                    height="13"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                </span>
                <span style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <span style={{ fontSize: "15px", fontWeight: "600", color: "#A3ABCF" }}>{"Joining the work up"}</span>
                  <span style={{ fontSize: "16px", lineHeight: "1.5", color: "#FFFFFF" }}>{"We handle the hand-offs inside the team"}</span>
                </span>
              </div>
              <div style={{ display: "flex", gap: "14px", padding: "16px 0", borderTop: "1px solid #26305A" }}>
                <span
                  aria-hidden="true"
                  style={{
                    width: "24px",
                    height: "24px",
                    flex: "none",
                    borderRadius: "50%",
                    background: "#1F4FE0",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginTop: "1px",
                  }}
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="13"
                    height="13"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                </span>
                <span style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <span style={{ fontSize: "15px", fontWeight: "600", color: "#A3ABCF" }}>{"Adding a service later"}</span>
                  <span style={{ fontSize: "16px", lineHeight: "1.5", color: "#FFFFFF" }}>{"Ask the team you already work with"}</span>
                </span>
              </div>
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <section
        style={{
          marginTop: "clamp(59px, 10.16vw, 130px)",
          background: "#F8F9FC",
          borderTop: "1px solid #EEF0F5",
          borderBottom: "1px solid #EEF0F5",
          padding: "clamp(40px, 5vw, 64px) 24px clamp(45px, 7.81vw, 100px)",
        }}
      >
        {" "}
        <div style={{ maxWidth: "1100px", margin: "0 auto", display: "flex", flexDirection: "column", alignItems: "center", gap: "56px" }}>
          {" "}
          <div
            className="reveal"
            style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "16px" }}
          >
            {" "}
            <h2
              style={{
                margin: "0",
                fontFamily: "var(--font-inter-tight), sans-serif",
                fontWeight: "600",
                fontSize: "clamp(36px, 5vw, 60px)",
                lineHeight: "1",
                letterSpacing: "-0.035em",
                color: "#0A0D1A",
              }}
            >
              {"Every service runs the same way"}
            </h2>{" "}
            <p style={{ margin: "0", maxWidth: "440px", fontSize: "16px", lineHeight: "1.6", color: "#5A6178" }}>
              {"Whether it’s a logo or a full marketing plan, you always know what happens next."}
            </p>{" "}
          </div>{" "}
          <div
            className="reveal sw-row"
            style={{ position: "relative", width: "100%", display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))" }}
          >
            {" "}
            <span
              className="sw-line"
              aria-hidden="true"
              style={{ position: "absolute", left: "12.5%", right: "12.5%", top: "19px", height: "2px", background: "#DCE4FB" }}
            />{" "}
            <div
              className="sw-step"
              style={{
                position: "relative",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                gap: "12px",
                padding: "0 14px",
              }}
            >
              {" "}
              <span
                className="sw-n"
                style={{
                  position: "relative",
                  zIndex: "1",
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  background: "#1F4FE0",
                  color: "#FFFFFF",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "15px",
                  fontWeight: "600",
                  boxShadow: "0 0 0 5px #FFFFFF, 0 8px 18px -6px rgba(31,79,224,0.6)",
                }}
              >
                {"1"}
              </span>{" "}
              <span
                style={{
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: "600",
                  fontSize: "22px",
                  letterSpacing: "-0.02em",
                  color: "#0A0D1A",
                  paddingTop: "10px",
                }}
              >
                {"Discovery"}
              </span>{" "}
              <span style={{ fontSize: "15px", lineHeight: "1.5", color: "#5A6178", maxWidth: "220px" }}>
                {"A call to learn your goals, your challenges and who your customers are."}
              </span>{" "}
            </div>
            <div
              className="sw-step"
              style={{
                position: "relative",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                gap: "12px",
                padding: "0 14px",
              }}
            >
              {" "}
              <span
                className="sw-n"
                style={{
                  position: "relative",
                  zIndex: "1",
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  background: "#1F4FE0",
                  color: "#FFFFFF",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "15px",
                  fontWeight: "600",
                  boxShadow: "0 0 0 5px #FFFFFF, 0 8px 18px -6px rgba(31,79,224,0.6)",
                }}
              >
                {"2"}
              </span>{" "}
              <span
                style={{
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: "600",
                  fontSize: "22px",
                  letterSpacing: "-0.02em",
                  color: "#0A0D1A",
                  paddingTop: "10px",
                }}
              >
                {"Planning"}
              </span>{" "}
              <span style={{ fontSize: "15px", lineHeight: "1.5", color: "#5A6178", maxWidth: "220px" }}>
                {"A plan made for you: the key actions, the timeline and the platforms."}
              </span>{" "}
            </div>
            <div
              className="sw-step"
              style={{
                position: "relative",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                gap: "12px",
                padding: "0 14px",
              }}
            >
              {" "}
              <span
                className="sw-n"
                style={{
                  position: "relative",
                  zIndex: "1",
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  background: "#1F4FE0",
                  color: "#FFFFFF",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "15px",
                  fontWeight: "600",
                  boxShadow: "0 0 0 5px #FFFFFF, 0 8px 18px -6px rgba(31,79,224,0.6)",
                }}
              >
                {"3"}
              </span>{" "}
              <span
                style={{
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: "600",
                  fontSize: "22px",
                  letterSpacing: "-0.02em",
                  color: "#0A0D1A",
                  paddingTop: "10px",
                }}
              >
                {"Execution"}
              </span>{" "}
              <span style={{ fontSize: "15px", lineHeight: "1.5", color: "#5A6178", maxWidth: "220px" }}>
                {"Once you approve, we get to work and keep you updated."}
              </span>{" "}
            </div>
            <div
              className="sw-step"
              style={{
                position: "relative",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                gap: "12px",
                padding: "0 14px",
              }}
            >
              {" "}
              <span
                className="sw-n"
                style={{
                  position: "relative",
                  zIndex: "1",
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  background: "#1F4FE0",
                  color: "#FFFFFF",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "15px",
                  fontWeight: "600",
                  boxShadow: "0 0 0 5px #FFFFFF, 0 8px 18px -6px rgba(31,79,224,0.6)",
                }}
              >
                {"4"}
              </span>{" "}
              <span
                style={{
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: "600",
                  fontSize: "22px",
                  letterSpacing: "-0.02em",
                  color: "#0A0D1A",
                  paddingTop: "10px",
                }}
              >
                {"Optimization"}
              </span>{" "}
              <span style={{ fontSize: "15px", lineHeight: "1.5", color: "#5A6178", maxWidth: "220px" }}>
                {"We track results, keep improving and send regular reports."}
              </span>{" "}
            </div>{" "}
          </div>{" "}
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
        }}
      >
        {" "}
        <div
          className="reveal"
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "24px",
            padding: "32px 36px",
            borderRadius: "28px",
            background: "linear-gradient(120deg, #EEF2FE, #F4F6FB 60%, #E8F9FD)",
            border: "1px solid #DCE4FB",
          }}
        >
          {" "}
          <div style={{ display: "flex", flexDirection: "column", gap: "8px", maxWidth: "620px" }}>
            <span
              style={{ fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "600", fontSize: "30px", letterSpacing: "-0.03em" }}
            >
              {"Know the price before we start."}
            </span>
            <span style={{ fontSize: "16px", lineHeight: "1.6", color: "#5A6178" }}>
              {"Fixed plans for websites, SEO, social, ads and design. Or try a free check of how your business shows up online today."}
            </span>
          </div>{" "}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
            <Link
              href="/pricing"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                background: "#1F4FE0",
                color: "#FFFFFF",
                textDecoration: "none",
                fontWeight: "600",
                fontSize: "16px",
                padding: "15px 24px",
                borderRadius: "999px",
              }}
            >
              {"See pricing "}
              <span aria-hidden="true">{"→"}</span>
            </Link>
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
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <section style={{ maxWidth: "1100px", margin: "0 auto", padding: "clamp(50px, 8.59vw, 110px) 24px 0", boxSizing: "border-box" }}>
        {" "}
        <div
          className="reveal"
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "40px",
            padding: "36px",
            borderRadius: "28px",
            background: "#FFFFFF",
            border: "1px solid #E4E8F1",
          }}
        >
          {" "}
          <div style={{ flex: "1 1 300px", minWidth: "0", display: "flex", flexDirection: "column", gap: "18px" }}>
            {" "}
            <h2
              style={{
                margin: "0",
                maxWidth: "300px",
                fontFamily: "var(--font-inter-tight), sans-serif",
                fontWeight: "600",
                fontSize: "40px",
                lineHeight: "1.02",
                letterSpacing: "-0.035em",
                color: "#0A0D1A",
              }}
            >
              {"Not ready to talk? Start with a free check."}
            </h2>{" "}
            <p style={{ margin: "0", maxWidth: "340px", fontSize: "16px", lineHeight: "1.6", color: "#5A6178" }}>
              {"Free tools from our team that show where you stand today."}
            </p>{" "}
          </div>{" "}
          <div
            className="fc-grid"
            style={{ flex: "999 1 520px", minWidth: "0", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "12px" }}
          >
            <Link
              href="/check"
              className="fc-t"
              style={{
                textDecoration: "none",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
                padding: "22px 20px",
                borderRadius: "16px",
                background: "#F5F7FB",
                border: "1px solid #EBEEF5",
              }}
            >
              <span style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "17px",
                    letterSpacing: "-0.01em",
                    color: "#0A0D1A",
                  }}
                >
                  {"Visibility check"}
                </span>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="fc-ar"
                  style={{ flex: "none" }}
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
              <span style={{ fontSize: "13.5px", lineHeight: "1.5", color: "#5A6178" }}>
                {"See whether customers find you on Google and in AI answers."}
              </span>
            </Link>
            <a
              href="#contact"
              className="fc-t"
              style={{
                textDecoration: "none",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
                padding: "22px 20px",
                borderRadius: "16px",
                background: "#F5F7FB",
                border: "1px solid #EBEEF5",
              }}
            >
              <span style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "17px",
                    letterSpacing: "-0.01em",
                    color: "#0A0D1A",
                  }}
                >
                  {"SEO Audit"}
                </span>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="fc-ar"
                  style={{ flex: "none" }}
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
              <span style={{ fontSize: "13.5px", lineHeight: "1.5", color: "#5A6178" }}>
                {"Check any page for the SEO basics Google looks at."}
              </span>
            </a>
            <a
              href="#contact"
              className="fc-t"
              style={{
                textDecoration: "none",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
                padding: "22px 20px",
                borderRadius: "16px",
                background: "#F5F7FB",
                border: "1px solid #EBEEF5",
              }}
            >
              <span style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "17px",
                    letterSpacing: "-0.01em",
                    color: "#0A0D1A",
                  }}
                >
                  {"Invoice Creator"}
                </span>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="fc-ar"
                  style={{ flex: "none" }}
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
              <span style={{ fontSize: "13.5px", lineHeight: "1.5", color: "#5A6178" }}>
                {"Make a clean invoice and download it as a PDF."}
              </span>
            </a>
            <a
              href="#contact"
              className="fc-t"
              style={{
                textDecoration: "none",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
                padding: "22px 20px",
                borderRadius: "16px",
                background: "#F5F7FB",
                border: "1px solid #EBEEF5",
              }}
            >
              <span style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "17px",
                    letterSpacing: "-0.01em",
                    color: "#0A0D1A",
                  }}
                >
                  {"GMB Audit"}
                </span>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#1F4FE0"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="fc-ar"
                  style={{ flex: "none" }}
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
              <span style={{ fontSize: "13.5px", lineHeight: "1.5", color: "#5A6178" }}>
                {"See how complete your Google Business Profile is."}
              </span>
            </a>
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
          paddingTop: "clamp(59px, 10.16vw, 130px)",
          paddingBottom: "clamp(54px, 9.38vw, 120px)",
        }}
      >
        {" "}
        <ServiceContact service="Services" path="/services" general />{" "}
      </section>{" "}
    </div>
  );
}
