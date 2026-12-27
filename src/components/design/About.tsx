"use client";
// Generated from the design export (About). Edit the copy here; layout and styles come from the design.
/* eslint-disable @typescript-eslint/no-explicit-any */
import { type CSSProperties } from "react";
import Link from "next/link";
import { ServiceContact } from "./ServiceContact";
import { useDC } from "./dc";
import { Component } from "./About.logic";
import "./About.css";

export function AboutPage() {
  const { hwRef }: any = useDC(Component);
  return (
    <div
      className="dz dz-about"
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
        className="ab-hero"
        style={{
          maxWidth: "1240px",
          margin: "0 auto",
          paddingLeft: "24px",
          paddingRight: "24px",
          boxSizing: "border-box",
          paddingTop: "clamp(43px, 7.5vw, 96px)",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: "56px",
        }}
      >
        {" "}
        <div style={{ flex: "1 1 500px", minWidth: "0", display: "flex", flexDirection: "column", gap: "26px" }}>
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
            {"ABOUT DIZIKET · SINCE 2021"}
          </span>{" "}
          <h1
            className="up d1"
            style={{
              margin: "0",
              fontFamily: "var(--font-inter-tight), sans-serif",
              fontWeight: "600",
              fontSize: "clamp(48px, 6.6vw, 96px)",
              lineHeight: "0.96",
              letterSpacing: "-0.045em",
            }}
          >
            {"Built from an idea. "}
            <span className="ab-grad">{"Growing with purpose."}</span>
          </h1>{" "}
          <p className="up d2" style={{ margin: "0", maxWidth: "540px", fontSize: "19px", lineHeight: "1.6", color: "#5A6178" }}>
            {
              "Diziket is a remote digital growth and technology agency. We help businesses build stronger digital identities, reach the right people and grow."
            }
          </p>{" "}
          <div className="up d3 dz-btns" style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
            <a
              href="#story"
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
              {"Read our story "}
              <span aria-hidden="true">{"↓"}</span>
            </a>
            <Link
              href="/portfolio"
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
              {"See our work"}
            </Link>
          </div>{" "}
        </div>{" "}
        <div className="up d2" style={{ flex: "1 1 460px", minWidth: "0", position: "relative" }}>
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
          <div style={{ position: "relative", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "14px" }}>
            {" "}
            <div
              className="ab-stat"
              style={
                {
                  "--i": "0",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: "18px",
                  padding: "24px",
                  borderRadius: "24px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  minHeight: "150px",
                } as CSSProperties
              }
            >
              {" "}
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.12em", color: "#8A90A6" }}>
                {"01"}
              </span>{" "}
              <span style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "52px",
                    lineHeight: "1",
                    letterSpacing: "-0.04em",
                    color: "#1F4FE0",
                  }}
                >
                  {"2021"}
                </span>
                <span style={{ fontSize: "15px", color: "#5A6178" }}>{"Founded"}</span>
              </span>{" "}
            </div>
            <div
              className="ab-stat"
              style={
                {
                  "--i": "1",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: "18px",
                  padding: "24px",
                  borderRadius: "24px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  minHeight: "150px",
                } as CSSProperties
              }
            >
              {" "}
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.12em", color: "#8A90A6" }}>
                {"02"}
              </span>{" "}
              <span style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "52px",
                    lineHeight: "1",
                    letterSpacing: "-0.04em",
                    color: "#0A0D1A",
                  }}
                >
                  {"6"}
                </span>
                <span style={{ fontSize: "15px", color: "#5A6178" }}>{"Service areas"}</span>
              </span>{" "}
            </div>
            <div
              className="ab-stat"
              style={
                {
                  "--i": "2",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: "18px",
                  padding: "24px",
                  borderRadius: "24px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  minHeight: "150px",
                } as CSSProperties
              }
            >
              {" "}
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.12em", color: "#8A90A6" }}>
                {"03"}
              </span>{" "}
              <span style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "52px",
                    lineHeight: "1",
                    letterSpacing: "-0.04em",
                    color: "#0A0D1A",
                  }}
                >
                  {"14"}
                </span>
                <span style={{ fontSize: "15px", color: "#5A6178" }}>{"Services, one team"}</span>
              </span>{" "}
            </div>
            <div
              className="ab-stat"
              style={
                {
                  "--i": "3",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: "18px",
                  padding: "24px",
                  borderRadius: "24px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  minHeight: "150px",
                } as CSSProperties
              }
            >
              {" "}
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.12em", color: "#8A90A6" }}>
                {"04"}
              </span>{" "}
              <span style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "52px",
                    lineHeight: "1",
                    letterSpacing: "-0.04em",
                    color: "#0A0D1A",
                  }}
                >
                  {"4"}
                </span>
                <span style={{ fontSize: "15px", color: "#5A6178" }}>{"Countries we’ve built for"}</span>
              </span>{" "}
            </div>{" "}
            <div
              className="dk"
              style={{
                gridColumn: "1 / -1",
                position: "relative",
                overflow: "hidden",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "20px",
                padding: "26px 28px",
                borderRadius: "24px",
                backgroundColor: "#0A0F24",
                backgroundImage: "radial-gradient(rgba(143,169,255,0.12) 1px, transparent 1.4px)",
                backgroundSize: "28px 28px",
              }}
            >
              {" "}
              <span
                aria-hidden="true"
                style={{
                  position: "absolute",
                  width: "380px",
                  height: "380px",
                  right: "-140px",
                  top: "-190px",
                  borderRadius: "50%",
                  background: "radial-gradient(circle, rgba(31,79,224,0.55), transparent 65%)",
                }}
              />{" "}
              <span
                style={{
                  position: "relative",
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: "600",
                  fontSize: "26px",
                  letterSpacing: "-0.025em",
                  color: "#FFFFFF",
                }}
              >
                {"And we’re only getting started."}
              </span>{" "}
              <span
                className="ab-pulse"
                aria-hidden="true"
                style={{ position: "relative", width: "14px", height: "14px", flex: "none", borderRadius: "50%", background: "#22D3EE" }}
              />{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <section
        id="story"
        className="ab-sec"
        style={{
          maxWidth: "1240px",
          margin: "0 auto",
          paddingLeft: "24px",
          paddingRight: "24px",
          boxSizing: "border-box",
          paddingTop: "clamp(68px, 11.72vw, 150px)",
          display: "flex",
          flexWrap: "wrap",
          gap: "56px",
          alignItems: "flex-start",
        }}
      >
        {" "}
        <div className="reveal" style={{ flex: "1 1 380px", minWidth: "0", display: "flex", flexDirection: "column", gap: "18px" }}>
          {" "}
          <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "13px", letterSpacing: "0.14em", color: "#1F4FE0" }}>
            {"01 · WHERE IT ALL BEGAN"}
          </span>{" "}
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
            {"From freelance projects to a growing agency."}
          </h2>{" "}
          <div style={{ display: "flex", alignItems: "center", gap: "14px", paddingTop: "10px" }}>
            {" "}
            <span
              style={{
                fontFamily: "var(--font-inter-tight), sans-serif",
                fontWeight: "600",
                fontSize: "64px",
                lineHeight: "1",
                letterSpacing: "-0.04em",
                color: "transparent",
                WebkitTextStroke: "1.5px #1F4FE0",
              }}
            >
              {"2021"}
            </span>{" "}
            <span style={{ height: "2px", flex: "1", maxWidth: "120px", background: "linear-gradient(90deg, #1F4FE0, transparent)" }} />{" "}
            <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.12em", color: "#5A6178" }}>
              {"TODAY"}
            </span>{" "}
          </div>{" "}
        </div>{" "}
        <div className="reveal" style={{ flex: "1 1 520px", minWidth: "0", display: "flex", flexDirection: "column", gap: "22px" }}>
          {" "}
          <p style={{ margin: "0", fontSize: "19px", lineHeight: "1.7", color: "#0A0D1A" }}>
            {"Diziket started in 2021 with a simple ambition: to build something of our own in the digital world."}
          </p>
          <p style={{ margin: "0", fontSize: "19px", lineHeight: "1.7", color: "#5A6178" }}>
            {
              "What began with freelancing and small website projects slowly grew into something bigger. We helped businesses get online, learned the industry and found out what it really takes to deliver work that matters."
            }
          </p>
          <p style={{ margin: "0", fontSize: "19px", lineHeight: "1.7", color: "#5A6178" }}>
            {
              "It wasn’t always easy. Finding the right people, building a dependable network and keeping quality consistent took time. From day one, we focused on making quality digital work affordable, without cutting the value clients get."
            }
          </p>
          <p style={{ margin: "0", fontSize: "19px", lineHeight: "1.7", color: "#5A6178" }}>
            {
              "Every project brought new experience, new relationships and room to grow. Our work spread beyond websites into digital marketing, design, branding and technology."
            }
          </p>{" "}
          <div
            style={{
              marginTop: "10px",
              padding: "26px 28px",
              borderRadius: "24px",
              background: "linear-gradient(135deg, #EEF2FE, #F4F6FB 60%, #E8F9FD)",
              border: "1px solid #DCE4FB",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            {" "}
            <span style={{ fontSize: "17px", lineHeight: "1.6", color: "#2A3045" }}>
              {
                "Today, Diziket is becoming a digital growth and technology agency. What started small has become a continuing journey of learning, building and growing."
              }
            </span>{" "}
            <span
              style={{
                fontFamily: "var(--font-inter-tight), sans-serif",
                fontWeight: "600",
                fontSize: "28px",
                letterSpacing: "-0.03em",
                color: "#1F4FE0",
              }}
            >
              {"And we’re only getting started."}
            </span>{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <section
        className="ab-sec"
        style={{
          maxWidth: "1240px",
          margin: "0 auto",
          paddingLeft: "24px",
          paddingRight: "24px",
          boxSizing: "border-box",
          paddingTop: "clamp(68px, 11.72vw, 150px)",
        }}
      >
        {" "}
        <div
          className="dk reveal ab-box"
          style={{
            position: "relative",
            overflow: "hidden",
            borderRadius: "32px",
            backgroundColor: "#0A0F24",
            backgroundImage: "radial-gradient(rgba(143,169,255,0.12) 1px, transparent 1.4px)",
            backgroundSize: "28px 28px",
            padding: "clamp(32px, 6vw, 72px)",
            display: "flex",
            flexDirection: "column",
            gap: "48px",
          }}
        >
          {" "}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              width: "700px",
              height: "700px",
              left: "-260px",
              top: "-380px",
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(31,79,224,0.45), transparent 65%)",
            }}
          />{" "}
          <div
            style={{
              position: "relative",
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: "24px",
            }}
          >
            {" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "760px" }}>
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "13px", letterSpacing: "0.14em", color: "#8FA9FF" }}>
                {"02 · WHAT WE BELIEVE"}
              </span>
              <h2
                style={{
                  margin: "0",
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: "600",
                  fontSize: "clamp(36px, 5vw, 64px)",
                  lineHeight: "1",
                  letterSpacing: "-0.035em",
                  color: "#FFFFFF",
                }}
              >
                {"Good work should create real value, not just look good."}
              </h2>
            </div>{" "}
            <p style={{ margin: "0", maxWidth: "360px", fontSize: "17px", lineHeight: "1.6", color: "#A3ABCF" }}>
              {"Every business deserves quality digital work, whatever its size or stage. Three principles guide how we work."}
            </p>{" "}
          </div>{" "}
          <div
            className="ab-3"
            style={{ position: "relative", display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "16px" }}
          >
            <div
              className="ab-pr"
              style={{
                position: "relative",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                padding: "30px",
                borderRadius: "24px",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid #222B52",
              }}
            >
              {" "}
              <span className="ab-pr-glow" aria-hidden="true" />{" "}
              <span style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span
                  className="ab-pr-ic"
                  style={{
                    width: "52px",
                    height: "52px",
                    borderRadius: "16px",
                    background: "rgba(31,79,224,0.25)",
                    color: "#8FA9FF",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="24"
                    height="24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 2l3 6.5 7 .9-5.1 4.8 1.3 7L12 17.8 5.8 21.2l1.3-7L2 9.4l7-.9z" />
                  </svg>
                </span>
                <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "13px", color: "#4A5784" }}>{"01"}</span>
              </span>{" "}
              <span
                style={{
                  position: "relative",
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: "600",
                  fontSize: "24px",
                  lineHeight: "1.15",
                  letterSpacing: "-0.02em",
                  color: "#FFFFFF",
                }}
              >
                {"Quality without unnecessary costs"}
              </span>{" "}
              <span style={{ position: "relative", fontSize: "16px", lineHeight: "1.6", color: "#A3ABCF" }}>
                {"High-quality digital work should be within reach. We deliver real value and keep every solution commercially sensible."}
              </span>{" "}
            </div>
            <div
              className="ab-pr"
              style={{
                position: "relative",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                padding: "30px",
                borderRadius: "24px",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid #222B52",
              }}
            >
              {" "}
              <span className="ab-pr-glow" aria-hidden="true" />{" "}
              <span style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span
                  className="ab-pr-ic"
                  style={{
                    width: "52px",
                    height: "52px",
                    borderRadius: "16px",
                    background: "rgba(31,79,224,0.25)",
                    color: "#8FA9FF",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="24"
                    height="24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="9" cy="8" r="3.5" />
                    <path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
                    <circle cx="17.5" cy="9" r="2.5" />
                    <path d="M16 14.2a5 5 0 0 1 5.5 5" />
                  </svg>
                </span>
                <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "13px", color: "#4A5784" }}>{"02"}</span>
              </span>{" "}
              <span
                style={{
                  position: "relative",
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: "600",
                  fontSize: "24px",
                  lineHeight: "1.15",
                  letterSpacing: "-0.02em",
                  color: "#FFFFFF",
                }}
              >
                {"People behind the work"}
              </span>{" "}
              <span style={{ position: "relative", fontSize: "16px", lineHeight: "1.6", color: "#A3ABCF" }}>
                {"Great results come from the right people, the right skills and a real understanding of what each business needs."}
              </span>{" "}
            </div>
            <div
              className="ab-pr"
              style={{
                position: "relative",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                padding: "30px",
                borderRadius: "24px",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid #222B52",
              }}
            >
              {" "}
              <span className="ab-pr-glow" aria-hidden="true" />{" "}
              <span style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span
                  className="ab-pr-ic"
                  style={{
                    width: "52px",
                    height: "52px",
                    borderRadius: "16px",
                    background: "rgba(31,79,224,0.25)",
                    color: "#8FA9FF",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="24"
                    height="24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M4 20l6-6 4 4 7-9" />
                    <path d="M15 9h6v6" />
                  </svg>
                </span>
                <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "13px", color: "#4A5784" }}>{"03"}</span>
              </span>{" "}
              <span
                style={{
                  position: "relative",
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: "600",
                  fontSize: "24px",
                  lineHeight: "1.15",
                  letterSpacing: "-0.02em",
                  color: "#FFFFFF",
                }}
              >
                {"Growth through innovation"}
              </span>{" "}
              <span style={{ position: "relative", fontSize: "16px", lineHeight: "1.6", color: "#A3ABCF" }}>
                {
                  "The digital world never stands still. We keep exploring better technology, fresh ideas and smarter strategies to move businesses forward."
                }
              </span>{" "}
            </div>
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <section
        className="ab-sec"
        style={{
          maxWidth: "1240px",
          margin: "0 auto",
          paddingLeft: "24px",
          paddingRight: "24px",
          boxSizing: "border-box",
          paddingTop: "clamp(68px, 11.72vw, 150px)",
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
          <div style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "760px" }}>
            <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "13px", letterSpacing: "0.14em", color: "#1F4FE0" }}>
              {"03 · WHAT WE BRING TO THE TABLE"}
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
              {"Everything your business needs to move forward digitally."}
            </h2>
          </div>{" "}
          <p style={{ margin: "0", maxWidth: "380px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
            {"Creativity, technology and marketing, brought together in six core areas."}
          </p>{" "}
        </div>{" "}
        <div className="reveal ab-3" style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "16px" }}>
          <Link
            href="/services"
            className="ab-area"
            style={{
              textDecoration: "none",
              color: "#0A0D1A",
              display: "flex",
              flexDirection: "column",
              gap: "18px",
              padding: "28px",
              borderRadius: "24px",
              background: "#FFFFFF",
              border: "1px solid #E4E8F1",
              minHeight: "220px",
              boxSizing: "border-box",
            }}
          >
            {" "}
            <span style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span
                className="ab-num"
                style={{
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: "600",
                  fontSize: "44px",
                  lineHeight: "1",
                  letterSpacing: "-0.04em",
                  color: "transparent",
                  WebkitTextStroke: "1.2px #C9D5FF",
                }}
              >
                {"01"}
              </span>
              <span
                className="ab-ar"
                aria-hidden="true"
                style={{
                  width: "38px",
                  height: "38px",
                  borderRadius: "50%",
                  border: "1px solid #DDE2EC",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#1F4FE0",
                }}
              >
                {"→"}
              </span>
            </span>{" "}
            <span
              style={{
                fontFamily: "var(--font-inter-tight), sans-serif",
                fontWeight: "600",
                fontSize: "24px",
                lineHeight: "1.15",
                letterSpacing: "-0.02em",
              }}
            >
              {"Digital Experiences"}
            </span>{" "}
            <span style={{ marginTop: "auto", display: "flex", flexWrap: "wrap", gap: "6px" }}>
              <span style={{ fontSize: "13px", color: "#1F4FE0", background: "#EEF2FE", borderRadius: "999px", padding: "5px 11px" }}>
                {"Websites"}
              </span>
              <span style={{ fontSize: "13px", color: "#1F4FE0", background: "#EEF2FE", borderRadius: "999px", padding: "5px 11px" }}>
                {"Apps"}
              </span>
              <span style={{ fontSize: "13px", color: "#1F4FE0", background: "#EEF2FE", borderRadius: "999px", padding: "5px 11px" }}>
                {"UI/UX"}
              </span>
            </span>{" "}
          </Link>
          <Link
            href="/services"
            className="ab-area"
            style={{
              textDecoration: "none",
              color: "#0A0D1A",
              display: "flex",
              flexDirection: "column",
              gap: "18px",
              padding: "28px",
              borderRadius: "24px",
              background: "#FFFFFF",
              border: "1px solid #E4E8F1",
              minHeight: "220px",
              boxSizing: "border-box",
            }}
          >
            {" "}
            <span style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span
                className="ab-num"
                style={{
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: "600",
                  fontSize: "44px",
                  lineHeight: "1",
                  letterSpacing: "-0.04em",
                  color: "transparent",
                  WebkitTextStroke: "1.2px #C9D5FF",
                }}
              >
                {"02"}
              </span>
              <span
                className="ab-ar"
                aria-hidden="true"
                style={{
                  width: "38px",
                  height: "38px",
                  borderRadius: "50%",
                  border: "1px solid #DDE2EC",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#1F4FE0",
                }}
              >
                {"→"}
              </span>
            </span>{" "}
            <span
              style={{
                fontFamily: "var(--font-inter-tight), sans-serif",
                fontWeight: "600",
                fontSize: "24px",
                lineHeight: "1.15",
                letterSpacing: "-0.02em",
              }}
            >
              {"Search & Performance Marketing"}
            </span>{" "}
            <span style={{ marginTop: "auto", display: "flex", flexWrap: "wrap", gap: "6px" }}>
              <span style={{ fontSize: "13px", color: "#1F4FE0", background: "#EEF2FE", borderRadius: "999px", padding: "5px 11px" }}>
                {"SEO & AI SEO"}
              </span>
              <span style={{ fontSize: "13px", color: "#1F4FE0", background: "#EEF2FE", borderRadius: "999px", padding: "5px 11px" }}>
                {"Google Business Profile"}
              </span>
              <span style={{ fontSize: "13px", color: "#1F4FE0", background: "#EEF2FE", borderRadius: "999px", padding: "5px 11px" }}>
                {"SEM & PPC"}
              </span>
            </span>{" "}
          </Link>
          <Link
            href="/services"
            className="ab-area"
            style={{
              textDecoration: "none",
              color: "#0A0D1A",
              display: "flex",
              flexDirection: "column",
              gap: "18px",
              padding: "28px",
              borderRadius: "24px",
              background: "#FFFFFF",
              border: "1px solid #E4E8F1",
              minHeight: "220px",
              boxSizing: "border-box",
            }}
          >
            {" "}
            <span style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span
                className="ab-num"
                style={{
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: "600",
                  fontSize: "44px",
                  lineHeight: "1",
                  letterSpacing: "-0.04em",
                  color: "transparent",
                  WebkitTextStroke: "1.2px #C9D5FF",
                }}
              >
                {"03"}
              </span>
              <span
                className="ab-ar"
                aria-hidden="true"
                style={{
                  width: "38px",
                  height: "38px",
                  borderRadius: "50%",
                  border: "1px solid #DDE2EC",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#1F4FE0",
                }}
              >
                {"→"}
              </span>
            </span>{" "}
            <span
              style={{
                fontFamily: "var(--font-inter-tight), sans-serif",
                fontWeight: "600",
                fontSize: "24px",
                lineHeight: "1.15",
                letterSpacing: "-0.02em",
              }}
            >
              {"Social & Growth Marketing"}
            </span>{" "}
            <span style={{ marginTop: "auto", display: "flex", flexWrap: "wrap", gap: "6px" }}>
              <span style={{ fontSize: "13px", color: "#1F4FE0", background: "#EEF2FE", borderRadius: "999px", padding: "5px 11px" }}>
                {"Social media"}
              </span>
              <span style={{ fontSize: "13px", color: "#1F4FE0", background: "#EEF2FE", borderRadius: "999px", padding: "5px 11px" }}>
                {"Social ads"}
              </span>
              <span style={{ fontSize: "13px", color: "#1F4FE0", background: "#EEF2FE", borderRadius: "999px", padding: "5px 11px" }}>
                {"Email"}
              </span>
            </span>{" "}
          </Link>
          <Link
            href="/services"
            className="ab-area"
            style={{
              textDecoration: "none",
              color: "#0A0D1A",
              display: "flex",
              flexDirection: "column",
              gap: "18px",
              padding: "28px",
              borderRadius: "24px",
              background: "#FFFFFF",
              border: "1px solid #E4E8F1",
              minHeight: "220px",
              boxSizing: "border-box",
            }}
          >
            {" "}
            <span style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span
                className="ab-num"
                style={{
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: "600",
                  fontSize: "44px",
                  lineHeight: "1",
                  letterSpacing: "-0.04em",
                  color: "transparent",
                  WebkitTextStroke: "1.2px #C9D5FF",
                }}
              >
                {"04"}
              </span>
              <span
                className="ab-ar"
                aria-hidden="true"
                style={{
                  width: "38px",
                  height: "38px",
                  borderRadius: "50%",
                  border: "1px solid #DDE2EC",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#1F4FE0",
                }}
              >
                {"→"}
              </span>
            </span>{" "}
            <span
              style={{
                fontFamily: "var(--font-inter-tight), sans-serif",
                fontWeight: "600",
                fontSize: "24px",
                lineHeight: "1.15",
                letterSpacing: "-0.02em",
              }}
            >
              {"Creative & Brand Identity"}
            </span>{" "}
            <span style={{ marginTop: "auto", display: "flex", flexWrap: "wrap", gap: "6px" }}>
              <span style={{ fontSize: "13px", color: "#1F4FE0", background: "#EEF2FE", borderRadius: "999px", padding: "5px 11px" }}>
                {"Graphic design"}
              </span>
              <span style={{ fontSize: "13px", color: "#1F4FE0", background: "#EEF2FE", borderRadius: "999px", padding: "5px 11px" }}>
                {"Logo design"}
              </span>
              <span style={{ fontSize: "13px", color: "#1F4FE0", background: "#EEF2FE", borderRadius: "999px", padding: "5px 11px" }}>
                {"Content"}
              </span>
            </span>{" "}
          </Link>
          <Link
            href="/services"
            className="ab-area"
            style={{
              textDecoration: "none",
              color: "#0A0D1A",
              display: "flex",
              flexDirection: "column",
              gap: "18px",
              padding: "28px",
              borderRadius: "24px",
              background: "#FFFFFF",
              border: "1px solid #E4E8F1",
              minHeight: "220px",
              boxSizing: "border-box",
            }}
          >
            {" "}
            <span style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span
                className="ab-num"
                style={{
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: "600",
                  fontSize: "44px",
                  lineHeight: "1",
                  letterSpacing: "-0.04em",
                  color: "transparent",
                  WebkitTextStroke: "1.2px #C9D5FF",
                }}
              >
                {"05"}
              </span>
              <span
                className="ab-ar"
                aria-hidden="true"
                style={{
                  width: "38px",
                  height: "38px",
                  borderRadius: "50%",
                  border: "1px solid #DDE2EC",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#1F4FE0",
                }}
              >
                {"→"}
              </span>
            </span>{" "}
            <span
              style={{
                fontFamily: "var(--font-inter-tight), sans-serif",
                fontWeight: "600",
                fontSize: "24px",
                lineHeight: "1.15",
                letterSpacing: "-0.02em",
              }}
            >
              {"AI & Intelligent Automation"}
            </span>{" "}
            <span style={{ marginTop: "auto", display: "flex", flexWrap: "wrap", gap: "6px" }}>
              <span style={{ fontSize: "13px", color: "#1F4FE0", background: "#EEF2FE", borderRadius: "999px", padding: "5px 11px" }}>
                {"Chatbots"}
              </span>
              <span style={{ fontSize: "13px", color: "#1F4FE0", background: "#EEF2FE", borderRadius: "999px", padding: "5px 11px" }}>
                {"AI on your documents"}
              </span>
              <span style={{ fontSize: "13px", color: "#1F4FE0", background: "#EEF2FE", borderRadius: "999px", padding: "5px 11px" }}>
                {"Automation"}
              </span>
            </span>{" "}
          </Link>
          <Link
            href="/services"
            className="ab-area"
            style={{
              textDecoration: "none",
              color: "#0A0D1A",
              display: "flex",
              flexDirection: "column",
              gap: "18px",
              padding: "28px",
              borderRadius: "24px",
              background: "#FFFFFF",
              border: "1px solid #E4E8F1",
              minHeight: "220px",
              boxSizing: "border-box",
            }}
          >
            {" "}
            <span style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span
                className="ab-num"
                style={{
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: "600",
                  fontSize: "44px",
                  lineHeight: "1",
                  letterSpacing: "-0.04em",
                  color: "transparent",
                  WebkitTextStroke: "1.2px #C9D5FF",
                }}
              >
                {"06"}
              </span>
              <span
                className="ab-ar"
                aria-hidden="true"
                style={{
                  width: "38px",
                  height: "38px",
                  borderRadius: "50%",
                  border: "1px solid #DDE2EC",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#1F4FE0",
                }}
              >
                {"→"}
              </span>
            </span>{" "}
            <span
              style={{
                fontFamily: "var(--font-inter-tight), sans-serif",
                fontWeight: "600",
                fontSize: "24px",
                lineHeight: "1.15",
                letterSpacing: "-0.02em",
              }}
            >
              {"Strategy & Consulting"}
            </span>{" "}
            <span style={{ marginTop: "auto", display: "flex", flexWrap: "wrap", gap: "6px" }}>
              <span style={{ fontSize: "13px", color: "#1F4FE0", background: "#EEF2FE", borderRadius: "999px", padding: "5px 11px" }}>
                {"Digital audit"}
              </span>
              <span style={{ fontSize: "13px", color: "#1F4FE0", background: "#EEF2FE", borderRadius: "999px", padding: "5px 11px" }}>
                {"Roadmaps"}
              </span>
              <span style={{ fontSize: "13px", color: "#1F4FE0", background: "#EEF2FE", borderRadius: "999px", padding: "5px 11px" }}>
                {"Advice"}
              </span>
            </span>{" "}
          </Link>
        </div>{" "}
      </section>{" "}
      <section
        ref={hwRef}
        className="hw ab-sec"
        style={{
          maxWidth: "1240px",
          margin: "0 auto",
          paddingLeft: "24px",
          paddingRight: "24px",
          boxSizing: "border-box",
          paddingTop: "clamp(68px, 11.72vw, 150px)",
          display: "flex",
          flexDirection: "column",
          gap: "28px",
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
              {"04 · THE JOURNEY SO FAR"}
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
              {"From a first website to a bigger vision."}
            </h2>
          </div>{" "}
          <p style={{ margin: "0", maxWidth: "360px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
            {"Four chapters so far. The next one is being written now."}
          </p>{" "}
        </div>{" "}
        <div className="hw-track" aria-hidden="true">
          {" "}
          <svg
            viewBox="0 0 1180 220"
            preserveAspectRatio="none"
            style={{ position: "absolute", inset: "0", width: "100%", height: "100%", overflow: "visible" }}
          >
            {" "}
            <defs>
              <linearGradient id="hwg" x1="0" x2="1">
                <stop offset="0" stopColor="#1F4FE0" />
                <stop offset="1" stopColor="#22D3EE" />
              </linearGradient>
            </defs>{" "}
            <path
              d="M 147.5 110 C 241.9 38, 348.1 38, 442.5 110 C 536.9 182, 643.1 182, 737.5 110 C 831.9 38, 938.1 38, 1032.5 110"
              fill="none"
              stroke="#C9D5FF"
              strokeWidth="3"
              strokeDasharray="2 10"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />{" "}
            <path
              className="hw-fill"
              d="M 147.5 110 C 241.9 38, 348.1 38, 442.5 110 C 536.9 182, 643.1 182, 737.5 110 C 831.9 38, 938.1 38, 1032.5 110"
              fill="none"
              stroke="url(#hwg)"
              strokeWidth="3"
              strokeLinecap="round"
              pathLength="100"
              strokeDasharray="100"
              strokeDashoffset="100"
              vectorEffect="non-scaling-stroke"
            />{" "}
          </svg>{" "}
          <span className="hw-node on done" style={{ left: "12.500%" }}>
            <b>{"01"}</b>
          </span>
          <span className="hw-node" style={{ left: "37.500%" }}>
            <b>{"02"}</b>
          </span>
          <span className="hw-node" style={{ left: "62.500%" }}>
            <b>{"03"}</b>
          </span>
          <span className="hw-node" style={{ left: "87.500%" }}>
            <b>{"04"}</b>
          </span>{" "}
        </div>{" "}
        <div className="hw-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "12px" }}>
          <div className="hw-card on" role="button" tabIndex={0} aria-current="step">
            {" "}
            <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "11px", letterSpacing: "0.12em", color: "#1F4FE0" }}>
              {"2021"}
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
              {"The beginning"}
            </span>{" "}
            <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>
              {"Diziket is founded to build an independent digital business, starting with freelance work and websites."}
            </span>{" "}
          </div>
          <div className="hw-card" role="button" tabIndex={0} aria-current="false">
            {" "}
            <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "11px", letterSpacing: "0.12em", color: "#1F4FE0" }}>
              {"EARLY YEARS"}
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
              {"Finding our footing"}
            </span>{" "}
            <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>
              {"Learning the industry, finding the right talent and building a reliable way to deliver quality work."}
            </span>{" "}
          </div>
          <div className="hw-card" role="button" tabIndex={0} aria-current="false">
            {" "}
            <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "11px", letterSpacing: "0.12em", color: "#1F4FE0" }}>
              {"GROWING"}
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
              {"Expanding what we do"}
            </span>{" "}
            <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>
              {"Moving beyond websites into digital marketing, creative services, branding and wider business solutions."}
            </span>{" "}
          </div>
          <div className="hw-card" role="button" tabIndex={0} aria-current="false">
            {" "}
            <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "11px", letterSpacing: "0.12em", color: "#1F4FE0" }}>
              {"AHEAD"}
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
              {"Building for the future"}
            </span>{" "}
            <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>
              {"Growing towards digital growth, new technology, AI and international work."}
            </span>{" "}
          </div>
        </div>{" "}
      </section>{" "}
      <section
        className="ab-sec ab-vis"
        style={{
          maxWidth: "1240px",
          margin: "0 auto",
          paddingLeft: "24px",
          paddingRight: "24px",
          boxSizing: "border-box",
          paddingTop: "clamp(68px, 11.72vw, 150px)",
          paddingBottom: "clamp(54px, 9.38vw, 120px)",
        }}
      >
        {" "}
        <div
          className="reveal dk ab-box"
          style={{
            position: "relative",
            overflow: "hidden",
            borderRadius: "32px",
            background: "linear-gradient(140deg, #0A0F24 0%, #111A45 55%, #1F4FE0 130%)",
            padding: "clamp(32px, 6vw, 80px)",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "48px",
          }}
        >
          {" "}
          <div
            style={{
              position: "relative",
              flex: "1 1 520px",
              minWidth: "0",
              display: "flex",
              flexDirection: "column",
              gap: "22px",
              zIndex: "1",
            }}
          >
            {" "}
            <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "13px", letterSpacing: "0.14em", color: "#8FA9FF" }}>
              {"05 · BEYOND WHAT WE DO TODAY"}
            </span>{" "}
            <h2
              style={{
                margin: "0",
                fontFamily: "var(--font-inter-tight), sans-serif",
                fontWeight: "600",
                fontSize: "clamp(36px, 5vw, 64px)",
                lineHeight: "1",
                letterSpacing: "-0.035em",
                color: "#FFFFFF",
              }}
            >
              {"Not just keeping up with the future. Building towards it."}
            </h2>{" "}
            <p style={{ margin: "0", maxWidth: "560px", fontSize: "18px", lineHeight: "1.65", color: "#C9D0EC" }}>
              {
                "Our ambition is to grow Diziket into an internationally recognised digital growth and technology agency, bringing together digital experiences, intelligent technology, creative thinking and performance-led strategy."
              }
            </p>{" "}
            <p style={{ margin: "0", maxWidth: "560px", fontSize: "18px", lineHeight: "1.65", color: "#C9D0EC" }}>
              {
                "We want to help businesses do more than adapt to digital change: we want to help them use it to open entirely new possibilities."
              }
            </p>{" "}
            <p
              style={{
                margin: "14px 0 0",
                fontFamily: "var(--font-inter-tight), sans-serif",
                fontWeight: "600",
                fontSize: "clamp(26px, 3vw, 36px)",
                lineHeight: "1.2",
                letterSpacing: "-0.025em",
                color: "#FFFFFF",
              }}
            >
              {"Our journey started with building websites. "}
              <span style={{ color: "#22D3EE" }}>{"Our vision is to build much more."}</span>
            </p>{" "}
          </div>{" "}
          <div
            aria-hidden="true"
            className="ab-orbit"
            style={{
              position: "relative",
              flex: "1 1 320px",
              minWidth: "0",
              height: "380px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {" "}
            <span className="ab-ring" style={{ width: "340px", height: "340px", "--d": "38s" } as CSSProperties}>
              <i style={{ background: "#22D3EE" }} />
            </span>{" "}
            <span
              className="ab-ring"
              style={{ width: "240px", height: "240px", "--d": "26s", animationDirection: "reverse" } as CSSProperties}
            >
              <i style={{ background: "#8FA9FF" }} />
            </span>{" "}
            <span className="ab-ring" style={{ width: "140px", height: "140px", "--d": "16s" } as CSSProperties}>
              <i style={{ background: "#FFFFFF" }} />
            </span>{" "}
            <span
              style={{
                position: "absolute",
                width: "74px",
                height: "74px",
                borderRadius: "22px",
                background: "#1F4FE0",
                boxShadow: "0 0 60px rgba(34,211,238,0.5)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg viewBox="0 0 64 64" width="44" height="44" fill="none">
                <path d="M18 14 V50 M18 14 H30 A18 18 0 0 1 42.7 44.7 M18 50 H28" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
                <circle cx="42.7" cy="44.7" r="5" fill="#22D3EE" />
              </svg>
            </span>{" "}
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
        <ServiceContact service="About" path="/about" general />{" "}
      </section>{" "}
    </div>
  );
}
