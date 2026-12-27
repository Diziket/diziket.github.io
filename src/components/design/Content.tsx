"use client";
// Generated from the design export (Content). Edit the copy here; layout and styles come from the design.
/* eslint-disable @typescript-eslint/no-explicit-any, @next/next/no-img-element */
import { type CSSProperties } from "react";
import Link from "next/link";
import { useDC } from "./dc";
import { Component } from "./Content.logic";
import "./Content.css";

export function ContentPage() {
  const { prRef, hwRef, ...v }: any = useDC(Component);
  return (
    <div
      className="dz dz-content"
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
          paddingBottom: "40px",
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
            {"CONTENT WRITING · NEW DELHI"}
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
            {"Words that "}
            <span style={{ color: "#1F4FE0" }}>{"rank,"}</span>
            {" read well and sell."}
          </h1>{" "}
          <p className="up d2" style={{ margin: "0", maxWidth: "520px", fontSize: "19px", lineHeight: "1.6", color: "#5A6178" }}>
            {
              "Website pages, blogs, product descriptions, social posts and emails, researched for search and written in English, Hindi or Hinglish."
            }
          </p>{" "}
          <div className="up d3" style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
            <Link
              href="/contact"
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
            </Link>
            <a
              href="#included"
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
              {"What we write"}
            </a>
          </div>{" "}
          <div className="up d3" style={{ display: "flex", alignItems: "center", gap: "14px", flexWrap: "wrap" }}>
            <span style={{ display: "flex" }}>
              <span
                style={{
                  width: "34px",
                  height: "34px",
                  borderRadius: "50%",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginLeft: "0px",
                  boxShadow: "0 2px 6px rgba(10,13,26,0.06)",
                }}
              >
                <img
                  src="/design/5a37fd5046c7.svg"
                  alt=""
                  width="18"
                  height="18"
                  style={{ width: "18px", height: "18px", display: "block", flex: "none" }}
                />
              </span>
              <span
                style={{
                  width: "34px",
                  height: "34px",
                  borderRadius: "50%",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginLeft: "-8px",
                  boxShadow: "0 2px 6px rgba(10,13,26,0.06)",
                }}
              >
                <img
                  src="/design/8ac28aabdb8f.svg"
                  alt=""
                  width="18"
                  height="18"
                  style={{ width: "18px", height: "18px", display: "block", flex: "none" }}
                />
              </span>
              <span
                style={{
                  width: "34px",
                  height: "34px",
                  borderRadius: "50%",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginLeft: "-8px",
                  boxShadow: "0 2px 6px rgba(10,13,26,0.06)",
                }}
              >
                <img
                  src="/design/ce6fab7d3f9a.svg"
                  alt=""
                  width="18"
                  height="18"
                  style={{ width: "18px", height: "18px", display: "block", flex: "none" }}
                />
              </span>
              <span
                style={{
                  width: "34px",
                  height: "34px",
                  borderRadius: "50%",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginLeft: "-8px",
                  boxShadow: "0 2px 6px rgba(10,13,26,0.06)",
                }}
              >
                <img
                  src="/design/c8d6453c0280.svg"
                  alt=""
                  width="18"
                  height="18"
                  style={{ width: "18px", height: "18px", display: "block", flex: "none" }}
                />
              </span>
              <span
                style={{
                  width: "34px",
                  height: "34px",
                  borderRadius: "50%",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginLeft: "-8px",
                  boxShadow: "0 2px 6px rgba(10,13,26,0.06)",
                }}
              >
                <img
                  src="/design/0052e009aafc.svg"
                  alt=""
                  width="18"
                  height="18"
                  style={{ width: "18px", height: "18px", display: "block", flex: "none" }}
                />
              </span>
              <span
                style={{
                  width: "34px",
                  height: "34px",
                  borderRadius: "50%",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginLeft: "-8px",
                  boxShadow: "0 2px 6px rgba(10,13,26,0.06)",
                }}
              >
                <img
                  src="/design/dd5042457f3e.svg"
                  alt=""
                  width="18"
                  height="18"
                  style={{ width: "18px", height: "18px", display: "block", flex: "none" }}
                />
              </span>
            </span>
            <span style={{ fontSize: "14px", color: "#5A6178" }}>{"Researched, written and checked properly"}</span>
          </div>{" "}
        </div>{" "}
        <div className="up d2" style={{ flex: "1 1 500px", minWidth: "0", position: "relative" }}>
          {" "}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: "-40px",
              background: "radial-gradient(closest-side, rgba(31,79,224,0.16), transparent)",
              pointerEvents: "none",
            }}
          />{" "}
          <div
            style={{
              position: "relative",
              background: "#FFFFFF",
              border: "1px solid #E4E8F1",
              borderRadius: "26px",
              boxShadow: "0 40px 90px rgba(10,13,26,0.12)",
              overflow: "hidden",
            }}
          >
            {" "}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "12px 16px",
                borderBottom: "1px solid #E4E8F1",
                background: "#F8F9FC",
              }}
            >
              {" "}
              <span style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <img
                  src="/design/5a37fd5046c7.svg"
                  alt=""
                  width="18"
                  height="18"
                  style={{ width: "18px", height: "18px", display: "block", flex: "none" }}
                />
                <span style={{ position: "relative", width: "170px", height: "18px", fontSize: "13px", fontWeight: "600" }}>
                  <span style={{ position: "absolute", inset: "0", opacity: v.eng.o0, transition: "opacity .45s" }}>{"Website page"}</span>
                  <span style={{ position: "absolute", inset: "0", opacity: v.eng.o1, transition: "opacity .45s" }}>{"Blog"}</span>
                  <span style={{ position: "absolute", inset: "0", opacity: v.eng.o2, transition: "opacity .45s" }}>{"Product page"}</span>
                  <span style={{ position: "absolute", inset: "0", opacity: v.eng.o3, transition: "opacity .45s" }}>{"Social post"}</span>
                  <span style={{ position: "absolute", inset: "0", opacity: v.eng.o4, transition: "opacity .45s" }}>{"Email"}</span>
                  <span style={{ position: "absolute", inset: "0", opacity: v.eng.o5, transition: "opacity .45s" }}>{"Press release"}</span>
                  <span style={{ position: "absolute", inset: "0", opacity: v.eng.o6, transition: "opacity .45s" }}>{"Ad copy"}</span>
                  <span style={{ position: "absolute", inset: "0", opacity: v.eng.o7, transition: "opacity .45s" }}>{"Hindi"}</span>
                </span>
              </span>
              <span
                style={{
                  fontSize: "12px",
                  fontWeight: "600",
                  color: "#1F4FE0",
                  background: "#EEF2FE",
                  borderRadius: "999px",
                  padding: "4px 10px",
                  whiteSpace: "nowrap",
                }}
              >
                {"Example"}
              </span>{" "}
            </div>{" "}
            <div style={{ display: "flex", flexWrap: "wrap" }}>
              {" "}
              <div style={{ flex: "1 1 300px", padding: "22px", display: "flex", flexDirection: "column", gap: "14px", minWidth: "0" }}>
                {" "}
                <span style={{ position: "relative", height: "62px", display: "block" }}>
                  <span
                    style={{
                      position: "absolute",
                      inset: "0",
                      display: "flex",
                      alignItems: "flex-start",
                      opacity: v.eng.o0,
                      transform: `translateY(${v.eng.t0}px)`,
                      transition: "opacity .45s, transform .45s",
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "26px",
                      lineHeight: "1.15",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {"Teeth whitening in Rohini, done in one visit"}
                  </span>
                  <span
                    style={{
                      position: "absolute",
                      inset: "0",
                      display: "flex",
                      alignItems: "flex-start",
                      opacity: v.eng.o1,
                      transform: `translateY(${v.eng.t1}px)`,
                      transition: "opacity .45s, transform .45s",
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "26px",
                      lineHeight: "1.15",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {"How much does teeth whitening cost in Delhi?"}
                  </span>
                  <span
                    style={{
                      position: "absolute",
                      inset: "0",
                      display: "flex",
                      alignItems: "flex-start",
                      opacity: v.eng.o2,
                      transform: `translateY(${v.eng.t2}px)`,
                      transition: "opacity .45s, transform .45s",
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "26px",
                      lineHeight: "1.15",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {"Coorg Washed, medium roast, 250 g"}
                  </span>
                  <span
                    style={{
                      position: "absolute",
                      inset: "0",
                      display: "flex",
                      alignItems: "flex-start",
                      opacity: v.eng.o3,
                      transform: `translateY(${v.eng.t3}px)`,
                      transition: "opacity .45s, transform .45s",
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "26px",
                      lineHeight: "1.15",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {"New roast drops Friday. Pre-order on WhatsApp."}
                  </span>
                  <span
                    style={{
                      position: "absolute",
                      inset: "0",
                      display: "flex",
                      alignItems: "flex-start",
                      opacity: v.eng.o4,
                      transform: `translateY(${v.eng.t4}px)`,
                      transition: "opacity .45s, transform .45s",
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "26px",
                      lineHeight: "1.15",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {"Your appointment is tomorrow at 11 AM"}
                  </span>
                  <span
                    style={{
                      position: "absolute",
                      inset: "0",
                      display: "flex",
                      alignItems: "flex-start",
                      opacity: v.eng.o5,
                      transform: `translateY(${v.eng.t5}px)`,
                      transition: "opacity .45s, transform .45s",
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "26px",
                      lineHeight: "1.15",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {"[Your Business] opens a second clinic in Pitampura"}
                  </span>
                  <span
                    style={{
                      position: "absolute",
                      inset: "0",
                      display: "flex",
                      alignItems: "flex-start",
                      opacity: v.eng.o6,
                      transform: `translateY(${v.eng.t6}px)`,
                      transition: "opacity .45s, transform .45s",
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "26px",
                      lineHeight: "1.15",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {"Same-day whitening in Rohini. Book now."}
                  </span>
                  <span
                    style={{
                      position: "absolute",
                      inset: "0",
                      display: "flex",
                      alignItems: "flex-start",
                      opacity: v.eng.o7,
                      transform: `translateY(${v.eng.t7}px)`,
                      transition: "opacity .45s, transform .45s",
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "26px",
                      lineHeight: "1.15",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {"रोहिणी में दाँत सफ़ेद कराएँ, एक ही विज़िट में"}
                  </span>
                </span>{" "}
                <span style={{ display: "flex", flexDirection: "column", gap: "9px" }}>
                  <span
                    className="ty-l"
                    style={
                      {
                        "--i": "0",
                        display: "block",
                        height: "8px",
                        width: "96%",
                        borderRadius: "4px",
                        background: "#E4E8F1",
                      } as CSSProperties
                    }
                  />
                  <span
                    className="ty-l"
                    style={
                      {
                        "--i": "1",
                        display: "block",
                        height: "8px",
                        width: "88%",
                        borderRadius: "4px",
                        background: "#E4E8F1",
                      } as CSSProperties
                    }
                  />
                  <span
                    className="ty-l"
                    style={
                      {
                        "--i": "2",
                        display: "block",
                        height: "8px",
                        width: "72%",
                        borderRadius: "4px",
                        background: "#C9D5FF",
                      } as CSSProperties
                    }
                  />
                  <span
                    className="ty-l"
                    style={
                      {
                        "--i": "3",
                        display: "block",
                        height: "8px",
                        width: "94%",
                        borderRadius: "4px",
                        background: "#E4E8F1",
                      } as CSSProperties
                    }
                  />
                  <span
                    className="ty-l"
                    style={
                      {
                        "--i": "4",
                        display: "block",
                        height: "8px",
                        width: "60%",
                        borderRadius: "4px",
                        background: "#E4E8F1",
                      } as CSSProperties
                    }
                  />
                </span>{" "}
                <span style={{ display: "flex", alignItems: "center", gap: "6px", marginTop: "4px" }}>
                  <span style={{ fontSize: "12px", color: "#5A6178" }}>{"Writing"}</span>
                  <span
                    className="caret"
                    aria-hidden="true"
                    style={{ display: "inline-block", width: "2px", height: "14px", background: "#1F4FE0" }}
                  />
                </span>{" "}
              </div>{" "}
              <div
                style={{ flex: "0 1 220px", padding: "18px", borderLeft: "1px solid #E4E8F1", background: "#FBFCFE", minWidth: "200px" }}
              >
                {" "}
                <span style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span
                    style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "11px", letterSpacing: "0.1em", color: "#5A6178" }}
                  >
                    {"CHECKS"}
                  </span>
                  <span style={{ display: "flex", gap: "6px" }}>
                    <img
                      src="/design/8ac28aabdb8f.svg"
                      alt=""
                      width="16"
                      height="16"
                      style={{ width: "16px", height: "16px", display: "block", flex: "none" }}
                    />
                    <img
                      src="/design/ce6fab7d3f9a.svg"
                      alt=""
                      width="16"
                      height="16"
                      style={{ width: "16px", height: "16px", display: "block", flex: "none" }}
                    />
                  </span>
                </span>{" "}
                <ul style={{ listStyle: "none", margin: "10px 0 0", padding: "0" }}>
                  <li
                    className="ck"
                    style={
                      {
                        "--i": "0",
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        padding: "10px 0",
                        borderTop: "1px solid #EEF1F6",
                      } as CSSProperties
                    }
                  >
                    <span
                      className="ck-dot"
                      style={{
                        width: "20px",
                        height: "20px",
                        borderRadius: "50%",
                        background: "#E8F7F2",
                        color: "#0F8F74",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "12px",
                        fontWeight: "700",
                        flex: "none",
                      }}
                    >
                      {"✓"}
                    </span>
                    <span style={{ flex: "1", fontSize: "13px" }}>{"Keyword in the title"}</span>
                    <span style={{ fontSize: "12px", fontWeight: "600", color: "#0F8F74" }}>{"Done"}</span>
                  </li>
                  <li
                    className="ck"
                    style={
                      {
                        "--i": "1",
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        padding: "10px 0",
                        borderTop: "1px solid #EEF1F6",
                      } as CSSProperties
                    }
                  >
                    <span
                      className="ck-dot"
                      style={{
                        width: "20px",
                        height: "20px",
                        borderRadius: "50%",
                        background: "#E8F7F2",
                        color: "#0F8F74",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "12px",
                        fontWeight: "700",
                        flex: "none",
                      }}
                    >
                      {"✓"}
                    </span>
                    <span style={{ flex: "1", fontSize: "13px" }}>{"Reads easily"}</span>
                    <span style={{ fontSize: "12px", fontWeight: "600", color: "#0F8F74" }}>{"Grade 7"}</span>
                  </li>
                  <li
                    className="ck"
                    style={
                      {
                        "--i": "2",
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        padding: "10px 0",
                        borderTop: "1px solid #EEF1F6",
                      } as CSSProperties
                    }
                  >
                    <span
                      className="ck-dot"
                      style={{
                        width: "20px",
                        height: "20px",
                        borderRadius: "50%",
                        background: "#E8F7F2",
                        color: "#0F8F74",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "12px",
                        fontWeight: "700",
                        flex: "none",
                      }}
                    >
                      {"✓"}
                    </span>
                    <span style={{ flex: "1", fontSize: "13px" }}>{"Original"}</span>
                    <span style={{ fontSize: "12px", fontWeight: "600", color: "#0F8F74" }}>{"0% match"}</span>
                  </li>
                  <li
                    className="ck"
                    style={
                      {
                        "--i": "3",
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        padding: "10px 0",
                        borderTop: "1px solid #EEF1F6",
                      } as CSSProperties
                    }
                  >
                    <span
                      className="ck-dot"
                      style={{
                        width: "20px",
                        height: "20px",
                        borderRadius: "50%",
                        background: "#E8F7F2",
                        color: "#0F8F74",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "12px",
                        fontWeight: "700",
                        flex: "none",
                      }}
                    >
                      {"✓"}
                    </span>
                    <span style={{ flex: "1", fontSize: "13px" }}>{"Hindi version"}</span>
                    <span style={{ fontSize: "12px", fontWeight: "600", color: "#0F8F74" }}>{"Ready"}</span>
                  </li>
                </ul>{" "}
              </div>{" "}
            </div>{" "}
            <div
              role="group"
              aria-label="Choose a content type"
              style={{ display: "flex", gap: "6px", flexWrap: "wrap", padding: "14px 16px", borderTop: "1px solid #E4E8F1" }}
            >
              <button
                type="button"
                className="eng-t"
                onClick={v.eng.p0}
                aria-pressed={v.eng.on0}
                style={{
                  flex: "none",
                  borderRadius: "999px",
                  border: `1px solid ${v.eng.l0}`,
                  background: v.eng.b0,
                  color: "#0A0D1A",
                  fontSize: "13px",
                  fontWeight: "600",
                  padding: "7px 12px",
                  cursor: "pointer",
                  transform: `translateY(${v.eng.y0}px)`,
                  transition: "background .3s, border-color .3s, transform .3s",
                  fontFamily: "var(--font-inter), sans-serif",
                }}
              >
                {"Website page"}
              </button>
              <button
                type="button"
                className="eng-t"
                onClick={v.eng.p1}
                aria-pressed={v.eng.on1}
                style={{
                  flex: "none",
                  borderRadius: "999px",
                  border: `1px solid ${v.eng.l1}`,
                  background: v.eng.b1,
                  color: "#0A0D1A",
                  fontSize: "13px",
                  fontWeight: "600",
                  padding: "7px 12px",
                  cursor: "pointer",
                  transform: `translateY(${v.eng.y1}px)`,
                  transition: "background .3s, border-color .3s, transform .3s",
                  fontFamily: "var(--font-inter), sans-serif",
                }}
              >
                {"Blog"}
              </button>
              <button
                type="button"
                className="eng-t"
                onClick={v.eng.p2}
                aria-pressed={v.eng.on2}
                style={{
                  flex: "none",
                  borderRadius: "999px",
                  border: `1px solid ${v.eng.l2}`,
                  background: v.eng.b2,
                  color: "#0A0D1A",
                  fontSize: "13px",
                  fontWeight: "600",
                  padding: "7px 12px",
                  cursor: "pointer",
                  transform: `translateY(${v.eng.y2}px)`,
                  transition: "background .3s, border-color .3s, transform .3s",
                  fontFamily: "var(--font-inter), sans-serif",
                }}
              >
                {"Product page"}
              </button>
              <button
                type="button"
                className="eng-t"
                onClick={v.eng.p3}
                aria-pressed={v.eng.on3}
                style={{
                  flex: "none",
                  borderRadius: "999px",
                  border: `1px solid ${v.eng.l3}`,
                  background: v.eng.b3,
                  color: "#0A0D1A",
                  fontSize: "13px",
                  fontWeight: "600",
                  padding: "7px 12px",
                  cursor: "pointer",
                  transform: `translateY(${v.eng.y3}px)`,
                  transition: "background .3s, border-color .3s, transform .3s",
                  fontFamily: "var(--font-inter), sans-serif",
                }}
              >
                {"Social post"}
              </button>
              <button
                type="button"
                className="eng-t"
                onClick={v.eng.p4}
                aria-pressed={v.eng.on4}
                style={{
                  flex: "none",
                  borderRadius: "999px",
                  border: `1px solid ${v.eng.l4}`,
                  background: v.eng.b4,
                  color: "#0A0D1A",
                  fontSize: "13px",
                  fontWeight: "600",
                  padding: "7px 12px",
                  cursor: "pointer",
                  transform: `translateY(${v.eng.y4}px)`,
                  transition: "background .3s, border-color .3s, transform .3s",
                  fontFamily: "var(--font-inter), sans-serif",
                }}
              >
                {"Email"}
              </button>
              <button
                type="button"
                className="eng-t"
                onClick={v.eng.p5}
                aria-pressed={v.eng.on5}
                style={{
                  flex: "none",
                  borderRadius: "999px",
                  border: `1px solid ${v.eng.l5}`,
                  background: v.eng.b5,
                  color: "#0A0D1A",
                  fontSize: "13px",
                  fontWeight: "600",
                  padding: "7px 12px",
                  cursor: "pointer",
                  transform: `translateY(${v.eng.y5}px)`,
                  transition: "background .3s, border-color .3s, transform .3s",
                  fontFamily: "var(--font-inter), sans-serif",
                }}
              >
                {"Press release"}
              </button>
              <button
                type="button"
                className="eng-t"
                onClick={v.eng.p6}
                aria-pressed={v.eng.on6}
                style={{
                  flex: "none",
                  borderRadius: "999px",
                  border: `1px solid ${v.eng.l6}`,
                  background: v.eng.b6,
                  color: "#0A0D1A",
                  fontSize: "13px",
                  fontWeight: "600",
                  padding: "7px 12px",
                  cursor: "pointer",
                  transform: `translateY(${v.eng.y6}px)`,
                  transition: "background .3s, border-color .3s, transform .3s",
                  fontFamily: "var(--font-inter), sans-serif",
                }}
              >
                {"Ad copy"}
              </button>
              <button
                type="button"
                className="eng-t"
                onClick={v.eng.p7}
                aria-pressed={v.eng.on7}
                style={{
                  flex: "none",
                  borderRadius: "999px",
                  border: `1px solid ${v.eng.l7}`,
                  background: v.eng.b7,
                  color: "#0A0D1A",
                  fontSize: "13px",
                  fontWeight: "600",
                  padding: "7px 12px",
                  cursor: "pointer",
                  transform: `translateY(${v.eng.y7}px)`,
                  transition: "background .3s, border-color .3s, transform .3s",
                  fontFamily: "var(--font-inter), sans-serif",
                }}
              >
                {"Hindi"}
              </button>
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <section aria-label="Tools we write and check with" style={{ paddingTop: "56px" }}>
        {" "}
        <p style={{ margin: "0 0 18px", textAlign: "center", fontSize: "14px", color: "#5A6178" }}>
          {"Tools we write and check with"}
        </p>{" "}
        <div
          style={{
            overflow: "hidden",
            WebkitMaskImage: "linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)",
            maskImage: "linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)",
          }}
        >
          {" "}
          <div className="seo-mq" style={{ display: "flex", width: "max-content" }}>
            <div style={{ display: "flex", gap: "14px", paddingRight: "14px", flex: "none" }}>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px 22px",
                  borderRadius: "999px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  whiteSpace: "nowrap",
                }}
              >
                <img
                  src="/design/5a37fd5046c7.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Google Docs"}
                </span>
              </span>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px 22px",
                  borderRadius: "999px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  whiteSpace: "nowrap",
                }}
              >
                <img
                  src="/design/8ac28aabdb8f.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Grammarly"}
                </span>
              </span>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px 22px",
                  borderRadius: "999px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  whiteSpace: "nowrap",
                }}
              >
                <img
                  src="/design/ce6fab7d3f9a.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Semrush"}
                </span>
              </span>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px 22px",
                  borderRadius: "999px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  whiteSpace: "nowrap",
                }}
              >
                <img
                  src="/design/c8d6453c0280.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Search Console"}
                </span>
              </span>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px 22px",
                  borderRadius: "999px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  whiteSpace: "nowrap",
                }}
              >
                <img
                  src="/design/230b3c102cae.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Google Analytics"}
                </span>
              </span>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px 22px",
                  borderRadius: "999px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  whiteSpace: "nowrap",
                }}
              >
                <img
                  src="/design/0052e009aafc.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"WordPress"}
                </span>
              </span>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px 22px",
                  borderRadius: "999px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  whiteSpace: "nowrap",
                }}
              >
                <img
                  src="/design/57bf9094d70d.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Notion"}
                </span>
              </span>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px 22px",
                  borderRadius: "999px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  whiteSpace: "nowrap",
                }}
              >
                <img
                  src="/design/2f9bfb29fc69.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Medium"}
                </span>
              </span>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px 22px",
                  borderRadius: "999px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  whiteSpace: "nowrap",
                }}
              >
                <img
                  src="/design/82d5d207141d.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Quora"}
                </span>
              </span>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px 22px",
                  borderRadius: "999px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  whiteSpace: "nowrap",
                }}
              >
                <img
                  src="/design/cab61fe0d02a.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"HubSpot"}
                </span>
              </span>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px 22px",
                  borderRadius: "999px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  whiteSpace: "nowrap",
                }}
              >
                <img
                  src="/design/dd5042457f3e.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Google Search"}
                </span>
              </span>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px 22px",
                  borderRadius: "999px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  whiteSpace: "nowrap",
                }}
              >
                <img
                  src="/design/98eaa5abee5b.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"ChatGPT"}
                </span>
              </span>
              <span
                aria-hidden="true"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px 22px",
                  borderRadius: "999px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  whiteSpace: "nowrap",
                }}
              >
                <img
                  src="/design/5a37fd5046c7.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Google Docs"}
                </span>
              </span>
              <span
                aria-hidden="true"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px 22px",
                  borderRadius: "999px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  whiteSpace: "nowrap",
                }}
              >
                <img
                  src="/design/8ac28aabdb8f.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Grammarly"}
                </span>
              </span>
              <span
                aria-hidden="true"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px 22px",
                  borderRadius: "999px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  whiteSpace: "nowrap",
                }}
              >
                <img
                  src="/design/ce6fab7d3f9a.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Semrush"}
                </span>
              </span>
              <span
                aria-hidden="true"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px 22px",
                  borderRadius: "999px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  whiteSpace: "nowrap",
                }}
              >
                <img
                  src="/design/c8d6453c0280.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Search Console"}
                </span>
              </span>
              <span
                aria-hidden="true"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px 22px",
                  borderRadius: "999px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  whiteSpace: "nowrap",
                }}
              >
                <img
                  src="/design/230b3c102cae.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Google Analytics"}
                </span>
              </span>
              <span
                aria-hidden="true"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px 22px",
                  borderRadius: "999px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  whiteSpace: "nowrap",
                }}
              >
                <img
                  src="/design/0052e009aafc.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"WordPress"}
                </span>
              </span>
              <span
                aria-hidden="true"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px 22px",
                  borderRadius: "999px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  whiteSpace: "nowrap",
                }}
              >
                <img
                  src="/design/57bf9094d70d.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Notion"}
                </span>
              </span>
              <span
                aria-hidden="true"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px 22px",
                  borderRadius: "999px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  whiteSpace: "nowrap",
                }}
              >
                <img
                  src="/design/2f9bfb29fc69.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Medium"}
                </span>
              </span>
              <span
                aria-hidden="true"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px 22px",
                  borderRadius: "999px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  whiteSpace: "nowrap",
                }}
              >
                <img
                  src="/design/82d5d207141d.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Quora"}
                </span>
              </span>
              <span
                aria-hidden="true"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px 22px",
                  borderRadius: "999px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  whiteSpace: "nowrap",
                }}
              >
                <img
                  src="/design/cab61fe0d02a.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"HubSpot"}
                </span>
              </span>
              <span
                aria-hidden="true"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px 22px",
                  borderRadius: "999px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  whiteSpace: "nowrap",
                }}
              >
                <img
                  src="/design/dd5042457f3e.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Google Search"}
                </span>
              </span>
              <span
                aria-hidden="true"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px 22px",
                  borderRadius: "999px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  whiteSpace: "nowrap",
                }}
              >
                <img
                  src="/design/98eaa5abee5b.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"ChatGPT"}
                </span>
              </span>
            </div>
            <div aria-hidden="true" style={{ display: "flex", gap: "14px", paddingRight: "14px", flex: "none" }}>
              <span
                aria-hidden="true"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px 22px",
                  borderRadius: "999px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  whiteSpace: "nowrap",
                }}
              >
                <img
                  src="/design/5a37fd5046c7.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Google Docs"}
                </span>
              </span>
              <span
                aria-hidden="true"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px 22px",
                  borderRadius: "999px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  whiteSpace: "nowrap",
                }}
              >
                <img
                  src="/design/8ac28aabdb8f.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Grammarly"}
                </span>
              </span>
              <span
                aria-hidden="true"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px 22px",
                  borderRadius: "999px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  whiteSpace: "nowrap",
                }}
              >
                <img
                  src="/design/ce6fab7d3f9a.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Semrush"}
                </span>
              </span>
              <span
                aria-hidden="true"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px 22px",
                  borderRadius: "999px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  whiteSpace: "nowrap",
                }}
              >
                <img
                  src="/design/c8d6453c0280.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Search Console"}
                </span>
              </span>
              <span
                aria-hidden="true"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px 22px",
                  borderRadius: "999px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  whiteSpace: "nowrap",
                }}
              >
                <img
                  src="/design/230b3c102cae.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Google Analytics"}
                </span>
              </span>
              <span
                aria-hidden="true"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px 22px",
                  borderRadius: "999px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  whiteSpace: "nowrap",
                }}
              >
                <img
                  src="/design/0052e009aafc.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"WordPress"}
                </span>
              </span>
              <span
                aria-hidden="true"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px 22px",
                  borderRadius: "999px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  whiteSpace: "nowrap",
                }}
              >
                <img
                  src="/design/57bf9094d70d.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Notion"}
                </span>
              </span>
              <span
                aria-hidden="true"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px 22px",
                  borderRadius: "999px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  whiteSpace: "nowrap",
                }}
              >
                <img
                  src="/design/2f9bfb29fc69.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Medium"}
                </span>
              </span>
              <span
                aria-hidden="true"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px 22px",
                  borderRadius: "999px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  whiteSpace: "nowrap",
                }}
              >
                <img
                  src="/design/82d5d207141d.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Quora"}
                </span>
              </span>
              <span
                aria-hidden="true"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px 22px",
                  borderRadius: "999px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  whiteSpace: "nowrap",
                }}
              >
                <img
                  src="/design/cab61fe0d02a.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"HubSpot"}
                </span>
              </span>
              <span
                aria-hidden="true"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px 22px",
                  borderRadius: "999px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  whiteSpace: "nowrap",
                }}
              >
                <img
                  src="/design/dd5042457f3e.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Google Search"}
                </span>
              </span>
              <span
                aria-hidden="true"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px 22px",
                  borderRadius: "999px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  whiteSpace: "nowrap",
                }}
              >
                <img
                  src="/design/98eaa5abee5b.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"ChatGPT"}
                </span>
              </span>
              <span
                aria-hidden="true"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px 22px",
                  borderRadius: "999px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  whiteSpace: "nowrap",
                }}
              >
                <img
                  src="/design/5a37fd5046c7.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Google Docs"}
                </span>
              </span>
              <span
                aria-hidden="true"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px 22px",
                  borderRadius: "999px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  whiteSpace: "nowrap",
                }}
              >
                <img
                  src="/design/8ac28aabdb8f.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Grammarly"}
                </span>
              </span>
              <span
                aria-hidden="true"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px 22px",
                  borderRadius: "999px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  whiteSpace: "nowrap",
                }}
              >
                <img
                  src="/design/ce6fab7d3f9a.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Semrush"}
                </span>
              </span>
              <span
                aria-hidden="true"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px 22px",
                  borderRadius: "999px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  whiteSpace: "nowrap",
                }}
              >
                <img
                  src="/design/c8d6453c0280.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Search Console"}
                </span>
              </span>
              <span
                aria-hidden="true"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px 22px",
                  borderRadius: "999px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  whiteSpace: "nowrap",
                }}
              >
                <img
                  src="/design/230b3c102cae.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Google Analytics"}
                </span>
              </span>
              <span
                aria-hidden="true"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px 22px",
                  borderRadius: "999px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  whiteSpace: "nowrap",
                }}
              >
                <img
                  src="/design/0052e009aafc.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"WordPress"}
                </span>
              </span>
              <span
                aria-hidden="true"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px 22px",
                  borderRadius: "999px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  whiteSpace: "nowrap",
                }}
              >
                <img
                  src="/design/57bf9094d70d.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Notion"}
                </span>
              </span>
              <span
                aria-hidden="true"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px 22px",
                  borderRadius: "999px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  whiteSpace: "nowrap",
                }}
              >
                <img
                  src="/design/2f9bfb29fc69.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Medium"}
                </span>
              </span>
              <span
                aria-hidden="true"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px 22px",
                  borderRadius: "999px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  whiteSpace: "nowrap",
                }}
              >
                <img
                  src="/design/82d5d207141d.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Quora"}
                </span>
              </span>
              <span
                aria-hidden="true"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px 22px",
                  borderRadius: "999px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  whiteSpace: "nowrap",
                }}
              >
                <img
                  src="/design/cab61fe0d02a.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"HubSpot"}
                </span>
              </span>
              <span
                aria-hidden="true"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px 22px",
                  borderRadius: "999px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  whiteSpace: "nowrap",
                }}
              >
                <img
                  src="/design/dd5042457f3e.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Google Search"}
                </span>
              </span>
              <span
                aria-hidden="true"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px 22px",
                  borderRadius: "999px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  whiteSpace: "nowrap",
                }}
              >
                <img
                  src="/design/98eaa5abee5b.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"ChatGPT"}
                </span>
              </span>
            </div>
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <section
        id="included"
        style={{
          maxWidth: "1240px",
          margin: "0 auto",
          paddingLeft: "24px",
          paddingRight: "24px",
          boxSizing: "border-box",
          paddingTop: "clamp(54px, 9.38vw, 120px)",
          display: "flex",
          flexDirection: "column",
          gap: "40px",
        }}
      >
        {" "}
        <div className="reveal" style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "760px" }}>
          <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "13px", letterSpacing: "0.14em", color: "#1F4FE0" }}>
            {"WHAT WE WRITE"}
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
            {"Every word your customers read."}
          </h2>
          <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.6", color: "#5A6178" }}>
            {"From the headline on your homepage to the subject line of your next email."}
          </p>
        </div>{" "}
        <div className="fx-grid">
          <div
            className="card reveal fx-t s2"
            style={{
              background: "#FFFFFF",
              border: "1px solid #E4E8F1",
              color: "#0A0D1A",
              borderRadius: "24px",
              padding: "24px",
              display: "flex",
              flexDirection: "column",
              gap: "18px",
              boxSizing: "border-box",
              overflow: "hidden",
              position: "relative",
            }}
          >
            {" "}
            <div style={{ height: "150px", display: "flex", alignItems: "center", position: "relative" }}>
              <div style={{ width: "100%", border: "1px solid #E4E8F1", borderRadius: "14px", overflow: "hidden", background: "#FBFCFE" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "6px", padding: "8px 12px", borderBottom: "1px solid #E4E8F1" }}>
                  <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#FF5F57" }} />
                  <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#FEBC2E" }} />
                  <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#28C840" }} />
                  <span style={{ marginLeft: "8px", fontSize: "11px", color: "#8A90A6" }}>{"yourbusiness.in"}</span>
                </div>
                <div style={{ padding: "14px 16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "20px",
                      letterSpacing: "-0.02em",
                      lineHeight: "1.1",
                    }}
                  >
                    {"Same-day teeth whitening in Rohini."}
                  </span>
                  <span style={{ fontSize: "12px", color: "#5A6178" }}>{"Open Sundays. ★ 4.8 from 212 patients."}</span>
                  <span style={{ display: "flex", gap: "8px", marginTop: "2px" }}>
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        fontSize: "12px",
                        fontWeight: "600",
                        color: "#FFFFFF",
                        background: "#128C7E",
                        borderRadius: "999px",
                        padding: "6px 12px",
                      }}
                    >
                      <img
                        src="/design/df8486cf344a.svg"
                        alt=""
                        width="12"
                        height="12"
                        style={{ width: "12px", height: "12px", display: "block", flex: "none", filter: "brightness(0) invert(1)" }}
                      />
                      {"Book on WhatsApp"}
                    </span>
                    <span
                      style={{
                        fontSize: "12px",
                        fontWeight: "600",
                        border: "1px solid #DCE1EC",
                        borderRadius: "999px",
                        padding: "6px 12px",
                      }}
                    >
                      {"See prices"}
                    </span>
                  </span>
                </div>
              </div>
            </div>{" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "6px", position: "relative" }}>
              <h3
                style={{
                  margin: "0",
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: "600",
                  fontSize: "22px",
                  letterSpacing: "-0.02em",
                }}
              >
                {"Website pages"}
              </h3>
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A6178" }}>
                {"Clear headlines, honest detail and one obvious next step on every page."}
              </span>
            </div>{" "}
          </div>
          <div
            className="card reveal fx-t "
            style={{
              background: "#FFFFFF",
              border: "1px solid #E4E8F1",
              color: "#0A0D1A",
              borderRadius: "24px",
              padding: "24px",
              display: "flex",
              flexDirection: "column",
              gap: "18px",
              boxSizing: "border-box",
              overflow: "hidden",
              position: "relative",
            }}
          >
            {" "}
            <div style={{ height: "150px", display: "flex", alignItems: "center", position: "relative" }}>
              <div
                style={{
                  width: "100%",
                  display: "flex",
                  flexDirection: "column",
                  gap: "6px",
                  border: "1px solid #E4E8F1",
                  borderRadius: "14px",
                  padding: "14px",
                  background: "#FBFCFE",
                }}
              >
                <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <img
                    src="/design/dd5042457f3e.svg"
                    alt=""
                    width="14"
                    height="14"
                    style={{ width: "14px", height: "14px", display: "block", flex: "none" }}
                  />
                  <span style={{ fontSize: "11px", color: "#0F8F74" }}>{"yourbusiness.in › blog"}</span>
                </span>
                <span style={{ fontSize: "15px", color: "#1A0DAB", lineHeight: "1.3" }}>
                  {"How much does teeth whitening cost in Delhi?"}
                </span>
                <span style={{ fontSize: "11px", color: "#5A6178" }}>{"8 min read · Prices, time and what to expect."}</span>
              </div>
            </div>{" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "6px", position: "relative" }}>
              <h3
                style={{
                  margin: "0",
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: "600",
                  fontSize: "22px",
                  letterSpacing: "-0.02em",
                }}
              >
                {"Blogs that get found"}
              </h3>
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A6178" }}>
                {"Answers to the questions your customers type into Google."}
              </span>
            </div>{" "}
          </div>
          <div
            className="card reveal fx-t "
            style={{
              background: "#FFFFFF",
              border: "1px solid #E4E8F1",
              color: "#0A0D1A",
              borderRadius: "24px",
              padding: "24px",
              display: "flex",
              flexDirection: "column",
              gap: "18px",
              boxSizing: "border-box",
              overflow: "hidden",
              position: "relative",
            }}
          >
            {" "}
            <div style={{ height: "150px", display: "flex", alignItems: "center", position: "relative" }}>
              <div style={{ width: "100%", display: "flex", gap: "14px", alignItems: "center" }}>
                <span
                  style={{
                    width: "86px",
                    height: "100px",
                    flex: "none",
                    background: "#C8AE87",
                    clipPath: "polygon(0 6%, 12% 0, 88% 0, 100% 6%, 100% 100%, 0 100%)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <span
                    style={{
                      width: "66%",
                      background: "#FBF8F2",
                      padding: "7px 4px",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: "4px",
                    }}
                  >
                    <svg viewBox="0 0 100 100" width="16" height="16" aria-hidden="true" style={{ display: "block", flex: "none" }}>
                      <circle cx="50" cy="50" r="44" fill="none" stroke="#1C1F1B" strokeWidth="7" />
                      <path d="M50 6 A44 44 0 0 1 50 94 Z" fill="#1C1F1B" />
                    </svg>
                    <span
                      style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "5px", letterSpacing: "0.1em", color: "#B5502B" }}
                    >
                      {"COORG"}
                    </span>
                  </span>
                </span>
                <span style={{ display: "flex", flexDirection: "column", gap: "5px", minWidth: "0" }}>
                  <strong style={{ fontSize: "14px", fontWeight: "600" }}>{"Coorg Washed · 250 g"}</strong>
                  <span style={{ fontSize: "12px", color: "#5A6178", display: "flex", gap: "6px" }}>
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
                    <span>{"Roasted every Friday"}</span>
                  </span>
                  <span style={{ fontSize: "12px", color: "#5A6178", display: "flex", gap: "6px" }}>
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
                    <span>{"Cocoa, orange peel, long finish"}</span>
                  </span>
                </span>
              </div>
            </div>{" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "6px", position: "relative" }}>
              <h3
                style={{
                  margin: "0",
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: "600",
                  fontSize: "22px",
                  letterSpacing: "-0.02em",
                }}
              >
                {"Product descriptions"}
              </h3>
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A6178" }}>
                {"What it is, why it’s good, and why to buy it here."}
              </span>
            </div>{" "}
          </div>
          <div
            className="card reveal fx-t "
            style={{
              background: "#FFFFFF",
              border: "1px solid #E4E8F1",
              color: "#0A0D1A",
              borderRadius: "24px",
              padding: "24px",
              display: "flex",
              flexDirection: "column",
              gap: "18px",
              boxSizing: "border-box",
              overflow: "hidden",
              position: "relative",
            }}
          >
            {" "}
            <div style={{ height: "150px", display: "flex", alignItems: "center", position: "relative" }}>
              <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "8px" }}>
                <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <img
                    src="/design/a7ba5eab3082.svg"
                    alt=""
                    width="18"
                    height="18"
                    style={{ width: "18px", height: "18px", display: "block", flex: "none" }}
                  />
                  <strong style={{ fontSize: "13px" }}>{"halfmooncoffee"}</strong>
                </span>
                <span
                  style={{
                    fontSize: "14px",
                    lineHeight: "1.5",
                    color: "#0A0D1A",
                    background: "#F4F6FB",
                    borderRadius: "4px 14px 14px 14px",
                    padding: "10px 12px",
                  }}
                >
                  {"Coorg Washed is back. Cocoa, orange peel, a long sweet finish. Out Friday. "}
                  <span style={{ color: "#1F4FE0" }}>{"#DelhiCoffee"}</span>
                </span>
              </div>
            </div>{" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "6px", position: "relative" }}>
              <h3
                style={{
                  margin: "0",
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: "600",
                  fontSize: "22px",
                  letterSpacing: "-0.02em",
                }}
              >
                {"Social captions"}
              </h3>
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A6178" }}>
                {"Short, in your voice, with a reason to tap."}
              </span>
            </div>{" "}
          </div>
          <div
            className="card reveal fx-t s2 dk"
            style={{
              backgroundColor: "#0A0F24",
              backgroundImage: "radial-gradient(rgba(143,169,255,0.10) 1px, transparent 1.4px)",
              backgroundSize: "28px 28px",
              color: "#EEF1FF",
              borderRadius: "24px",
              padding: "24px",
              display: "flex",
              flexDirection: "column",
              gap: "18px",
              boxSizing: "border-box",
              overflow: "hidden",
              position: "relative",
            }}
          >
            {" "}
            <div style={{ height: "150px", display: "flex", alignItems: "center", position: "relative" }}>
              <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "8px" }}>
                <span
                  className="fx-m"
                  style={
                    {
                      "--i": "0",
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "10px 12px",
                      borderRadius: "10px",
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid #26305A",
                    } as CSSProperties
                  }
                >
                  <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#22D3EE", flex: "none" }} />
                  <span
                    style={{
                      flex: "1",
                      fontSize: "13px",
                      color: "#EEF1FF",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {"Your beans ship today"}
                  </span>
                  <span style={{ fontSize: "11px", color: "#22D3EE", flex: "none" }}>{"Opened"}</span>
                </span>
                <span
                  className="fx-m"
                  style={
                    {
                      "--i": "1",
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "10px 12px",
                      borderRadius: "10px",
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid #26305A",
                    } as CSSProperties
                  }
                >
                  <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#22D3EE", flex: "none" }} />
                  <span
                    style={{
                      flex: "1",
                      fontSize: "13px",
                      color: "#EEF1FF",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {"The Friday roast: Coorg, washed"}
                  </span>
                  <span style={{ fontSize: "11px", color: "#22D3EE", flex: "none" }}>{"Opened"}</span>
                </span>
                <span
                  className="fx-m"
                  style={
                    {
                      "--i": "2",
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "10px 12px",
                      borderRadius: "10px",
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid #26305A",
                    } as CSSProperties
                  }
                >
                  <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#3A4470", flex: "none" }} />
                  <span
                    style={{
                      flex: "1",
                      fontSize: "13px",
                      color: "#EEF1FF",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {"3 ways to brew it at home"}
                  </span>
                  <span style={{ fontSize: "11px", color: "#6E79AA", flex: "none" }}>{"Sent"}</span>
                </span>
              </div>
            </div>{" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "6px", position: "relative" }}>
              <h3
                style={{
                  margin: "0",
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: "600",
                  fontSize: "22px",
                  letterSpacing: "-0.02em",
                }}
              >
                {"Emails people open"}
              </h3>
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#A3ABCF" }}>
                {"Subject lines and short emails that get read, not archived."}
              </span>
            </div>{" "}
          </div>
          <div
            className="card reveal fx-t "
            style={{
              background: "#FFFFFF",
              border: "1px solid #E4E8F1",
              color: "#0A0D1A",
              borderRadius: "24px",
              padding: "24px",
              display: "flex",
              flexDirection: "column",
              gap: "18px",
              boxSizing: "border-box",
              overflow: "hidden",
              position: "relative",
            }}
          >
            {" "}
            <div style={{ height: "150px", display: "flex", alignItems: "center", position: "relative" }}>
              <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "8px" }}>
                <span style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "14px" }}>
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "11px", color: "#1F4FE0", width: "26px" }}>
                    {"EN"}
                  </span>
                  <span>{"Book your visit today."}</span>
                </span>
                <span style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "14px" }}>
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "11px", color: "#1F4FE0", width: "26px" }}>
                    {"HI"}
                  </span>
                  <span>{"आज ही अपनी विज़िट बुक करें।"}</span>
                </span>
                <span style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "14px" }}>
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "11px", color: "#1F4FE0", width: "26px" }}>
                    {"HG"}
                  </span>
                  <span>{"Aaj hi apni visit book karein."}</span>
                </span>
              </div>
            </div>{" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "6px", position: "relative" }}>
              <h3
                style={{
                  margin: "0",
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: "600",
                  fontSize: "22px",
                  letterSpacing: "-0.02em",
                }}
              >
                {"English, Hindi, Hinglish"}
              </h3>
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A6178" }}>
                {"Written the way your customers actually talk."}
              </span>
            </div>{" "}
          </div>
        </div>{" "}
        <div className="reveal" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px" }}>
          <span style={{ fontSize: "15px", fontWeight: "600", marginRight: "6px" }}>{"We also write"}</span>
          <span
            style={{ fontSize: "14px", padding: "8px 14px", borderRadius: "999px", background: "#F4F6FB", border: "1px solid #E4E8F1" }}
          >
            {"Press releases"}
          </span>
          <span
            style={{ fontSize: "14px", padding: "8px 14px", borderRadius: "999px", background: "#F4F6FB", border: "1px solid #E4E8F1" }}
          >
            {"Company profiles"}
          </span>
          <span
            style={{ fontSize: "14px", padding: "8px 14px", borderRadius: "999px", background: "#F4F6FB", border: "1px solid #E4E8F1" }}
          >
            {"Technical guides"}
          </span>
          <span
            style={{ fontSize: "14px", padding: "8px 14px", borderRadius: "999px", background: "#F4F6FB", border: "1px solid #E4E8F1" }}
          >
            {"Video scripts"}
          </span>
          <span
            style={{ fontSize: "14px", padding: "8px 14px", borderRadius: "999px", background: "#F4F6FB", border: "1px solid #E4E8F1" }}
          >
            {"Ad copy"}
          </span>
          <span
            style={{ fontSize: "14px", padding: "8px 14px", borderRadius: "999px", background: "#F4F6FB", border: "1px solid #E4E8F1" }}
          >
            {"FAQs"}
          </span>
          <span
            style={{ fontSize: "14px", padding: "8px 14px", borderRadius: "999px", background: "#F4F6FB", border: "1px solid #E4E8F1" }}
          >
            {"Quora answers"}
          </span>
        </div>{" "}
      </section>{" "}
      <section ref={prRef} className={`pr ${v.prCls}`} style={{ position: "relative", marginTop: "clamp(54px, 9.38vw, 120px)" }}>
        {" "}
        <div
          className="pr-ov"
          aria-hidden="true"
          style={{
            position: "absolute",
            left: "0",
            right: "0",
            top: "-1400px",
            bottom: "-1400px",
            background: "#0A0F24",
            pointerEvents: "none",
            zIndex: "40",
          }}
        />{" "}
        <div
          className="pr-glow"
          aria-hidden="true"
          style={{
            zIndex: "41",
            position: "absolute",
            right: "-10%",
            top: "30%",
            width: "900px",
            height: "800px",
            borderRadius: "50%",
            pointerEvents: "none",
            background: "radial-gradient(closest-side, rgba(31,79,224,0.32), transparent)",
          }}
        />{" "}
        <div
          className="pr-glow"
          aria-hidden="true"
          style={{
            zIndex: "41",
            position: "absolute",
            left: "-10%",
            top: "0",
            width: "700px",
            height: "600px",
            borderRadius: "50%",
            pointerEvents: "none",
            background: "radial-gradient(closest-side, rgba(34,211,238,0.10), transparent)",
          }}
        />{" "}
        <div
          style={{
            position: "relative",
            zIndex: "41",
            maxWidth: "1240px",
            margin: "0 auto",
            paddingLeft: "24px",
            paddingRight: "24px",
            boxSizing: "border-box",
            paddingTop: "clamp(63px, 10.94vw, 140px)",
            paddingBottom: "clamp(63px, 10.94vw, 140px)",
            display: "flex",
            flexDirection: "column",
            gap: "clamp(40px, 5vw, 64px)",
          }}
        >
          {" "}
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "28px" }}>
            {" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "780px" }}>
              {" "}
              <span className="pr-e" style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "13px", letterSpacing: "0.14em" }}>
                {"HOW WE WRITE"}
              </span>{" "}
              <h2
                className="pr-h"
                style={{
                  margin: "0",
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: "600",
                  fontSize: "clamp(40px, 5.6vw, 80px)",
                  lineHeight: "1",
                  letterSpacing: "-0.045em",
                }}
              >
                {"No "}
                <span className="pr-m">
                  <span className="strike pr-s">{"filler"}</span>
                </span>
                {"."}
                <br />
                {"Every line earns its place."}
              </h2>{" "}
            </div>{" "}
            <p className="pr-d" style={{ margin: "0", maxWidth: "360px", fontSize: "17px", lineHeight: "1.6" }}>
              {"Customers skim. We cut the buzzwords, say what you do in the first line, and always give them a next step."}
            </p>{" "}
          </div>{" "}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: "24px", alignItems: "stretch" }}>
            {" "}
            <div
              style={{
                background: "rgba(14,20,48,0.92)",
                border: "1px solid #1E2748",
                borderRadius: "28px",
                padding: "28px",
                display: "flex",
                flexDirection: "column",
                gap: "18px",
              }}
            >
              {" "}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span
                  style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.12em", color: "#6E79AA" }}
                >
                  {"BEFORE"}
                </span>
                <span style={{ fontSize: "12px", color: "#6E79AA" }}>{"31 words · says nothing"}</span>
              </div>{" "}
              <p style={{ margin: "0", fontSize: "22px", lineHeight: "1.55", color: "#8F98C2" }}>
                {"“We are a "}
                <span className="fk" style={{ "--d": "0.6s", position: "relative" } as CSSProperties}>
                  {"leading"}
                </span>
                {", "}
                <span className="fk" style={{ "--d": "0.85s", position: "relative" } as CSSProperties}>
                  {"customer-centric"}
                </span>
                {", "}
                <span className="fk" style={{ "--d": "1.1s", position: "relative" } as CSSProperties}>
                  {"best-in-class"}
                </span>
                {" dental clinic "}
                <span className="fk" style={{ "--d": "1.35s", position: "relative" } as CSSProperties}>
                  {"committed to excellence"}
                </span>
                {" and providing "}
                <span className="fk" style={{ "--d": "1.6s", position: "relative" } as CSSProperties}>
                  {"world-class solutions"}
                </span>
                {" to all our valued patients.”"}
              </p>{" "}
            </div>{" "}
            <div
              className="aft"
              style={{
                position: "relative",
                background: "linear-gradient(180deg, #121A3F, #0D1330)",
                border: "1px solid #2A3570",
                borderRadius: "28px",
                padding: "28px",
                display: "flex",
                flexDirection: "column",
                gap: "18px",
                boxShadow: "0 40px 100px rgba(31,79,224,0.25), inset 0 1px 0 rgba(255,255,255,0.06)",
              }}
            >
              {" "}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span
                  style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.12em", color: "#8FA9FF" }}
                >
                  {"AFTER"}
                </span>
                <span
                  style={{
                    fontSize: "12px",
                    fontWeight: "600",
                    color: "#0A0F24",
                    background: "#8FA9FF",
                    borderRadius: "999px",
                    padding: "4px 10px",
                    whiteSpace: "nowrap",
                  }}
                >
                  {"Example"}
                </span>
              </div>{" "}
              <p
                style={{
                  margin: "0",
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: "600",
                  fontSize: "30px",
                  lineHeight: "1.2",
                  letterSpacing: "-0.02em",
                  color: "#FFFFFF",
                }}
              >
                {"“Same-day teeth whitening in Rohini. Open Sundays. "}
                <span style={{ color: "#22D3EE" }}>{"Book on WhatsApp."}</span>
                {"”"}
              </p>{" "}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "10px", marginTop: "auto" }}>
                <span
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "4px",
                    padding: "14px",
                    borderRadius: "14px",
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid #222B52",
                  }}
                >
                  <span style={{ fontSize: "12px", color: "#8F98C2" }}>{"Words"}</span>
                  <span
                    style={{ fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "600", fontSize: "22px", color: "#FFFFFF" }}
                  >
                    {"31 → 12"}
                  </span>
                </span>
                <span
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "4px",
                    padding: "14px",
                    borderRadius: "14px",
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid #222B52",
                  }}
                >
                  <span style={{ fontSize: "12px", color: "#8F98C2" }}>{"Says what you do"}</span>
                  <span
                    style={{ fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "600", fontSize: "22px", color: "#FFFFFF" }}
                  >
                    {"Yes"}
                  </span>
                </span>
                <span
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "4px",
                    padding: "14px",
                    borderRadius: "14px",
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid #222B52",
                  }}
                >
                  <span style={{ fontSize: "12px", color: "#8F98C2" }}>{"Next step"}</span>
                  <span
                    style={{ fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "600", fontSize: "22px", color: "#FFFFFF" }}
                  >
                    {"Yes"}
                  </span>
                </span>
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <section
        ref={hwRef}
        className="hw"
        style={{
          maxWidth: "1240px",
          margin: "0 auto",
          paddingLeft: "24px",
          paddingRight: "24px",
          boxSizing: "border-box",
          paddingTop: "clamp(63px, 10.94vw, 140px)",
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
              {"HOW IT WORKS"}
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
              {"Seven steps from brief to published."}
            </h2>
          </div>{" "}
          <p style={{ margin: "0", maxWidth: "360px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
            {"Every piece goes through research, writing, search checks and a second edit before it reaches you."}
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
              d="M 84.3 110 C 138.2 38, 198.9 38, 252.9 110 C 306.8 182, 367.5 182, 421.4 110 C 475.4 38, 536.1 38, 590.0 110 C 643.9 182, 704.6 182, 758.6 110 C 812.5 38, 873.2 38, 927.1 110 C 981.1 182, 1041.8 182, 1095.7 110"
              fill="none"
              stroke="#C9D5FF"
              strokeWidth="3"
              strokeDasharray="2 10"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />{" "}
            <path
              className="hw-fill"
              d="M 84.3 110 C 138.2 38, 198.9 38, 252.9 110 C 306.8 182, 367.5 182, 421.4 110 C 475.4 38, 536.1 38, 590.0 110 C 643.9 182, 704.6 182, 758.6 110 C 812.5 38, 873.2 38, 927.1 110 C 981.1 182, 1041.8 182, 1095.7 110"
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
          <span className="hw-node on done" style={{ left: "7.143%" }}>
            <b>{"01"}</b>
          </span>
          <span className="hw-node" style={{ left: "21.429%" }}>
            <b>{"02"}</b>
          </span>
          <span className="hw-node" style={{ left: "35.714%" }}>
            <b>{"03"}</b>
          </span>
          <span className="hw-node" style={{ left: "50.000%" }}>
            <b>{"04"}</b>
          </span>
          <span className="hw-node" style={{ left: "64.286%" }}>
            <b>{"05"}</b>
          </span>
          <span className="hw-node" style={{ left: "78.571%" }}>
            <b>{"06"}</b>
          </span>
          <span className="hw-node" style={{ left: "92.857%" }}>
            <b>{"07"}</b>
          </span>{" "}
        </div>{" "}
        <div className="hw-grid" style={{ display: "grid", gridTemplateColumns: "repeat(7, minmax(0, 1fr))", gap: "12px" }}>
          <div className="hw-card on" role="button" tabIndex={0} aria-current="step">
            {" "}
            <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "11px", letterSpacing: "0.12em", color: "#1F4FE0" }}>
              {"STEP 01"}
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
              {"Audience"}
            </span>{" "}
            <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>
              {"Who reads it, and what they want to know."}
            </span>{" "}
          </div>
          <div className="hw-card" role="button" tabIndex={0} aria-current="false">
            {" "}
            <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "11px", letterSpacing: "0.12em", color: "#1F4FE0" }}>
              {"STEP 02"}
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
              {"Goal"}
            </span>{" "}
            <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>{"What the piece should get them to do."}</span>{" "}
          </div>
          <div className="hw-card" role="button" tabIndex={0} aria-current="false">
            {" "}
            <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "11px", letterSpacing: "0.12em", color: "#1F4FE0" }}>
              {"STEP 03"}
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
              {"Research"}
            </span>{" "}
            <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>{"Keywords, competitors and the facts."}</span>{" "}
          </div>
          <div className="hw-card" role="button" tabIndex={0} aria-current="false">
            {" "}
            <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "11px", letterSpacing: "0.12em", color: "#1F4FE0" }}>
              {"STEP 04"}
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
              {"Write"}
            </span>{" "}
            <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>{"A first draft in your voice."}</span>{" "}
          </div>
          <div className="hw-card" role="button" tabIndex={0} aria-current="false">
            {" "}
            <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "11px", letterSpacing: "0.12em", color: "#1F4FE0" }}>
              {"STEP 05"}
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
              {"Search checks"}
            </span>{" "}
            <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>
              {"Titles, headings and keywords set up for Google."}
            </span>{" "}
          </div>
          <div className="hw-card" role="button" tabIndex={0} aria-current="false">
            {" "}
            <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "11px", letterSpacing: "0.12em", color: "#1F4FE0" }}>
              {"STEP 06"}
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
              {"Edit"}
            </span>{" "}
            <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>{"A second person tightens it."}</span>{" "}
          </div>
          <div className="hw-card" role="button" tabIndex={0} aria-current="false">
            {" "}
            <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "11px", letterSpacing: "0.12em", color: "#1F4FE0" }}>
              {"STEP 07"}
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
              {"Deliver"}
            </span>{" "}
            <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>{"Ready to publish, or published for you."}</span>{" "}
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
              {"PRICING"}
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
              {"Per project, or every month."}
            </h2>
          </div>{" "}
          <p style={{ margin: "0", maxWidth: "360px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
            {"You get a quote before work starts. Everything we write for you is yours once paid."}
          </p>{" "}
        </div>{" "}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "18px" }}>
          <div
            className="card reveal"
            style={{
              background: "#FFFFFF",
              border: "1px solid #E4E8F1",
              color: "#0A0D1A",
              borderRadius: "28px",
              padding: "28px",
              display: "flex",
              flexDirection: "column",
              gap: "18px",
            }}
          >
            {" "}
            <div style={{ display: "flex", gap: "8px" }}>
              <span
                style={{
                  width: "34px",
                  height: "34px",
                  borderRadius: "10px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <img
                  src="/design/5a37fd5046c7.svg"
                  alt=""
                  width="20"
                  height="20"
                  style={{ width: "20px", height: "20px", display: "block", flex: "none" }}
                />
              </span>
              <span
                style={{
                  width: "34px",
                  height: "34px",
                  borderRadius: "10px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <img
                  src="/design/0052e009aafc.svg"
                  alt=""
                  width="20"
                  height="20"
                  style={{ width: "20px", height: "20px", display: "block", flex: "none" }}
                />
              </span>
            </div>{" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              <span
                style={{ fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "600", fontSize: "24px", letterSpacing: "-0.02em" }}
              >
                {"Website copy"}
              </span>
              <span style={{ fontSize: "13px", color: "#5A6178" }}>{"Starting from"}</span>
            </div>{" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              <span
                style={{
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: "600",
                  fontSize: "44px",
                  letterSpacing: "-0.04em",
                  lineHeight: "1",
                }}
              >
                {"₹[XX,000]"}
              </span>
              <span style={{ fontSize: "13px", color: "#5A6178" }}>{"Per website · GST included"}</span>
            </div>{" "}
            <ul style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "10px", flex: "1" }}>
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
                {"Home, about, service and contact pages"}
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
                {"Keyword research for each page"}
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
                {"One round of changes per page"}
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
                {"English, Hindi or Hinglish"}
              </li>
            </ul>{" "}
            <Link
              href="/contact"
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
              {"Get my quote "}
              <span aria-hidden="true">{"→"}</span>
            </Link>{" "}
          </div>
          <div
            className="card reveal dk"
            style={{
              backgroundColor: "#0A0F24",
              backgroundImage: "radial-gradient(rgba(143,169,255,0.10) 1px, transparent 1.4px)",
              backgroundSize: "28px 28px",
              color: "#EEF1FF",
              borderRadius: "28px",
              padding: "28px",
              display: "flex",
              flexDirection: "column",
              gap: "18px",
            }}
          >
            {" "}
            <div style={{ display: "flex", gap: "8px" }}>
              <span
                style={{
                  width: "34px",
                  height: "34px",
                  borderRadius: "10px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <img
                  src="/design/5a37fd5046c7.svg"
                  alt=""
                  width="20"
                  height="20"
                  style={{ width: "20px", height: "20px", display: "block", flex: "none" }}
                />
              </span>
              <span
                style={{
                  width: "34px",
                  height: "34px",
                  borderRadius: "10px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <img
                  src="/design/ce6fab7d3f9a.svg"
                  alt=""
                  width="20"
                  height="20"
                  style={{ width: "20px", height: "20px", display: "block", flex: "none" }}
                />
              </span>
              <span
                style={{
                  width: "34px",
                  height: "34px",
                  borderRadius: "10px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <img
                  src="/design/a7ba5eab3082.svg"
                  alt=""
                  width="20"
                  height="20"
                  style={{ width: "20px", height: "20px", display: "block", flex: "none" }}
                />
              </span>
            </div>{" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              <span
                style={{ fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "600", fontSize: "24px", letterSpacing: "-0.02em" }}
              >
                {"Monthly content"}
              </span>
              <span style={{ fontSize: "13px", color: "#A3ABCF" }}>{"Starting from"}</span>
            </div>{" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              <span
                style={{
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: "600",
                  fontSize: "44px",
                  letterSpacing: "-0.04em",
                  lineHeight: "1",
                }}
              >
                {"₹[XX,000]/mo"}
              </span>
              <span style={{ fontSize: "13px", color: "#A3ABCF" }}>{"GST included · cancel any month"}</span>
            </div>{" "}
            <ul style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "10px", flex: "1" }}>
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
                {"[X] blogs a month"}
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
                {"[XX] social captions"}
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
                {"Monthly keyword plan"}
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
                {"Simple report on what’s working"}
              </li>
            </ul>{" "}
            <Link
              href="/contact"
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
              {"Get my quote "}
              <span aria-hidden="true">{"→"}</span>
            </Link>{" "}
          </div>
          <div
            className="card reveal"
            style={{
              background: "linear-gradient(180deg, #F4F7FF, #EEF2FE)",
              border: "1px solid #DCE4FB",
              borderRadius: "28px",
              padding: "28px",
              display: "flex",
              flexDirection: "column",
              gap: "16px",
            }}
          >
            {" "}
            <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.12em", color: "#1F4FE0" }}>
              {"PAIR IT WITH SEO"}
            </span>{" "}
            <span
              style={{
                fontFamily: "var(--font-inter-tight), sans-serif",
                fontWeight: "600",
                fontSize: "30px",
                letterSpacing: "-0.03em",
                lineHeight: "1.05",
              }}
            >
              {"Words plus search, together."}
            </span>{" "}
            <span style={{ fontSize: "15px", lineHeight: "1.6", color: "#5A6178" }}>
              {"Good writing gets found faster when the site behind it is set up for Google and AI."}
            </span>{" "}
            <div style={{ flex: "1", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "120px" }}>
              <span style={{ display: "flex", gap: "10px" }}>
                <img
                  src="/design/dd5042457f3e.svg"
                  alt=""
                  width="30"
                  height="30"
                  style={{ width: "30px", height: "30px", display: "block", flex: "none" }}
                />
                <img
                  src="/design/f7debd0f93e5.svg"
                  alt=""
                  width="30"
                  height="30"
                  style={{ width: "30px", height: "30px", display: "block", flex: "none" }}
                />
                <img
                  src="/design/98eaa5abee5b.svg"
                  alt=""
                  width="30"
                  height="30"
                  style={{ width: "30px", height: "30px", display: "block", flex: "none" }}
                />
                <img
                  src="/design/eee094a45cfc.svg"
                  alt=""
                  width="30"
                  height="30"
                  style={{ width: "30px", height: "30px", display: "block", flex: "none" }}
                />
              </span>
            </div>{" "}
            <Link
              href="/services/search-engine-optimization"
              style={{
                alignSelf: "flex-start",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                color: "#1F4FE0",
                background: "#FFFFFF",
                border: "1px solid #C9D5FF",
                textDecoration: "none",
                fontWeight: "600",
                fontSize: "15px",
                padding: "12px 18px",
                borderRadius: "999px",
              }}
            >
              {"SEO & AI SEO "}
              <span aria-hidden="true">{"→"}</span>
            </Link>{" "}
          </div>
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
                    {"People."}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "24px",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {"Who writes it?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"Writers on our team, then a second person edits it. We may use AI tools for research, never to write the final piece."}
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
                    {"Helps."}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "24px",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {"Will it get me to the top of Google?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"Good content helps a lot, but nobody can promise a position. We research what people search and write to answer it."}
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
                    {"Three."}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "24px",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {"Which languages?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"English, Hindi and Hinglish. Ask us about other Indian languages."}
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
                    {"Checked."}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "24px",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {"Is it original?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"Every piece is written for you and checked for plagiarism before delivery."}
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
                    {"Yours."}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "24px",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {"Who owns the content?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"You do, fully, once paid."}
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
                    {"Quoted."}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "24px",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {"What does it cost?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"It depends on the length and how much research it needs. Tell us and we’ll send one fixed price."}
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
              {"Tell us what you need written. We’ll send a short plan and one fixed price."}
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
              <select name="service" defaultValue={"Content writing"}>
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
