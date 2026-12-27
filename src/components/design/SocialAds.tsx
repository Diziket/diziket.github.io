"use client";
// Generated from the design export (SocialAds). Edit the copy here; layout and styles come from the design.
/* eslint-disable @typescript-eslint/no-explicit-any, @next/next/no-img-element */
import { type CSSProperties } from "react";
import Link from "next/link";
import { useDC } from "./dc";
import { Component } from "./SocialAds.logic";
import "./SocialAds.css";

export function SocialAdsPage() {
  const { prRef, hwRef, ...v }: any = useDC(Component);
  return (
    <div
      className="dz dz-socialads"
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
            {"SOCIAL MEDIA MARKETING · NEW DELHI"}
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
            {"Ads that bring "}
            <span style={{ color: "#1F4FE0" }}>{"customers,"}</span>
            {" not just likes."}
          </h1>{" "}
          <p className="up d2" style={{ margin: "0", maxWidth: "520px", fontSize: "19px", lineHeight: "1.6", color: "#5A6178" }}>
            {
              "Instagram, Facebook, YouTube and Google ads, aimed at the right people in your city, with every lead tracked back to the rupee that brought it."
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
              {"What’s included"}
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
                  src="/design/059840289720.svg"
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
                  src="/design/a7ba5eab3082.svg"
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
                  src="/design/3bac409d851a.svg"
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
                  src="/design/af77bffd8273.svg"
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
                  src="/design/c55a5b0ee47a.svg"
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
                  src="/design/df8486cf344a.svg"
                  alt=""
                  width="18"
                  height="18"
                  style={{ width: "18px", height: "18px", display: "block", flex: "none" }}
                />
              </span>
            </span>
            <span style={{ fontSize: "14px", color: "#5A6178" }}>{"Meta, Google and YouTube ads in one plan"}</span>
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
          <div style={{ position: "relative", display: "flex", gap: "18px", alignItems: "center", justifyContent: "center" }}>
            {" "}
            <div
              style={{
                flex: "1",
                minWidth: "0",
                maxWidth: "300px",
                background: "#FFFFFF",
                border: "1px solid #E4E8F1",
                borderRadius: "22px",
                boxShadow: "0 30px 70px rgba(10,13,26,0.10)",
                padding: "16px",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              {" "}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <img
                    src="/design/059840289720.svg"
                    alt=""
                    width="16"
                    height="16"
                    style={{ width: "16px", height: "16px", display: "block", flex: "none" }}
                  />
                  <strong style={{ fontSize: "13px" }}>{"Friday roast · Leads"}</strong>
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
                </span>
              </div>{" "}
              <span style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "11px", color: "#0F7A63" }}>
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#10B981" }} />
                {"Active · Delhi NCR · 24–45"}
              </span>{" "}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                <span
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "2px",
                    padding: "10px 12px",
                    borderRadius: "12px",
                    background: "#F8F9FC",
                    border: "1px solid #E4E8F1",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#5A6178" }}>{"Leads"}</span>
                  <strong
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "20px",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {"[XXX]"}
                  </strong>
                  <span style={{ fontSize: "10px", color: "#0F7A63" }}>{"This month"}</span>
                </span>
                <span
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "2px",
                    padding: "10px 12px",
                    borderRadius: "12px",
                    background: "#F8F9FC",
                    border: "1px solid #E4E8F1",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#5A6178" }}>{"Cost per lead"}</span>
                  <strong
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "20px",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {"₹[XX]"}
                  </strong>
                  <span style={{ fontSize: "10px", color: "#0F7A63" }}>{"Down from ₹[XX]"}</span>
                </span>
              </div>{" "}
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "10px", letterSpacing: "0.1em", color: "#5A6178" }}>
                {"PLACEMENTS"}
              </span>{" "}
              <div role="group" aria-label="Choose a placement" style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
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
                  {"Instagram feed"}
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
                  {"Stories"}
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
                  {"Reels"}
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
                  {"Facebook feed"}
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
                  {"YouTube"}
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
                  {"Google Search"}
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
                  {"LinkedIn"}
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
                  {"WhatsApp"}
                </button>
              </div>{" "}
            </div>{" "}
            <div
              style={{
                width: "220px",
                height: "430px",
                borderRadius: "34px",
                background: "#0A0D1A",
                padding: "9px",
                boxSizing: "border-box",
                boxShadow: "0 30px 70px rgba(10,13,26,0.25)",
                flex: "none",
              }}
            >
              {" "}
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  height: "100%",
                  borderRadius: "26px",
                  overflow: "hidden",
                  background: "#FFFFFF",
                }}
              >
                <div style={{ position: "absolute", inset: "0", opacity: v.eng.o0, transition: "opacity .5s" }}>
                  <div style={{ position: "absolute", inset: "0", background: "#FFFFFF" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", padding: "26px 12px 8px" }}>
                      <span
                        style={{
                          width: "24px",
                          height: "24px",
                          borderRadius: "12px",
                          background: "#1C1F1B",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flex: "none",
                        }}
                      >
                        <svg viewBox="0 0 100 100" width="13" height="13" aria-hidden="true" style={{ display: "block", flex: "none" }}>
                          <circle cx="50" cy="50" r="44" fill="none" stroke="#F2ECE1" strokeWidth="7" />
                          <path d="M50 6 A44 44 0 0 1 50 94 Z" fill="#F2ECE1" />
                        </svg>
                      </span>
                      <span style={{ display: "flex", flexDirection: "column" }}>
                        <strong style={{ fontSize: "11px" }}>{"halfmooncoffee"}</strong>
                        <span style={{ fontSize: "9px", color: "#5A6178" }}>{"Sponsored"}</span>
                      </span>
                    </div>
                    <div style={{ aspectRatio: "1" }}>
                      <div
                        style={{
                          width: "100%",
                          height: "100%",
                          background: "#FBF8F2",
                          padding: "16px",
                          boxSizing: "border-box",
                          display: "flex",
                          flexDirection: "column",
                          justifyContent: "space-between",
                        }}
                      >
                        <span style={{ display: "flex", justifyContent: "space-between" }}>
                          <svg viewBox="0 0 100 100" width="14" height="14" aria-hidden="true" style={{ display: "block", flex: "none" }}>
                            <circle cx="50" cy="50" r="44" fill="none" stroke="#1C1F1B" strokeWidth="7" />
                            <path d="M50 6 A44 44 0 0 1 50 94 Z" fill="#1C1F1B" />
                          </svg>
                          <span
                            style={{
                              fontFamily: "var(--font-jetbrains), monospace",
                              fontSize: "7px",
                              letterSpacing: "0.12em",
                              color: "#6B6457",
                            }}
                          >
                            {"ROAST NO. 14"}
                          </span>
                        </span>
                        <span
                          style={{
                            fontFamily: "var(--font-inter-tight), sans-serif",
                            fontWeight: "700",
                            fontSize: "30px",
                            lineHeight: "0.92",
                            letterSpacing: "-0.045em",
                            color: "#1C1F1B",
                          }}
                        >
                          {"Coorg,"}
                          <br />
                          {"washed."}
                        </span>
                        <span style={{ fontSize: "8px", color: "#B5502B", fontWeight: "600" }}>{"Out Friday →"}</span>
                      </div>
                    </div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        padding: "9px 12px",
                        background: "#F4F6FB",
                        fontSize: "11px",
                        fontWeight: "600",
                      }}
                    >
                      <span>{"Shop now"}</span>
                      <span>{"›"}</span>
                    </div>
                    <div style={{ padding: "8px 12px", fontSize: "10.5px", lineHeight: "1.4" }}>
                      <strong>{"halfmooncoffee"}</strong>
                      {" Fresh beans, roasted Friday, at your door Monday."}
                    </div>
                  </div>
                </div>
                <div style={{ position: "absolute", inset: "0", opacity: v.eng.o1, transition: "opacity .5s" }}>
                  <div
                    style={{
                      position: "absolute",
                      inset: "0",
                      background: "#B5502B",
                      color: "#F2ECE1",
                      padding: "30px 16px 18px",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    }}
                  >
                    <span style={{ display: "flex", gap: "3px" }}>
                      <span style={{ flex: "1", height: "2px", background: "rgba(255,255,255,0.6)" }} />
                      <span style={{ flex: "1", height: "2px", background: "rgba(255,255,255,0.6)" }} />
                      <span style={{ flex: "1", height: "2px", background: "rgba(255,255,255,0.6)" }} />
                    </span>
                    <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                      <svg viewBox="0 0 100 100" width="16" height="16" aria-hidden="true" style={{ display: "block", flex: "none" }}>
                        <circle cx="50" cy="50" r="44" fill="none" stroke="#F2ECE1" strokeWidth="7" />
                        <path d="M50 6 A44 44 0 0 1 50 94 Z" fill="#F2ECE1" />
                      </svg>
                      <span style={{ fontSize: "10px" }}>{"halfmooncoffee · Sponsored"}</span>
                    </span>
                    <span
                      style={{
                        fontFamily: "var(--font-inter-tight), sans-serif",
                        fontWeight: "700",
                        fontSize: "34px",
                        lineHeight: "0.92",
                        letterSpacing: "-0.045em",
                      }}
                    >
                      {"First bag"}
                      <br />
                      {"₹[XXX] off."}
                    </span>
                    <span
                      style={{
                        alignSelf: "center",
                        fontSize: "11px",
                        fontWeight: "700",
                        background: "#F2ECE1",
                        color: "#1C1F1B",
                        borderRadius: "999px",
                        padding: "8px 16px",
                      }}
                    >
                      {"Shop now"}
                    </span>
                  </div>
                </div>
                <div style={{ position: "absolute", inset: "0", opacity: v.eng.o2, transition: "opacity .5s" }}>
                  <div style={{ position: "absolute", inset: "0", background: "#1C1F1B", overflow: "hidden" }}>
                    <span style={{ position: "absolute", right: "-70px", top: "60px" }}>
                      <svg viewBox="0 0 100 100" width="260" height="260" aria-hidden="true" style={{ display: "block", flex: "none" }}>
                        <circle cx="50" cy="50" r="44" fill="none" stroke="#2E4636" strokeWidth="7" />
                        <path d="M50 6 A44 44 0 0 1 50 94 Z" fill="#2E4636" />
                      </svg>
                    </span>
                    <span
                      style={{
                        position: "absolute",
                        left: "14px",
                        bottom: "70px",
                        fontFamily: "var(--font-inter-tight), sans-serif",
                        fontWeight: "700",
                        fontSize: "26px",
                        lineHeight: "0.95",
                        letterSpacing: "-0.04em",
                        color: "#F2ECE1",
                      }}
                    >
                      {"How we"}
                      <br />
                      {"roast, in"}
                      <br />
                      {"30 seconds."}
                    </span>
                    <span style={{ position: "absolute", left: "14px", bottom: "26px", fontSize: "10px", color: "#F2ECE1" }}>
                      {"halfmooncoffee · Sponsored"}
                    </span>
                    <span
                      style={{
                        position: "absolute",
                        right: "12px",
                        bottom: "26px",
                        display: "flex",
                        flexDirection: "column",
                        gap: "14px",
                        color: "#FFFFFF",
                        fontSize: "14px",
                      }}
                    >
                      {"♡"}
                      <span>{"💬"}</span>
                      <span>{"➤"}</span>
                    </span>
                    <span
                      style={{
                        position: "absolute",
                        left: "50%",
                        top: "40%",
                        width: "46px",
                        height: "46px",
                        marginLeft: "-23px",
                        borderRadius: "50%",
                        background: "rgba(255,255,255,0.25)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <span
                        style={{
                          width: "0",
                          height: "0",
                          borderLeft: "14px solid #FFFFFF",
                          borderTop: "9px solid transparent",
                          borderBottom: "9px solid transparent",
                          marginLeft: "4px",
                        }}
                      />
                    </span>
                  </div>
                </div>
                <div style={{ position: "absolute", inset: "0", opacity: v.eng.o3, transition: "opacity .5s" }}>
                  <div style={{ position: "absolute", inset: "0", background: "#F0F2F5", paddingTop: "22px" }}>
                    <div style={{ background: "#FFFFFF" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px", padding: "26px 12px 8px" }}>
                        <span
                          style={{
                            width: "24px",
                            height: "24px",
                            borderRadius: "12px",
                            background: "#1C1F1B",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flex: "none",
                          }}
                        >
                          <svg viewBox="0 0 100 100" width="13" height="13" aria-hidden="true" style={{ display: "block", flex: "none" }}>
                            <circle cx="50" cy="50" r="44" fill="none" stroke="#F2ECE1" strokeWidth="7" />
                            <path d="M50 6 A44 44 0 0 1 50 94 Z" fill="#F2ECE1" />
                          </svg>
                        </span>
                        <span style={{ display: "flex", flexDirection: "column" }}>
                          <strong style={{ fontSize: "11px" }}>{"halfmooncoffee"}</strong>
                          <span style={{ fontSize: "9px", color: "#5A6178" }}>{"Sponsored"}</span>
                        </span>
                      </div>
                      <div style={{ padding: "0 12px 8px", fontSize: "10.5px", lineHeight: "1.4" }}>
                        {"Wholesale beans for cafés in Delhi NCR. Free tasting kit."}
                      </div>
                      <div style={{ aspectRatio: "1.2" }}>
                        <div
                          style={{
                            width: "100%",
                            height: "100%",
                            background: "#2E4636",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <svg viewBox="0 0 100 100" width="70" height="70" aria-hidden="true" style={{ display: "block", flex: "none" }}>
                            <circle cx="50" cy="50" r="44" fill="none" stroke="#F2ECE1" strokeWidth="7" />
                            <path d="M50 6 A44 44 0 0 1 50 94 Z" fill="#F2ECE1" />
                          </svg>
                        </div>
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "9px 12px" }}>
                        <span style={{ display: "flex", flexDirection: "column" }}>
                          <span style={{ fontSize: "9px", color: "#5A6178" }}>{"HALFMOON.COFFEE"}</span>
                          <strong style={{ fontSize: "11px" }}>{"Get a tasting kit"}</strong>
                        </span>
                        <span
                          style={{ fontSize: "10px", fontWeight: "600", background: "#E4E6EB", borderRadius: "6px", padding: "6px 9px" }}
                        >
                          {"Sign up"}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <div style={{ position: "absolute", inset: "0", opacity: v.eng.o4, transition: "opacity .5s" }}>
                  <div style={{ position: "absolute", inset: "0", background: "#0F0F0F", paddingTop: "24px" }}>
                    <div style={{ aspectRatio: "16/9", position: "relative" }}>
                      <div style={{ width: "100%", height: "100%", background: "#1C1F1B", position: "relative", overflow: "hidden" }}>
                        <span style={{ position: "absolute", right: "-40px", top: "-10px" }}>
                          <svg viewBox="0 0 100 100" width="170" height="170" aria-hidden="true" style={{ display: "block", flex: "none" }}>
                            <circle cx="50" cy="50" r="44" fill="none" stroke="#B5502B" strokeWidth="7" />
                            <path d="M50 6 A44 44 0 0 1 50 94 Z" fill="#B5502B" />
                          </svg>
                        </span>
                        <span
                          style={{
                            position: "absolute",
                            left: "14px",
                            bottom: "14px",
                            fontFamily: "var(--font-inter-tight), sans-serif",
                            fontWeight: "700",
                            fontSize: "22px",
                            lineHeight: "0.95",
                            letterSpacing: "-0.04em",
                            color: "#F2ECE1",
                          }}
                        >
                          {"Open late"}
                          <br />
                          {"this Saturday."}
                        </span>
                      </div>
                      <span
                        style={{
                          position: "absolute",
                          left: "8px",
                          bottom: "8px",
                          fontSize: "9px",
                          fontWeight: "700",
                          color: "#0F0F0F",
                          background: "#FACC15",
                          borderRadius: "3px",
                          padding: "2px 5px",
                        }}
                      >
                        {"Ad · 0:06"}
                      </span>
                    </div>
                    <div style={{ padding: "10px 12px", display: "flex", gap: "8px", color: "#FFFFFF" }}>
                      <span
                        style={{
                          width: "26px",
                          height: "26px",
                          borderRadius: "13px",
                          background: "#F2ECE1",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flex: "none",
                        }}
                      >
                        <svg viewBox="0 0 100 100" width="15" height="15" aria-hidden="true" style={{ display: "block", flex: "none" }}>
                          <circle cx="50" cy="50" r="44" fill="none" stroke="#1C1F1B" strokeWidth="7" />
                          <path d="M50 6 A44 44 0 0 1 50 94 Z" fill="#1C1F1B" />
                        </svg>
                      </span>
                      <span style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                        <strong style={{ fontSize: "11px" }}>{"Fresh roast, every Friday"}</strong>
                        <span style={{ fontSize: "9px", color: "#AAAAAA" }}>{"Sponsored · halfmoon.coffee"}</span>
                      </span>
                    </div>
                    <div
                      style={{
                        margin: "0 12px",
                        textAlign: "center",
                        fontSize: "11px",
                        fontWeight: "600",
                        background: "#3EA6FF",
                        color: "#0F0F0F",
                        borderRadius: "999px",
                        padding: "7px",
                      }}
                    >
                      {"Visit site"}
                    </div>
                  </div>
                </div>
                <div style={{ position: "absolute", inset: "0", opacity: v.eng.o5, transition: "opacity .5s" }}>
                  <div
                    style={{
                      position: "absolute",
                      inset: "0",
                      background: "#FFFFFF",
                      padding: "30px 12px",
                      display: "flex",
                      flexDirection: "column",
                      gap: "10px",
                    }}
                  >
                    <span
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        border: "1px solid #DFE1E5",
                        borderRadius: "999px",
                        padding: "8px 12px",
                        fontSize: "11px",
                      }}
                    >
                      <img
                        src="/design/dd5042457f3e.svg"
                        alt=""
                        width="13"
                        height="13"
                        style={{ width: "13px", height: "13px", display: "block", flex: "none" }}
                      />
                      {"coffee beans delivery delhi"}
                    </span>
                    <span style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                      <span style={{ fontSize: "9px", color: "#202124" }}>
                        <strong>{"Sponsored"}</strong>
                      </span>
                      <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                        <span
                          style={{
                            width: "16px",
                            height: "16px",
                            borderRadius: "8px",
                            background: "#1C1F1B",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flex: "none",
                          }}
                        >
                          <svg viewBox="0 0 100 100" width="9" height="9" aria-hidden="true" style={{ display: "block", flex: "none" }}>
                            <circle cx="50" cy="50" r="44" fill="none" stroke="#F2ECE1" strokeWidth="7" />
                            <path d="M50 6 A44 44 0 0 1 50 94 Z" fill="#F2ECE1" />
                          </svg>
                        </span>
                        <span style={{ fontSize: "10px", color: "#202124" }}>{"halfmoon.coffee"}</span>
                      </span>
                      <span style={{ fontSize: "14px", color: "#1A0DAB", lineHeight: "1.25" }}>
                        {"Fresh Coffee Beans, Delhi | Roasted Every Friday"}
                      </span>
                      <span style={{ fontSize: "10px", color: "#4D5156", lineHeight: "1.4" }}>
                        {"Small-batch roasters in Hauz Khas. Free delivery over ₹[XXX]."}
                      </span>
                    </span>
                    <span style={{ display: "flex", flexDirection: "column", gap: "5px", marginTop: "6px" }}>
                      <span style={{ height: "6px", width: "90%", background: "#EEF1F6", borderRadius: "3px" }} />
                      <span style={{ height: "6px", width: "70%", background: "#EEF1F6", borderRadius: "3px" }} />
                      <span style={{ height: "6px", width: "84%", background: "#EEF1F6", borderRadius: "3px" }} />
                      <span style={{ height: "6px", width: "60%", background: "#EEF1F6", borderRadius: "3px" }} />
                    </span>
                  </div>
                </div>
                <div style={{ position: "absolute", inset: "0", opacity: v.eng.o6, transition: "opacity .5s" }}>
                  <div style={{ position: "absolute", inset: "0", background: "#F4F2EE", paddingTop: "22px" }}>
                    <div style={{ background: "#FFFFFF", paddingBottom: "8px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px", padding: "10px 12px 8px" }}>
                        <span
                          style={{
                            width: "26px",
                            height: "26px",
                            borderRadius: "4px",
                            background: "#1C1F1B",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flex: "none",
                          }}
                        >
                          <svg viewBox="0 0 100 100" width="15" height="15" aria-hidden="true" style={{ display: "block", flex: "none" }}>
                            <circle cx="50" cy="50" r="44" fill="none" stroke="#F2ECE1" strokeWidth="7" />
                            <path d="M50 6 A44 44 0 0 1 50 94 Z" fill="#F2ECE1" />
                          </svg>
                        </span>
                        <span style={{ display: "flex", flexDirection: "column" }}>
                          <strong style={{ fontSize: "11px" }}>{"Halfmoon Coffee"}</strong>
                          <span style={{ fontSize: "9px", color: "#5A6178" }}>{"Promoted"}</span>
                        </span>
                      </div>
                      <div style={{ padding: "0 12px 8px", fontSize: "10.5px", lineHeight: "1.4" }}>
                        {"Office coffee that people actually like. Monthly beans for teams of 10 to 200."}
                      </div>
                      <div style={{ aspectRatio: "1.6" }}>
                        <div
                          style={{
                            width: "100%",
                            height: "100%",
                            background: "#C99A4E",
                            padding: "16px",
                            boxSizing: "border-box",
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "space-between",
                            color: "#1C1F1B",
                          }}
                        >
                          <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "7px", letterSpacing: "0.14em" }}>
                            {"MEET THE TEAM"}
                          </span>
                          <span
                            style={{
                              fontFamily: "var(--font-inter-tight), sans-serif",
                              fontWeight: "700",
                              fontSize: "22px",
                              lineHeight: "0.95",
                              letterSpacing: "-0.04em",
                            }}
                          >
                            {"Riya roasts"}
                            <br />
                            {"every Friday."}
                          </span>
                        </div>
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "9px 12px 0" }}>
                        <strong style={{ fontSize: "11px" }}>{"Coffee for your office"}</strong>
                        <span
                          style={{
                            fontSize: "10px",
                            fontWeight: "600",
                            color: "#0A66C2",
                            border: "1px solid #0A66C2",
                            borderRadius: "999px",
                            padding: "5px 10px",
                          }}
                        >
                          {"Learn more"}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <div style={{ position: "absolute", inset: "0", opacity: v.eng.o7, transition: "opacity .5s" }}>
                  <div
                    style={{
                      position: "absolute",
                      inset: "0",
                      background: "#EFEAE2",
                      paddingTop: "22px",
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        padding: "10px 12px",
                        background: "#075E54",
                        color: "#FFFFFF",
                      }}
                    >
                      <span
                        style={{
                          width: "26px",
                          height: "26px",
                          borderRadius: "13px",
                          background: "#F2ECE1",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flex: "none",
                        }}
                      >
                        <svg viewBox="0 0 100 100" width="15" height="15" aria-hidden="true" style={{ display: "block", flex: "none" }}>
                          <circle cx="50" cy="50" r="44" fill="none" stroke="#1C1F1B" strokeWidth="7" />
                          <path d="M50 6 A44 44 0 0 1 50 94 Z" fill="#1C1F1B" />
                        </svg>
                      </span>
                      <strong style={{ fontSize: "12px" }}>{"Halfmoon Coffee"}</strong>
                    </div>
                    <div style={{ padding: "12px", display: "flex", flexDirection: "column", gap: "8px", fontSize: "11px" }}>
                      <span style={{ alignSelf: "flex-end", background: "#D9FDD3", borderRadius: "8px 8px 2px 8px", padding: "7px 9px" }}>
                        {"Hi! I saw your ad. Do you have Coorg Washed?"}
                      </span>
                      <span style={{ alignSelf: "flex-start", background: "#FFFFFF", borderRadius: "8px 8px 8px 2px", padding: "7px 9px" }}>
                        {"Yes, roasted this Friday. 250 g or 1 kg?"}
                      </span>
                      <span
                        style={{
                          alignSelf: "center",
                          fontSize: "9px",
                          color: "#5A6178",
                          background: "#FFFFFF",
                          borderRadius: "6px",
                          padding: "3px 7px",
                        }}
                      >
                        {"Started from a click-to-WhatsApp ad"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <section aria-label="Where your ads can run" style={{ paddingTop: "56px" }}>
        {" "}
        <p style={{ margin: "0 0 18px", textAlign: "center", fontSize: "14px", color: "#5A6178" }}>{"Where your ads can run"}</p>{" "}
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
                  src="/design/059840289720.svg"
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
                  {"Meta Ads"}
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
                  src="/design/a7ba5eab3082.svg"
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
                  {"Instagram"}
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
                  src="/design/3bac409d851a.svg"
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
                  {"Facebook"}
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
                  src="/design/af77bffd8273.svg"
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
                  {"YouTube"}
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
                  src="/design/c55a5b0ee47a.svg"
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
                  {"Google Ads"}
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
                <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#C9D5FF", flex: "none" }} />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"LinkedIn"}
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
                  src="/design/df8486cf344a.svg"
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
                  {"Click to WhatsApp"}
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
                  src="/design/4ee5b18dbe22.svg"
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
                  {"Pinterest"}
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
                  src="/design/681526694bb1.svg"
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
                  {"Snapchat"}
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
                  src="/design/19e69bbc2661.svg"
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
                  {"X"}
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
                  src="/design/d2d12f5b7903.svg"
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
                  {"Threads"}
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
                  src="/design/059840289720.svg"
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
                  {"Meta Ads"}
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
                  src="/design/a7ba5eab3082.svg"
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
                  {"Instagram"}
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
                  src="/design/3bac409d851a.svg"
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
                  {"Facebook"}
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
                  src="/design/af77bffd8273.svg"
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
                  {"YouTube"}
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
                  src="/design/c55a5b0ee47a.svg"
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
                  {"Google Ads"}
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
                <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#C9D5FF", flex: "none" }} />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"LinkedIn"}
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
                  src="/design/df8486cf344a.svg"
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
                  {"Click to WhatsApp"}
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
                  src="/design/4ee5b18dbe22.svg"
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
                  {"Pinterest"}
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
                  src="/design/681526694bb1.svg"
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
                  {"Snapchat"}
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
                  src="/design/19e69bbc2661.svg"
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
                  {"X"}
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
                  src="/design/d2d12f5b7903.svg"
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
                  {"Threads"}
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
                  src="/design/059840289720.svg"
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
                  {"Meta Ads"}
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
                  src="/design/a7ba5eab3082.svg"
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
                  {"Instagram"}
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
                  src="/design/3bac409d851a.svg"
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
                  {"Facebook"}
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
                  src="/design/af77bffd8273.svg"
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
                  {"YouTube"}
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
                  src="/design/c55a5b0ee47a.svg"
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
                  {"Google Ads"}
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
                <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#C9D5FF", flex: "none" }} />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"LinkedIn"}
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
                  src="/design/df8486cf344a.svg"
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
                  {"Click to WhatsApp"}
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
                  src="/design/4ee5b18dbe22.svg"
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
                  {"Pinterest"}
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
                  src="/design/681526694bb1.svg"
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
                  {"Snapchat"}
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
                  src="/design/19e69bbc2661.svg"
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
                  {"X"}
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
                  src="/design/d2d12f5b7903.svg"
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
                  {"Threads"}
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
                  src="/design/059840289720.svg"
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
                  {"Meta Ads"}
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
                  src="/design/a7ba5eab3082.svg"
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
                  {"Instagram"}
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
                  src="/design/3bac409d851a.svg"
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
                  {"Facebook"}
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
                  src="/design/af77bffd8273.svg"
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
                  {"YouTube"}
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
                  src="/design/c55a5b0ee47a.svg"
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
                  {"Google Ads"}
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
                <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#C9D5FF", flex: "none" }} />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"LinkedIn"}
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
                  src="/design/df8486cf344a.svg"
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
                  {"Click to WhatsApp"}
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
                  src="/design/4ee5b18dbe22.svg"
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
                  {"Pinterest"}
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
                  src="/design/681526694bb1.svg"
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
                  {"Snapchat"}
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
                  src="/design/19e69bbc2661.svg"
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
                  {"X"}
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
                  src="/design/d2d12f5b7903.svg"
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
                  {"Threads"}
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
            {"WHAT’S INCLUDED"}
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
            {"Everything a campaign needs to pay off."}
          </h2>
          <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.6", color: "#5A6178" }}>
            {"Targeting, creative, tracking and budget, set up properly and checked every week."}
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
              <div style={{ width: "100%", display: "grid", gridTemplateColumns: "140px 1fr", gap: "18px", alignItems: "center" }}>
                <span style={{ position: "relative", width: "140px", height: "140px" }}>
                  <span
                    style={{
                      position: "absolute",
                      left: "50%",
                      top: "50%",
                      width: "140px",
                      height: "140px",
                      margin: "-70px 0 0 -70px",
                      borderRadius: "50%",
                      border: "1px solid #E4E8F1",
                      background: "#FBFCFE",
                    }}
                  />
                  <span
                    style={{
                      position: "absolute",
                      left: "50%",
                      top: "50%",
                      width: "96px",
                      height: "96px",
                      margin: "-48px 0 0 -48px",
                      borderRadius: "50%",
                      border: "1px solid #C9D5FF",
                      background: "#F4F7FF",
                    }}
                  />
                  <span
                    style={{
                      position: "absolute",
                      left: "50%",
                      top: "50%",
                      width: "52px",
                      height: "52px",
                      margin: "-26px 0 0 -26px",
                      borderRadius: "50%",
                      border: "1px solid #1F4FE0",
                      background: "#EEF2FE",
                    }}
                  />
                  <span
                    style={{
                      position: "absolute",
                      left: "50%",
                      top: "50%",
                      transform: "translate(-50%, -50%)",
                      fontFamily: "var(--font-jetbrains), monospace",
                      fontSize: "10px",
                      color: "#1F4FE0",
                    }}
                  >
                    {"[XX]K"}
                  </span>
                </span>
                <span style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                  <span
                    style={{
                      fontSize: "12px",
                      padding: "6px 10px",
                      borderRadius: "999px",
                      background: "#1F4FE0",
                      color: "#FFFFFF",
                      border: "1px solid #1F4FE0",
                    }}
                  >
                    {"Delhi NCR"}
                  </span>
                  <span
                    style={{
                      fontSize: "12px",
                      padding: "6px 10px",
                      borderRadius: "999px",
                      background: "#F4F6FB",
                      color: "#0A0D1A",
                      border: "1px solid #E4E8F1",
                    }}
                  >
                    {"Age 24–45"}
                  </span>
                  <span
                    style={{
                      fontSize: "12px",
                      padding: "6px 10px",
                      borderRadius: "999px",
                      background: "#F4F6FB",
                      color: "#0A0D1A",
                      border: "1px solid #E4E8F1",
                    }}
                  >
                    {"Coffee lovers"}
                  </span>
                  <span
                    style={{
                      fontSize: "12px",
                      padding: "6px 10px",
                      borderRadius: "999px",
                      background: "#F4F6FB",
                      color: "#0A0D1A",
                      border: "1px solid #E4E8F1",
                    }}
                  >
                    {"Visited site"}
                  </span>
                  <span
                    style={{
                      fontSize: "12px",
                      padding: "6px 10px",
                      borderRadius: "999px",
                      background: "#F4F6FB",
                      color: "#0A0D1A",
                      border: "1px solid #E4E8F1",
                    }}
                  >
                    {"Cafés & offices"}
                  </span>
                  <span
                    style={{
                      fontSize: "12px",
                      padding: "6px 10px",
                      borderRadius: "999px",
                      background: "#F4F6FB",
                      color: "#0A0D1A",
                      border: "1px solid #E4E8F1",
                    }}
                  >
                    {"Lookalike 1%"}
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
                {"Audience targeting"}
              </h3>
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A6178" }}>
                {"Built from your area, your buyers and the people who already visited your site."}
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
              <div style={{ display: "flex", gap: "10px", width: "100%", alignItems: "flex-end" }}>
                <div style={{ flex: "none", border: "1px solid rgba(28,31,27,0.08)" }}>
                  <div style={{ width: "100px", height: "100px", overflow: "hidden", position: "relative", flex: "none" }}>
                    <div
                      style={{
                        position: "absolute",
                        left: "50%",
                        top: "50%",
                        width: "200px",
                        height: "200px",
                        transform: "translate(-50%, -50%) scale(0.500)",
                      }}
                    >
                      <div
                        style={{
                          width: "100%",
                          height: "100%",
                          background: "#FBF8F2",
                          padding: "16px",
                          boxSizing: "border-box",
                          display: "flex",
                          flexDirection: "column",
                          justifyContent: "space-between",
                        }}
                      >
                        <span style={{ display: "flex", justifyContent: "space-between" }}>
                          <svg viewBox="0 0 100 100" width="14" height="14" aria-hidden="true" style={{ display: "block", flex: "none" }}>
                            <circle cx="50" cy="50" r="44" fill="none" stroke="#1C1F1B" strokeWidth="7" />
                            <path d="M50 6 A44 44 0 0 1 50 94 Z" fill="#1C1F1B" />
                          </svg>
                          <span
                            style={{
                              fontFamily: "var(--font-jetbrains), monospace",
                              fontSize: "7px",
                              letterSpacing: "0.12em",
                              color: "#6B6457",
                            }}
                          >
                            {"ROAST NO. 14"}
                          </span>
                        </span>
                        <span
                          style={{
                            fontFamily: "var(--font-inter-tight), sans-serif",
                            fontWeight: "700",
                            fontSize: "30px",
                            lineHeight: "0.92",
                            letterSpacing: "-0.045em",
                            color: "#1C1F1B",
                          }}
                        >
                          {"Coorg,"}
                          <br />
                          {"washed."}
                        </span>
                        <span style={{ fontSize: "8px", color: "#B5502B", fontWeight: "600" }}>{"Out Friday →"}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div style={{ flex: "none", border: "1px solid rgba(28,31,27,0.08)" }}>
                  <div style={{ width: "64px", height: "114px", overflow: "hidden", position: "relative", flex: "none" }}>
                    <div
                      style={{
                        position: "absolute",
                        left: "50%",
                        top: "50%",
                        width: "200px",
                        height: "356px",
                        transform: "translate(-50%, -50%) scale(0.320)",
                      }}
                    >
                      <div
                        style={{
                          width: "100%",
                          height: "100%",
                          background: "#B5502B",
                          padding: "16px",
                          boxSizing: "border-box",
                          display: "flex",
                          flexDirection: "column",
                          justifyContent: "flex-end",
                          color: "#F2ECE1",
                        }}
                      >
                        <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "7px", letterSpacing: "0.14em" }}>
                          {"BREW GUIDE · 01"}
                        </span>
                        <span
                          style={{
                            fontFamily: "var(--font-inter-tight), sans-serif",
                            fontWeight: "700",
                            fontSize: "24px",
                            lineHeight: "0.95",
                            letterSpacing: "-0.04em",
                          }}
                        >
                          {"Pour-over"}
                          <br />
                          {"in 4 steps."}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <div style={{ flex: "none", border: "1px solid rgba(28,31,27,0.08)" }}>
                  <div style={{ width: "124px", height: "70px", overflow: "hidden", position: "relative", flex: "none" }}>
                    <div
                      style={{
                        position: "absolute",
                        left: "50%",
                        top: "50%",
                        width: "354px",
                        height: "200px",
                        transform: "translate(-50%, -50%) scale(0.350)",
                      }}
                    >
                      <div style={{ width: "100%", height: "100%", background: "#1C1F1B", position: "relative", overflow: "hidden" }}>
                        <span style={{ position: "absolute", right: "-40px", top: "-10px" }}>
                          <svg viewBox="0 0 100 100" width="170" height="170" aria-hidden="true" style={{ display: "block", flex: "none" }}>
                            <circle cx="50" cy="50" r="44" fill="none" stroke="#B5502B" strokeWidth="7" />
                            <path d="M50 6 A44 44 0 0 1 50 94 Z" fill="#B5502B" />
                          </svg>
                        </span>
                        <span
                          style={{
                            position: "absolute",
                            left: "14px",
                            bottom: "14px",
                            fontFamily: "var(--font-inter-tight), sans-serif",
                            fontWeight: "700",
                            fontSize: "22px",
                            lineHeight: "0.95",
                            letterSpacing: "-0.04em",
                            color: "#F2ECE1",
                          }}
                        >
                          {"Open late"}
                          <br />
                          {"this Saturday."}
                        </span>
                      </div>
                    </div>
                  </div>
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
                {"Ad creative"}
              </h3>
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A6178" }}>
                {"Images, stories and short videos designed for each placement."}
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
              <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "7px" }}>
                <span
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    fontSize: "12.5px",
                    padding: "7px 10px",
                    borderRadius: "10px",
                    background: "#F8F9FC",
                    border: "1px solid #E4E8F1",
                  }}
                >
                  <span
                    style={{
                      width: "18px",
                      height: "18px",
                      borderRadius: "50%",
                      background: "#E8F7F2",
                      color: "#0F8F74",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "11px",
                      fontWeight: "700",
                    }}
                  >
                    {"✓"}
                  </span>
                  {"Meta Pixel and Conversions API"}
                </span>
                <span
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    fontSize: "12.5px",
                    padding: "7px 10px",
                    borderRadius: "10px",
                    background: "#F8F9FC",
                    border: "1px solid #E4E8F1",
                  }}
                >
                  <span
                    style={{
                      width: "18px",
                      height: "18px",
                      borderRadius: "50%",
                      background: "#E8F7F2",
                      color: "#0F8F74",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "11px",
                      fontWeight: "700",
                    }}
                  >
                    {"✓"}
                  </span>
                  {"Google tag"}
                </span>
                <span
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    fontSize: "12.5px",
                    padding: "7px 10px",
                    borderRadius: "10px",
                    background: "#F8F9FC",
                    border: "1px solid #E4E8F1",
                  }}
                >
                  <span
                    style={{
                      width: "18px",
                      height: "18px",
                      borderRadius: "50%",
                      background: "#E8F7F2",
                      color: "#0F8F74",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "11px",
                      fontWeight: "700",
                    }}
                  >
                    {"✓"}
                  </span>
                  {"Calls and WhatsApp clicks"}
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
                {"Tracking set up"}
              </h3>
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A6178" }}>
                {"Every lead, call and WhatsApp click counted."}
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
              <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "12px" }}>
                <span style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", color: "#5A6178" }}>
                  {"Daily budget"}
                  <strong style={{ color: "#0A0D1A" }}>{"₹[X,XXX]"}</strong>
                </span>
                <span style={{ position: "relative", height: "6px", borderRadius: "3px", background: "#E4E8F1" }}>
                  <span
                    style={{
                      position: "absolute",
                      left: "0",
                      top: "0",
                      bottom: "0",
                      width: "42%",
                      borderRadius: "3px",
                      background: "#1F4FE0",
                    }}
                  />
                  <span
                    style={{
                      position: "absolute",
                      left: "42%",
                      top: "50%",
                      width: "18px",
                      height: "18px",
                      margin: "-9px 0 0 -9px",
                      borderRadius: "50%",
                      background: "#FFFFFF",
                      border: "2px solid #1F4FE0",
                      boxSizing: "border-box",
                    }}
                  />
                </span>
                <span style={{ fontSize: "12px", color: "#5A6178" }}>{"You set the cap. We never go over it."}</span>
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
                {"Budget control"}
              </h3>
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A6178" }}>
                {"Daily caps you set, spent where results are."}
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
                  style={{
                    display: "grid",
                    gridTemplateColumns: "110px 1fr 64px",
                    gap: "10px",
                    alignItems: "center",
                    fontSize: "12.5px",
                    color: "#C9D0EC",
                  }}
                >
                  <span>{"Saw the ad"}</span>
                  <span
                    className="fx-m"
                    style={
                      {
                        "--i": "0",
                        height: "16px",
                        width: "100%",
                        borderRadius: "4px",
                        background: "rgba(143,169,255,0.55)",
                      } as CSSProperties
                    }
                  />
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "11px", color: "#FFFFFF", textAlign: "right" }}>
                    {"[XX,XXX]"}
                  </span>
                </span>
                <span
                  style={{
                    display: "grid",
                    gridTemplateColumns: "110px 1fr 64px",
                    gap: "10px",
                    alignItems: "center",
                    fontSize: "12.5px",
                    color: "#C9D0EC",
                  }}
                >
                  <span>{"Clicked"}</span>
                  <span
                    className="fx-m"
                    style={
                      {
                        "--i": "1",
                        height: "16px",
                        width: "62%",
                        borderRadius: "4px",
                        background: "rgba(143,169,255,0.45000000000000007)",
                      } as CSSProperties
                    }
                  />
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "11px", color: "#FFFFFF", textAlign: "right" }}>
                    {"[X,XXX]"}
                  </span>
                </span>
                <span
                  style={{
                    display: "grid",
                    gridTemplateColumns: "110px 1fr 64px",
                    gap: "10px",
                    alignItems: "center",
                    fontSize: "12.5px",
                    color: "#C9D0EC",
                  }}
                >
                  <span>{"Became a lead"}</span>
                  <span
                    className="fx-m"
                    style={
                      {
                        "--i": "2",
                        height: "16px",
                        width: "34%",
                        borderRadius: "4px",
                        background: "rgba(143,169,255,0.35000000000000003)",
                      } as CSSProperties
                    }
                  />
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "11px", color: "#FFFFFF", textAlign: "right" }}>
                    {"[XXX]"}
                  </span>
                </span>
                <span
                  style={{
                    display: "grid",
                    gridTemplateColumns: "110px 1fr 64px",
                    gap: "10px",
                    alignItems: "center",
                    fontSize: "12.5px",
                    color: "#C9D0EC",
                  }}
                >
                  <span>{"Bought"}</span>
                  <span
                    className="fx-m"
                    style={{ "--i": "3", height: "16px", width: "16%", borderRadius: "4px", background: "#22D3EE" } as CSSProperties}
                  />
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "11px", color: "#FFFFFF", textAlign: "right" }}>
                    {"[XX]"}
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
                {"A full funnel"}
              </h3>
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#A3ABCF" }}>
                {"From people who’ve never heard of you to people ready to buy."}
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
              <div style={{ width: "100%", display: "flex", alignItems: "center", gap: "10px" }}>
                <span
                  style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", flex: "1", textAlign: "center" }}
                >
                  <span
                    style={{
                      width: "44px",
                      height: "44px",
                      borderRadius: "50%",
                      background: "#EEF2FE",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="20"
                      height="20"
                      fill="none"
                      stroke="#1F4FE0"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none" }}
                    >
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path d="M3 9h18M7 7h.01" />
                    </svg>
                  </span>
                  <span style={{ fontSize: "11px", color: "#5A6178", lineHeight: "1.3" }}>{"Visits your site"}</span>
                </span>
                <span style={{ color: "#8A90A6" }}>{"→"}</span>
                <span
                  style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", flex: "1", textAlign: "center" }}
                >
                  <span
                    style={{
                      width: "44px",
                      height: "44px",
                      borderRadius: "50%",
                      background: "#FFF4E5",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="20"
                      height="20"
                      fill="none"
                      stroke="#C46A00"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ flex: "none" }}
                    >
                      <path d="M3 8l9-5 9 5v8l-9 5-9-5z" />
                      <path d="M3 8l9 5 9-5M12 13v8" />
                    </svg>
                  </span>
                  <span style={{ fontSize: "11px", color: "#5A6178", lineHeight: "1.3" }}>{"Leaves the cart"}</span>
                </span>
                <span style={{ color: "#8A90A6" }}>{"→"}</span>
                <span
                  style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", flex: "1", textAlign: "center" }}
                >
                  <span
                    style={{
                      width: "44px",
                      height: "44px",
                      borderRadius: "50%",
                      background: "#E8F7F2",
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
                  <span style={{ fontSize: "11px", color: "#5A6178", lineHeight: "1.3" }}>{"Sees a reminder"}</span>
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
                {"Retargeting"}
              </h3>
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A6178" }}>
                {"Gentle reminders for people who looked but didn’t buy."}
              </span>
            </div>{" "}
          </div>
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
                {"WHAT WE MEASURE"}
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
                {"Not "}
                <span className="pr-m">
                  <span className="strike pr-s">{"likes"}</span>
                </span>
                {"."}
                <br />
                {"Leads and sales."}
              </h2>{" "}
            </div>{" "}
            <p className="pr-d" style={{ margin: "0", maxWidth: "360px", fontSize: "17px", lineHeight: "1.6" }}>
              {"Likes are nice. They don’t pay rent. Every report starts with what the ads brought in, and what each lead cost you."}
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
                gap: "8px",
              }}
            >
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.12em", color: "#6E79AA" }}>
                {"WHAT OTHERS REPORT"}
              </span>
              <ul style={{ listStyle: "none", margin: "8px 0 0", padding: "0" }}>
                <li style={{ display: "flex", alignItems: "center", gap: "14px", padding: "15px 0", borderTop: "1px solid #1E2748" }}>
                  <span
                    aria-hidden="true"
                    style={{
                      width: "26px",
                      height: "26px",
                      flex: "none",
                      borderRadius: "50%",
                      border: "1px solid #3A4470",
                      color: "#6E79AA",
                      fontSize: "12px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {"✕"}
                  </span>
                  <span className="fk" style={{ "--d": "0.6s", position: "relative", fontSize: "19px", color: "#8F98C2" } as CSSProperties}>
                    {"Likes"}
                  </span>
                </li>
                <li style={{ display: "flex", alignItems: "center", gap: "14px", padding: "15px 0", borderTop: "1px solid #1E2748" }}>
                  <span
                    aria-hidden="true"
                    style={{
                      width: "26px",
                      height: "26px",
                      flex: "none",
                      borderRadius: "50%",
                      border: "1px solid #3A4470",
                      color: "#6E79AA",
                      fontSize: "12px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {"✕"}
                  </span>
                  <span
                    className="fk"
                    style={{ "--d": "0.85s", position: "relative", fontSize: "19px", color: "#8F98C2" } as CSSProperties}
                  >
                    {"Followers"}
                  </span>
                </li>
                <li style={{ display: "flex", alignItems: "center", gap: "14px", padding: "15px 0", borderTop: "1px solid #1E2748" }}>
                  <span
                    aria-hidden="true"
                    style={{
                      width: "26px",
                      height: "26px",
                      flex: "none",
                      borderRadius: "50%",
                      border: "1px solid #3A4470",
                      color: "#6E79AA",
                      fontSize: "12px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {"✕"}
                  </span>
                  <span className="fk" style={{ "--d": "1.1s", position: "relative", fontSize: "19px", color: "#8F98C2" } as CSSProperties}>
                    {"Boosted posts with no goal"}
                  </span>
                </li>
                <li style={{ display: "flex", alignItems: "center", gap: "14px", padding: "15px 0", borderTop: "1px solid #1E2748" }}>
                  <span
                    aria-hidden="true"
                    style={{
                      width: "26px",
                      height: "26px",
                      flex: "none",
                      borderRadius: "50%",
                      border: "1px solid #3A4470",
                      color: "#6E79AA",
                      fontSize: "12px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {"✕"}
                  </span>
                  <span
                    className="fk"
                    style={{ "--d": "1.35s", position: "relative", fontSize: "19px", color: "#8F98C2" } as CSSProperties}
                  >
                    {"Impressions on their own"}
                  </span>
                </li>
              </ul>
            </div>{" "}
            <div
              className="aft"
              style={{
                background: "linear-gradient(180deg, #121A3F, #0D1330)",
                border: "1px solid #2A3570",
                borderRadius: "28px",
                padding: "28px",
                display: "flex",
                flexDirection: "column",
                gap: "6px",
                boxShadow: "0 40px 100px rgba(31,79,224,0.25)",
              }}
            >
              <span style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                <span
                  style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.12em", color: "#8FA9FF" }}
                >
                  {"WHAT WE REPORT"}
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
              </span>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  padding: "14px 0",
                  borderTop: "1px solid #222B52",
                }}
              >
                <span style={{ fontSize: "16px", color: "#C9D0EC" }}>{"Leads"}</span>
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "26px",
                    letterSpacing: "-0.02em",
                    color: "#FFFFFF",
                  }}
                >
                  {"[XXX]"}
                </span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  padding: "14px 0",
                  borderTop: "1px solid #222B52",
                }}
              >
                <span style={{ fontSize: "16px", color: "#C9D0EC" }}>{"Cost per lead"}</span>
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "26px",
                    letterSpacing: "-0.02em",
                    color: "#FFFFFF",
                  }}
                >
                  {"₹[XX]"}
                </span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  padding: "14px 0",
                  borderTop: "1px solid #222B52",
                }}
              >
                <span style={{ fontSize: "16px", color: "#C9D0EC" }}>{"Sales from ads"}</span>
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "26px",
                    letterSpacing: "-0.02em",
                    color: "#FFFFFF",
                  }}
                >
                  {"[XX]"}
                </span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  padding: "14px 0",
                  borderTop: "1px solid #222B52",
                }}
              >
                <span style={{ fontSize: "16px", color: "#C9D0EC" }}>{"Return on ad spend"}</span>
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "26px",
                    letterSpacing: "-0.02em",
                    color: "#FFFFFF",
                  }}
                >
                  {"[X.X]×"}
                </span>
              </div>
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
              {"From goal to results in five stages."}
            </h2>
          </div>{" "}
          <p style={{ margin: "0", maxWidth: "360px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
            {"Our ten-step process, grouped so it’s easy to follow. The last two stages repeat every month."}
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
              d="M 118.0 110 C 193.5 38, 278.5 38, 354.0 110 C 429.5 182, 514.5 182, 590.0 110 C 665.5 38, 750.5 38, 826.0 110 C 901.5 182, 986.5 182, 1062.0 110"
              fill="none"
              stroke="#C9D5FF"
              strokeWidth="3"
              strokeDasharray="2 10"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />{" "}
            <path
              className="hw-fill"
              d="M 118.0 110 C 193.5 38, 278.5 38, 354.0 110 C 429.5 182, 514.5 182, 590.0 110 C 665.5 38, 750.5 38, 826.0 110 C 901.5 182, 986.5 182, 1062.0 110"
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
          <span className="hw-node on done" style={{ left: "10.000%" }}>
            <b>{"01"}</b>
          </span>
          <span className="hw-node" style={{ left: "30.000%" }}>
            <b>{"02"}</b>
          </span>
          <span className="hw-node" style={{ left: "50.000%" }}>
            <b>{"03"}</b>
          </span>
          <span className="hw-node" style={{ left: "70.000%" }}>
            <b>{"04"}</b>
          </span>
          <span className="hw-node" style={{ left: "90.000%" }}>
            <b>{"05"}</b>
          </span>{" "}
        </div>{" "}
        <div className="hw-grid" style={{ display: "grid", gridTemplateColumns: "repeat(5, minmax(0, 1fr))", gap: "12px" }}>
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
              {"Goals and audience"}
            </span>{" "}
            <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>
              {"What you want, and exactly who should see it."}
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
              {"Platforms and creative"}
            </span>{" "}
            <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>{"Where to run, and the ads to run there."}</span>{" "}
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
              {"Budget and launch"}
            </span>{" "}
            <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>
              {"Caps set, tracking checked, campaigns live."}
            </span>{" "}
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
              {"Watch and improve"}
            </span>{" "}
            <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>{"Weekly changes to what’s working."}</span>{" "}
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
              {"Report and refine"}
            </span>{" "}
            <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>{"A plain monthly report and next steps."}</span>{" "}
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
              {"A management fee. Ad spend goes to the platforms."}
            </h2>
          </div>{" "}
          <p style={{ margin: "0", maxWidth: "360px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
            {"You pay Meta or Google directly for the ads. Our fee is fixed, quoted upfront."}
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
                  src="/design/059840289720.svg"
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
                {"Starter"}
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
                {"₹[XX,000]/mo"}
              </span>
              <span style={{ fontSize: "13px", color: "#5A6178" }}>{"Management fee · GST included"}</span>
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
                {"Instagram and Facebook ads"}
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
                {"Up to [X] ad creatives a month"}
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
                {"Pixel and lead tracking"}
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
                {"Monthly report"}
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
                  src="/design/059840289720.svg"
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
                  src="/design/c55a5b0ee47a.svg"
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
                  src="/design/af77bffd8273.svg"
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
                {"Growth"}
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
              <span style={{ fontSize: "13px", color: "#A3ABCF" }}>{"Management fee · GST included"}</span>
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
                {"Meta, Google and YouTube ads"}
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
                {"Fresh creatives every month"}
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
                {"Retargeting and lookalikes"}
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
                {"Weekly check-ins"}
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
              {"KEEP PAGES ACTIVE"}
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
              {"Ads work better on a page that’s alive."}
            </span>{" "}
            <span style={{ fontSize: "15px", lineHeight: "1.6", color: "#5A6178" }}>
              {"Pair ads with regular posts, so people who click see a brand they can trust."}
            </span>{" "}
            <div style={{ flex: "1", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "120px" }}>
              <span style={{ display: "flex", gap: "10px" }}>
                <img
                  src="/design/a7ba5eab3082.svg"
                  alt=""
                  width="30"
                  height="30"
                  style={{ width: "30px", height: "30px", display: "block", flex: "none" }}
                />
                <img
                  src="/design/3bac409d851a.svg"
                  alt=""
                  width="30"
                  height="30"
                  style={{ width: "30px", height: "30px", display: "block", flex: "none" }}
                />
                <img
                  src="/design/d2d12f5b7903.svg"
                  alt=""
                  width="30"
                  height="30"
                  style={{ width: "30px", height: "30px", display: "block", flex: "none" }}
                />
                <img
                  src="/design/059840289720.svg"
                  alt=""
                  width="30"
                  height="30"
                  style={{ width: "30px", height: "30px", display: "block", flex: "none" }}
                />
              </span>
            </div>{" "}
            <Link
              href="/services/social-media-management"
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
              {"Social media management "}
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
                    {"Your call."}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "24px",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {"How much should I spend on ads?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"It depends on your goals and city. We’ll suggest a starting budget on our first call, and you set the cap."}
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
                    {"Who owns the ad account?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"You do. The ad accounts, pixel and data stay in your name."}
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
                    {"Days."}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "24px",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {"How soon will I see results?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"First leads often come within days. The best results come after a few weeks of testing and changes."}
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
                    {"Do you make the ads?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"Yes. Images, stories and short videos, designed for each placement."}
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
                    {"No."}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "24px",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {"Is there a long contract?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"No. Plans run month to month."}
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
                    {"Monthly."}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "24px",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {"How will I know it’s working?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"A plain monthly report: spend, leads, cost per lead and sales, plus what we’ll change next."}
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
              {"Tell us what you sell and where. We’ll suggest a budget and send a free ad plan."}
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
              <select name="service" defaultValue={"Social media marketing"}>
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
