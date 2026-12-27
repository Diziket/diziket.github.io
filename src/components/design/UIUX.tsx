"use client";
// Generated from the design export (UIUX). Edit the copy here; layout and styles come from the design.
/* eslint-disable @typescript-eslint/no-explicit-any, @next/next/no-img-element */
import { type CSSProperties } from "react";
import Link from "next/link";
import { useDC } from "./dc";
import { Component } from "./UIUX.logic";
import "./UIUX.css";

export function UIUXPage() {
  const { prRef, hwRef, ...v }: any = useDC(Component);
  return (
    <div
      className="dz dz-uiux"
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
            {"UI/UX DESIGN · NEW DELHI"}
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
            {"Screens people "}
            <span style={{ color: "#1F4FE0" }}>{"get"}</span>
            {" at the first tap."}
          </h1>{" "}
          <p className="up d2" style={{ margin: "0", maxWidth: "520px", fontSize: "19px", lineHeight: "1.6", color: "#5A6178" }}>
            {
              "Research, flows, wireframes, visual design and testing with real users, for apps, websites and dashboards. Delivered in Figma, ready to build."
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
              {"How we design"}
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
                  src="/design/d0fdda97295f.svg"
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
                  src="/design/90ef12358c80.svg"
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
                  src="/design/04d4d3cac613.svg"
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
                  src="/design/e07d171ca147.svg"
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
                  src="/design/6a1b5225a3ac.svg"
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
                  src="/design/e99989b1fc55.svg"
                  alt=""
                  width="18"
                  height="18"
                  style={{ width: "18px", height: "18px", display: "block", flex: "none" }}
                />
              </span>
            </span>
            <span style={{ fontSize: "14px", color: "#5A6178" }}>{"Designed, tested and handed off properly"}</span>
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
              <span style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <img
                  src="/design/d0fdda97295f.svg"
                  alt=""
                  width="18"
                  height="18"
                  style={{ width: "18px", height: "18px", display: "block", flex: "none" }}
                />
                <span style={{ fontSize: "13px", fontWeight: "600" }}>{"Halfmoon app · Redesign"}</span>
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
                {"Sample project"}
              </span>
            </div>{" "}
            <div
              style={{
                position: "relative",
                height: "340px",
                backgroundColor: "#F3F4F8",
                backgroundImage: "radial-gradient(#DADFEA 1px, transparent 1.2px)",
                backgroundSize: "16px 16px",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: "0",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  opacity: v.eng.o0,
                  transform: `translateY(${v.eng.t0}px) scale(calc(1 - ${v.eng.t0} * 0.004))`,
                  transition: "opacity .5s, transform .5s",
                }}
              >
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 92px)", gap: "12px" }}>
                  <span
                    style={{
                      width: "92px",
                      height: "72px",
                      padding: "8px",
                      boxSizing: "border-box",
                      background: "#FFE58F",
                      fontSize: "10px",
                      lineHeight: "1.3",
                      color: "#2B2B2B",
                      transform: "rotate(-3deg)",
                      boxShadow: "0 6px 14px rgba(0,0,0,0.08)",
                    }}
                  >
                    {"“I just want my usual, fast.”"}
                  </span>
                  <span
                    style={{
                      width: "92px",
                      height: "72px",
                      padding: "8px",
                      boxSizing: "border-box",
                      background: "#FFD6E0",
                      fontSize: "10px",
                      lineHeight: "1.3",
                      color: "#2B2B2B",
                      transform: "rotate(2deg)",
                      boxShadow: "0 6px 14px rgba(0,0,0,0.08)",
                    }}
                  >
                    {"Queue at 9 AM is 15 min"}
                  </span>
                  <span
                    style={{
                      width: "92px",
                      height: "72px",
                      padding: "8px",
                      boxSizing: "border-box",
                      background: "#C8F2DC",
                      fontSize: "10px",
                      lineHeight: "1.3",
                      color: "#2B2B2B",
                      transform: "rotate(-1deg)",
                      boxShadow: "0 6px 14px rgba(0,0,0,0.08)",
                    }}
                  >
                    {"Pays by UPI, always"}
                  </span>
                  <span
                    style={{
                      width: "92px",
                      height: "72px",
                      padding: "8px",
                      boxSizing: "border-box",
                      background: "#D6E4FF",
                      fontSize: "10px",
                      lineHeight: "1.3",
                      color: "#2B2B2B",
                      transform: "rotate(3deg)",
                      boxShadow: "0 6px 14px rgba(0,0,0,0.08)",
                    }}
                  >
                    {"Forgets loyalty card"}
                  </span>
                  <span
                    style={{
                      width: "92px",
                      height: "72px",
                      padding: "8px",
                      boxSizing: "border-box",
                      background: "#FFE58F",
                      fontSize: "10px",
                      lineHeight: "1.3",
                      color: "#2B2B2B",
                      transform: "rotate(-2deg)",
                      boxShadow: "0 6px 14px rgba(0,0,0,0.08)",
                    }}
                  >
                    {"“Is the cold brew ready?”"}
                  </span>
                  <span
                    style={{
                      width: "92px",
                      height: "72px",
                      padding: "8px",
                      boxSizing: "border-box",
                      background: "#C8F2DC",
                      fontSize: "10px",
                      lineHeight: "1.3",
                      color: "#2B2B2B",
                      transform: "rotate(1deg)",
                      boxShadow: "0 6px 14px rgba(0,0,0,0.08)",
                    }}
                  >
                    {"Orders same thing 4×/week"}
                  </span>
                </div>
              </div>
              <div
                style={{
                  position: "absolute",
                  inset: "0",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  opacity: v.eng.o1,
                  transform: `translateY(${v.eng.t1}px) scale(calc(1 - ${v.eng.t1} * 0.004))`,
                  transition: "opacity .5s, transform .5s",
                }}
              >
                <div style={{ display: "flex", flexDirection: "column", gap: "14px", alignItems: "center" }}>
                  <span style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                    <span
                      style={{
                        padding: "8px 12px",
                        borderRadius: "8px",
                        border: "1.5px solid #0A0D1A",
                        background: "#FFFFFF",
                        fontSize: "11px",
                        fontWeight: "600",
                        color: "#0A0D1A",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {"Open app"}
                    </span>
                    <span style={{ color: "#8A90A6" }}>{"→"}</span>
                    <span
                      style={{
                        padding: "8px 12px",
                        borderRadius: "8px",
                        border: "1.5px solid #1F4FE0",
                        background: "#EEF2FE",
                        fontSize: "11px",
                        fontWeight: "600",
                        color: "#1F4FE0",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {"Repeat last order?"}
                    </span>
                  </span>
                  <span style={{ display: "flex", gap: "40px" }}>
                    <span style={{ color: "#8A90A6" }}>{"↓ yes"}</span>
                    <span style={{ color: "#8A90A6" }}>{"↓ no"}</span>
                  </span>
                  <span style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                    <span
                      style={{
                        padding: "8px 12px",
                        borderRadius: "8px",
                        border: "1.5px solid #0A0D1A",
                        background: "#FFFFFF",
                        fontSize: "11px",
                        fontWeight: "600",
                        color: "#0A0D1A",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {"Pay with UPI"}
                    </span>
                    <span style={{ width: "30px" }} />
                    <span
                      style={{
                        padding: "8px 12px",
                        borderRadius: "8px",
                        border: "1.5px solid #0A0D1A",
                        background: "#FFFFFF",
                        fontSize: "11px",
                        fontWeight: "600",
                        color: "#0A0D1A",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {"Menu"}
                    </span>
                  </span>
                  <span style={{ color: "#8A90A6" }}>{"↓"}</span>
                  <span
                    style={{
                      padding: "8px 12px",
                      borderRadius: "8px",
                      border: "1.5px solid #0F7A63",
                      background: "#E8F7F2",
                      fontSize: "11px",
                      fontWeight: "600",
                      color: "#0F7A63",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {"Ready in 8 min"}
                  </span>
                </div>
              </div>
              <div
                style={{
                  position: "absolute",
                  inset: "0",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  opacity: v.eng.o2,
                  transform: `translateY(${v.eng.t2}px) scale(calc(1 - ${v.eng.t2} * 0.004))`,
                  transition: "opacity .5s, transform .5s",
                }}
              >
                <div style={{ display: "flex", gap: "14px" }}>
                  <span
                    style={{
                      width: "130px",
                      height: "250px",
                      borderRadius: "18px",
                      border: "2px solid #C3CADB",
                      background: "#FFFFFF",
                      padding: "12px",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      gap: "8px",
                    }}
                  >
                    <span style={{ height: "10px", width: "50%", background: "#DCE1EC", borderRadius: "3px" }} />
                    <span style={{ height: "60px", background: "#EEF1F6", borderRadius: "8px", position: "relative" }}>
                      <span
                        style={{
                          position: "absolute",
                          inset: "0",
                          background:
                            "linear-gradient(to top right, transparent 49%, #DCE1EC 50%, transparent 51%), linear-gradient(to top left, transparent 49%, #DCE1EC 50%, transparent 51%)",
                        }}
                      />
                    </span>
                    <span style={{ height: "6px", background: "#DCE1EC", borderRadius: "3px" }} />
                    <span style={{ height: "6px", background: "#DCE1EC", borderRadius: "3px" }} />
                    <span style={{ height: "6px", background: "#DCE1EC", borderRadius: "3px" }} />
                    <span style={{ marginTop: "auto", height: "22px", background: "#C3CADB", borderRadius: "6px" }} />
                  </span>
                  <span
                    style={{
                      width: "130px",
                      height: "250px",
                      borderRadius: "18px",
                      border: "2px solid #C3CADB",
                      background: "#FFFFFF",
                      padding: "12px",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      gap: "8px",
                    }}
                  >
                    <span style={{ height: "10px", width: "50%", background: "#DCE1EC", borderRadius: "3px" }} />
                    <span style={{ height: "60px", background: "#EEF1F6", borderRadius: "8px", position: "relative" }}>
                      <span
                        style={{
                          position: "absolute",
                          inset: "0",
                          background:
                            "linear-gradient(to top right, transparent 49%, #DCE1EC 50%, transparent 51%), linear-gradient(to top left, transparent 49%, #DCE1EC 50%, transparent 51%)",
                        }}
                      />
                    </span>
                    <span style={{ height: "6px", background: "#DCE1EC", borderRadius: "3px" }} />
                    <span style={{ height: "6px", background: "#DCE1EC", borderRadius: "3px" }} />
                    <span style={{ height: "6px", background: "#DCE1EC", borderRadius: "3px" }} />
                    <span style={{ marginTop: "auto", height: "22px", background: "#C3CADB", borderRadius: "6px" }} />
                  </span>
                </div>
              </div>
              <div
                style={{
                  position: "absolute",
                  inset: "0",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  opacity: v.eng.o3,
                  transform: `translateY(${v.eng.t3}px) scale(calc(1 - ${v.eng.t3} * 0.004))`,
                  transition: "opacity .5s, transform .5s",
                }}
              >
                <div style={{ display: "flex", gap: "14px" }}>
                  <div
                    style={{
                      width: "140px",
                      height: "270px",
                      borderRadius: "20px",
                      background: "#0A0D1A",
                      padding: "5px",
                      boxSizing: "border-box",
                      boxShadow: "0 16px 34px rgba(10,13,26,0.2)",
                    }}
                  >
                    <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: "16px", overflow: "hidden" }}>
                      <div
                        style={{
                          position: "absolute",
                          left: "0",
                          top: "0",
                          width: "210px",
                          height: "390px",
                          transform: "scale(0.619)",
                          transformOrigin: "top left",
                        }}
                      >
                        <div
                          style={{
                            position: "absolute",
                            inset: "0",
                            background: "#FBF8F2",
                            display: "flex",
                            flexDirection: "column",
                            opacity: "1",
                            transition: "opacity .5s",
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                              padding: "10px 18px 4px",
                              fontSize: "9px",
                              fontWeight: "600",
                              color: "#1C1F1B",
                            }}
                          >
                            <span>{"9:41"}</span>
                            <span style={{ letterSpacing: "1px" }}>{"▴ ▮"}</span>
                          </div>
                          <div style={{ padding: "4px 12px", display: "flex", flexDirection: "column", gap: "9px" }}>
                            <span style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                              <svg
                                viewBox="0 0 100 100"
                                width="18"
                                height="18"
                                aria-hidden="true"
                                style={{ display: "block", flex: "none" }}
                              >
                                <circle cx="50" cy="50" r="44" fill="none" stroke="#1C1F1B" strokeWidth="7" />
                                <path d="M50 6 A44 44 0 0 1 50 94 Z" fill="#1C1F1B" />
                              </svg>
                              <span
                                style={{
                                  width: "20px",
                                  height: "20px",
                                  borderRadius: "50%",
                                  background: "#C99A4E",
                                  fontSize: "9px",
                                  fontWeight: "700",
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  color: "#1C1F1B",
                                }}
                              >
                                {"A"}
                              </span>
                            </span>{" "}
                            <span
                              style={{
                                fontFamily: "var(--font-inter-tight), sans-serif",
                                fontWeight: "700",
                                fontSize: "17px",
                                lineHeight: "1",
                                letterSpacing: "-0.03em",
                                color: "#1C1F1B",
                              }}
                            >
                              {"Good morning,"}
                              <br />
                              {"Aman."}
                            </span>{" "}
                            <div
                              style={{
                                background: "#1C1F1B",
                                borderRadius: "12px",
                                padding: "10px",
                                color: "#F2ECE1",
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                              }}
                            >
                              <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                                <span style={{ fontSize: "8px", color: "#C99A4E" }}>{"ORDER AHEAD"}</span>
                                <strong style={{ fontSize: "11px" }}>{"Skip the queue"}</strong>
                              </span>
                              <svg
                                viewBox="0 0 100 100"
                                width="26"
                                height="26"
                                aria-hidden="true"
                                style={{ display: "block", flex: "none" }}
                              >
                                <circle cx="50" cy="50" r="44" fill="none" stroke="#B5502B" strokeWidth="7" />
                                <path d="M50 6 A44 44 0 0 1 50 94 Z" fill="#B5502B" />
                              </svg>
                            </div>{" "}
                            <span style={{ display: "flex", gap: "5px" }}>
                              <span
                                style={{
                                  fontSize: "8px",
                                  padding: "4px 7px",
                                  borderRadius: "999px",
                                  background: "#1C1F1B",
                                  color: "#F2ECE1",
                                }}
                              >
                                {"Coffee"}
                              </span>
                              <span
                                style={{
                                  fontSize: "8px",
                                  padding: "4px 7px",
                                  borderRadius: "999px",
                                  background: "#EFE8DC",
                                  color: "#1C1F1B",
                                }}
                              >
                                {"Beans"}
                              </span>
                              <span
                                style={{
                                  fontSize: "8px",
                                  padding: "4px 7px",
                                  borderRadius: "999px",
                                  background: "#EFE8DC",
                                  color: "#1C1F1B",
                                }}
                              >
                                {"Bakes"}
                              </span>
                            </span>{" "}
                            <span style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px" }}>
                              <span style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                                <div style={{ width: "82px", height: "82px", overflow: "hidden", position: "relative", flex: "none" }}>
                                  <div
                                    style={{
                                      position: "absolute",
                                      left: "50%",
                                      top: "50%",
                                      width: "200px",
                                      height: "200px",
                                      transform: "translate(-50%, -50%) scale(0.410)",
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
                                        <svg
                                          viewBox="0 0 100 100"
                                          width="14"
                                          height="14"
                                          aria-hidden="true"
                                          style={{ display: "block", flex: "none" }}
                                        >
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
                                <strong style={{ fontSize: "9px", color: "#1C1F1B" }}>{"Flat white"}</strong>
                              </span>
                              <span style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                                <div style={{ width: "82px", height: "82px", overflow: "hidden", position: "relative", flex: "none" }}>
                                  <div
                                    style={{
                                      position: "absolute",
                                      left: "50%",
                                      top: "50%",
                                      width: "200px",
                                      height: "200px",
                                      transform: "translate(-50%, -50%) scale(0.410)",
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
                                      <span
                                        style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "7px", letterSpacing: "0.14em" }}
                                      >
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
                                <strong style={{ fontSize: "9px", color: "#1C1F1B" }}>{"Cold brew"}</strong>
                              </span>
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    style={{
                      width: "140px",
                      height: "270px",
                      borderRadius: "20px",
                      background: "#0A0D1A",
                      padding: "5px",
                      boxSizing: "border-box",
                      boxShadow: "0 16px 34px rgba(10,13,26,0.2)",
                    }}
                  >
                    <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: "16px", overflow: "hidden" }}>
                      <div
                        style={{
                          position: "absolute",
                          left: "0",
                          top: "0",
                          width: "210px",
                          height: "390px",
                          transform: "scale(0.619)",
                          transformOrigin: "top left",
                        }}
                      >
                        <div
                          style={{
                            position: "absolute",
                            inset: "0",
                            background: "#FBF8F2",
                            display: "flex",
                            flexDirection: "column",
                            opacity: "1",
                            transition: "opacity .5s",
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                              padding: "10px 18px 4px",
                              fontSize: "9px",
                              fontWeight: "600",
                              color: "#1C1F1B",
                            }}
                          >
                            <span>{"9:41"}</span>
                            <span style={{ letterSpacing: "1px" }}>{"▴ ▮"}</span>
                          </div>
                          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                            <div style={{ width: "200px", height: "150px", overflow: "hidden", position: "relative", flex: "none" }}>
                              <div
                                style={{
                                  position: "absolute",
                                  left: "50%",
                                  top: "50%",
                                  width: "267px",
                                  height: "200px",
                                  transform: "translate(-50%, -50%) scale(0.750)",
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
                                    <svg
                                      viewBox="0 0 100 100"
                                      width="14"
                                      height="14"
                                      aria-hidden="true"
                                      style={{ display: "block", flex: "none" }}
                                    >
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
                            <div style={{ padding: "0 12px", display: "flex", flexDirection: "column", gap: "8px" }}>
                              <span style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                                <strong
                                  style={{
                                    fontFamily: "var(--font-inter-tight), sans-serif",
                                    fontWeight: "600",
                                    fontSize: "15px",
                                    color: "#1C1F1B",
                                  }}
                                >
                                  {"Flat white"}
                                </strong>
                                <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "10px" }}>{"₹240"}</span>
                              </span>
                              <span style={{ fontSize: "8.5px", color: "#6B6457", lineHeight: "1.4" }}>
                                {"Coorg Washed, steamed milk, a thin silky top."}
                              </span>{" "}
                              <span style={{ display: "flex", gap: "5px" }}>
                                <span
                                  style={{
                                    flex: "1",
                                    textAlign: "center",
                                    fontSize: "9px",
                                    padding: "5px",
                                    borderRadius: "8px",
                                    border: "1px solid #DDD3C2",
                                    background: "transparent",
                                    color: "#1C1F1B",
                                  }}
                                >
                                  {"Small"}
                                </span>
                                <span
                                  style={{
                                    flex: "1",
                                    textAlign: "center",
                                    fontSize: "9px",
                                    padding: "5px",
                                    borderRadius: "8px",
                                    border: "1px solid #1C1F1B",
                                    background: "#1C1F1B",
                                    color: "#F2ECE1",
                                  }}
                                >
                                  {"Regular"}
                                </span>
                                <span
                                  style={{
                                    flex: "1",
                                    textAlign: "center",
                                    fontSize: "9px",
                                    padding: "5px",
                                    borderRadius: "8px",
                                    border: "1px solid #DDD3C2",
                                    background: "transparent",
                                    color: "#1C1F1B",
                                  }}
                                >
                                  {"Large"}
                                </span>
                              </span>
                              <span
                                style={{
                                  display: "block",
                                  textAlign: "center",
                                  fontSize: "10px",
                                  fontWeight: "700",
                                  color: "#F2ECE1",
                                  background: "#B5502B",
                                  borderRadius: "10px",
                                  padding: "9px",
                                }}
                              >
                                {"Add · ₹240"}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div
                style={{
                  position: "absolute",
                  inset: "0",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  opacity: v.eng.o4,
                  transform: `translateY(${v.eng.t4}px) scale(calc(1 - ${v.eng.t4} * 0.004))`,
                  transition: "opacity .5s, transform .5s",
                }}
              >
                <div style={{ display: "grid", gridTemplateColumns: "auto auto", gap: "14px 22px", alignItems: "center" }}>
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "10px", color: "#8A90A6" }}>{"Default"}</span>
                  <span
                    style={{
                      padding: "8px 14px",
                      borderRadius: "10px",
                      background: "#B5502B",
                      color: "#F2ECE1",
                      border: "none",
                      fontSize: "11px",
                      fontWeight: "700",
                    }}
                  >
                    {"Add to order"}
                  </span>
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "10px", color: "#8A90A6" }}>{"Pressed"}</span>
                  <span
                    style={{
                      padding: "8px 14px",
                      borderRadius: "10px",
                      background: "#8E3D20",
                      color: "#F2ECE1",
                      border: "none",
                      fontSize: "11px",
                      fontWeight: "700",
                    }}
                  >
                    {"Add to order"}
                  </span>
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "10px", color: "#8A90A6" }}>{"Disabled"}</span>
                  <span
                    style={{
                      padding: "8px 14px",
                      borderRadius: "10px",
                      background: "#E6DDCD",
                      color: "#A89F90",
                      border: "none",
                      fontSize: "11px",
                      fontWeight: "700",
                    }}
                  >
                    {"Add to order"}
                  </span>
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "10px", color: "#8A90A6" }}>{"Secondary"}</span>
                  <span
                    style={{
                      padding: "8px 14px",
                      borderRadius: "10px",
                      background: "transparent",
                      color: "#1C1F1B",
                      border: "1.5px solid #1C1F1B",
                      fontSize: "11px",
                      fontWeight: "700",
                    }}
                  >
                    {"View menu"}
                  </span>
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "10px", color: "#8A90A6" }}>{"Chip"}</span>
                  <span style={{ display: "flex", gap: "6px" }}>
                    <span
                      style={{
                        padding: "8px 14px",
                        borderRadius: "10px",
                        background: "#EFE8DC",
                        color: "#1C1F1B",
                        border: "none",
                        fontSize: "11px",
                        fontWeight: "700",
                      }}
                    >
                      {"Small"}
                    </span>
                    <span
                      style={{
                        padding: "8px 14px",
                        borderRadius: "10px",
                        background: "#1C1F1B",
                        color: "#F2ECE1",
                        border: "none",
                        fontSize: "11px",
                        fontWeight: "700",
                      }}
                    >
                      {"Regular"}
                    </span>
                  </span>
                </div>
              </div>
              <div
                style={{
                  position: "absolute",
                  inset: "0",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  opacity: v.eng.o5,
                  transform: `translateY(${v.eng.t5}px) scale(calc(1 - ${v.eng.t5} * 0.004))`,
                  transition: "opacity .5s, transform .5s",
                }}
              >
                <div style={{ position: "relative", display: "flex", gap: "46px", alignItems: "center" }}>
                  <div
                    style={{
                      width: "140px",
                      height: "270px",
                      borderRadius: "20px",
                      background: "#0A0D1A",
                      padding: "5px",
                      boxSizing: "border-box",
                      boxShadow: "0 16px 34px rgba(10,13,26,0.2)",
                    }}
                  >
                    <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: "16px", overflow: "hidden" }}>
                      <div
                        style={{
                          position: "absolute",
                          left: "0",
                          top: "0",
                          width: "210px",
                          height: "390px",
                          transform: "scale(0.619)",
                          transformOrigin: "top left",
                        }}
                      >
                        <div
                          style={{
                            position: "absolute",
                            inset: "0",
                            background: "#FBF8F2",
                            display: "flex",
                            flexDirection: "column",
                            opacity: "1",
                            transition: "opacity .5s",
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                              padding: "10px 18px 4px",
                              fontSize: "9px",
                              fontWeight: "600",
                              color: "#1C1F1B",
                            }}
                          >
                            <span>{"9:41"}</span>
                            <span style={{ letterSpacing: "1px" }}>{"▴ ▮"}</span>
                          </div>
                          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                            <div style={{ width: "200px", height: "150px", overflow: "hidden", position: "relative", flex: "none" }}>
                              <div
                                style={{
                                  position: "absolute",
                                  left: "50%",
                                  top: "50%",
                                  width: "267px",
                                  height: "200px",
                                  transform: "translate(-50%, -50%) scale(0.750)",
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
                                    <svg
                                      viewBox="0 0 100 100"
                                      width="14"
                                      height="14"
                                      aria-hidden="true"
                                      style={{ display: "block", flex: "none" }}
                                    >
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
                            <div style={{ padding: "0 12px", display: "flex", flexDirection: "column", gap: "8px" }}>
                              <span style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                                <strong
                                  style={{
                                    fontFamily: "var(--font-inter-tight), sans-serif",
                                    fontWeight: "600",
                                    fontSize: "15px",
                                    color: "#1C1F1B",
                                  }}
                                >
                                  {"Flat white"}
                                </strong>
                                <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "10px" }}>{"₹240"}</span>
                              </span>
                              <span style={{ fontSize: "8.5px", color: "#6B6457", lineHeight: "1.4" }}>
                                {"Coorg Washed, steamed milk, a thin silky top."}
                              </span>{" "}
                              <span style={{ display: "flex", gap: "5px" }}>
                                <span
                                  style={{
                                    flex: "1",
                                    textAlign: "center",
                                    fontSize: "9px",
                                    padding: "5px",
                                    borderRadius: "8px",
                                    border: "1px solid #DDD3C2",
                                    background: "transparent",
                                    color: "#1C1F1B",
                                  }}
                                >
                                  {"Small"}
                                </span>
                                <span
                                  style={{
                                    flex: "1",
                                    textAlign: "center",
                                    fontSize: "9px",
                                    padding: "5px",
                                    borderRadius: "8px",
                                    border: "1px solid #1C1F1B",
                                    background: "#1C1F1B",
                                    color: "#F2ECE1",
                                  }}
                                >
                                  {"Regular"}
                                </span>
                                <span
                                  style={{
                                    flex: "1",
                                    textAlign: "center",
                                    fontSize: "9px",
                                    padding: "5px",
                                    borderRadius: "8px",
                                    border: "1px solid #DDD3C2",
                                    background: "transparent",
                                    color: "#1C1F1B",
                                  }}
                                >
                                  {"Large"}
                                </span>
                              </span>
                              <span
                                style={{
                                  display: "block",
                                  textAlign: "center",
                                  fontSize: "10px",
                                  fontWeight: "700",
                                  color: "#F2ECE1",
                                  background: "#B5502B",
                                  borderRadius: "10px",
                                  padding: "9px",
                                }}
                              >
                                {"Add · ₹240"}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    style={{
                      width: "140px",
                      height: "270px",
                      borderRadius: "20px",
                      background: "#0A0D1A",
                      padding: "5px",
                      boxSizing: "border-box",
                      boxShadow: "0 16px 34px rgba(10,13,26,0.2)",
                    }}
                  >
                    <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: "16px", overflow: "hidden" }}>
                      <div
                        style={{
                          position: "absolute",
                          left: "0",
                          top: "0",
                          width: "210px",
                          height: "390px",
                          transform: "scale(0.619)",
                          transformOrigin: "top left",
                        }}
                      >
                        <div
                          style={{
                            position: "absolute",
                            inset: "0",
                            background: "#FBF8F2",
                            display: "flex",
                            flexDirection: "column",
                            opacity: "1",
                            transition: "opacity .5s",
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                              padding: "10px 18px 4px",
                              fontSize: "9px",
                              fontWeight: "600",
                              color: "#1C1F1B",
                            }}
                          >
                            <span>{"9:41"}</span>
                            <span style={{ letterSpacing: "1px" }}>{"▴ ▮"}</span>
                          </div>
                          <div style={{ padding: "4px 12px", display: "flex", flexDirection: "column", gap: "6px" }}>
                            <span
                              style={{
                                fontFamily: "var(--font-inter-tight), sans-serif",
                                fontWeight: "700",
                                fontSize: "16px",
                                letterSpacing: "-0.03em",
                                color: "#1C1F1B",
                              }}
                            >
                              {"Your order"}
                            </span>
                            <div
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "8px",
                                padding: "7px 0",
                                borderBottom: "1px solid #EEE7DA",
                              }}
                            >
                              <span style={{ flex: "none" }}>
                                <div style={{ width: "30px", height: "30px", overflow: "hidden", position: "relative", flex: "none" }}>
                                  <div
                                    style={{
                                      position: "absolute",
                                      left: "50%",
                                      top: "50%",
                                      width: "200px",
                                      height: "200px",
                                      transform: "translate(-50%, -50%) scale(0.150)",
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
                                        <svg
                                          viewBox="0 0 100 100"
                                          width="14"
                                          height="14"
                                          aria-hidden="true"
                                          style={{ display: "block", flex: "none" }}
                                        >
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
                              </span>
                              <span style={{ flex: "1", display: "flex", flexDirection: "column" }}>
                                <strong style={{ fontSize: "10px", color: "#1C1F1B" }}>{"Flat white"}</strong>
                                <span style={{ fontSize: "8px", color: "#8A8375" }}>{"Ready in 8 min"}</span>
                              </span>
                              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "9px", color: "#1C1F1B" }}>
                                {"₹240"}
                              </span>
                            </div>
                            <div
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "8px",
                                padding: "7px 0",
                                borderBottom: "1px solid #EEE7DA",
                              }}
                            >
                              <span style={{ flex: "none" }}>
                                <div style={{ width: "30px", height: "30px", overflow: "hidden", position: "relative", flex: "none" }}>
                                  <div
                                    style={{
                                      position: "absolute",
                                      left: "50%",
                                      top: "50%",
                                      width: "200px",
                                      height: "200px",
                                      transform: "translate(-50%, -50%) scale(0.150)",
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
                                      <span
                                        style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "7px", letterSpacing: "0.14em" }}
                                      >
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
                              </span>
                              <span style={{ flex: "1", display: "flex", flexDirection: "column" }}>
                                <strong style={{ fontSize: "10px", color: "#1C1F1B" }}>{"Cold brew"}</strong>
                                <span style={{ fontSize: "8px", color: "#8A8375" }}>{"Ready in 8 min"}</span>
                              </span>
                              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "9px", color: "#1C1F1B" }}>
                                {"₹250"}
                              </span>
                            </div>{" "}
                            <span
                              style={{
                                display: "flex",
                                justifyContent: "space-between",
                                fontSize: "9px",
                                color: "#6B6457",
                                paddingTop: "4px",
                              }}
                            >
                              <span>{"Pickup"}</span>
                              <span>{"Hauz Khas · 8 min"}</span>
                            </span>
                            <span
                              style={{
                                display: "flex",
                                justifyContent: "space-between",
                                fontSize: "11px",
                                fontWeight: "700",
                                color: "#1C1F1B",
                              }}
                            >
                              <span>{"Total"}</span>
                              <span>{"₹490"}</span>
                            </span>
                            <span
                              style={{
                                display: "block",
                                textAlign: "center",
                                fontSize: "10px",
                                fontWeight: "700",
                                color: "#F2ECE1",
                                background: "#B5502B",
                                borderRadius: "10px",
                                padding: "9px",
                              }}
                            >
                              {"Pay ₹490"}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <svg
                    viewBox="0 0 100 40"
                    width="90"
                    height="36"
                    style={{ position: "absolute", left: "50%", top: "58%", marginLeft: "-45px", overflow: "visible" }}
                    aria-hidden="true"
                  >
                    <path d="M0 30 C30 0 70 0 100 20" fill="none" stroke="#1F4FE0" strokeWidth="2" strokeDasharray="4 3" />
                    <path d="M92 14 L100 20 L91 25" fill="none" stroke="#1F4FE0" strokeWidth="2" />
                  </svg>
                  <span
                    style={{
                      position: "absolute",
                      left: "26px",
                      top: "216px",
                      width: "94px",
                      height: "20px",
                      border: "2px solid #1F4FE0",
                      borderRadius: "8px",
                      background: "rgba(31,79,224,0.10)",
                    }}
                  />
                </div>
              </div>
              <div
                style={{
                  position: "absolute",
                  inset: "0",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  opacity: v.eng.o6,
                  transform: `translateY(${v.eng.t6}px) scale(calc(1 - ${v.eng.t6} * 0.004))`,
                  transition: "opacity .5s, transform .5s",
                }}
              >
                <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
                  <div style={{ position: "relative" }}>
                    <div
                      style={{
                        width: "140px",
                        height: "270px",
                        borderRadius: "20px",
                        background: "#0A0D1A",
                        padding: "5px",
                        boxSizing: "border-box",
                        boxShadow: "0 16px 34px rgba(10,13,26,0.2)",
                      }}
                    >
                      <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: "16px", overflow: "hidden" }}>
                        <div
                          style={{
                            position: "absolute",
                            left: "0",
                            top: "0",
                            width: "210px",
                            height: "390px",
                            transform: "scale(0.619)",
                            transformOrigin: "top left",
                          }}
                        >
                          <div
                            style={{
                              position: "absolute",
                              inset: "0",
                              background: "#FBF8F2",
                              display: "flex",
                              flexDirection: "column",
                              opacity: "1",
                              transition: "opacity .5s",
                            }}
                          >
                            <div
                              style={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                padding: "10px 18px 4px",
                                fontSize: "9px",
                                fontWeight: "600",
                                color: "#1C1F1B",
                              }}
                            >
                              <span>{"9:41"}</span>
                              <span style={{ letterSpacing: "1px" }}>{"▴ ▮"}</span>
                            </div>
                            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                              <div style={{ width: "200px", height: "150px", overflow: "hidden", position: "relative", flex: "none" }}>
                                <div
                                  style={{
                                    position: "absolute",
                                    left: "50%",
                                    top: "50%",
                                    width: "267px",
                                    height: "200px",
                                    transform: "translate(-50%, -50%) scale(0.750)",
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
                                      <svg
                                        viewBox="0 0 100 100"
                                        width="14"
                                        height="14"
                                        aria-hidden="true"
                                        style={{ display: "block", flex: "none" }}
                                      >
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
                              <div style={{ padding: "0 12px", display: "flex", flexDirection: "column", gap: "8px" }}>
                                <span style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                                  <strong
                                    style={{
                                      fontFamily: "var(--font-inter-tight), sans-serif",
                                      fontWeight: "600",
                                      fontSize: "15px",
                                      color: "#1C1F1B",
                                    }}
                                  >
                                    {"Flat white"}
                                  </strong>
                                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "10px" }}>{"₹240"}</span>
                                </span>
                                <span style={{ fontSize: "8.5px", color: "#6B6457", lineHeight: "1.4" }}>
                                  {"Coorg Washed, steamed milk, a thin silky top."}
                                </span>{" "}
                                <span style={{ display: "flex", gap: "5px" }}>
                                  <span
                                    style={{
                                      flex: "1",
                                      textAlign: "center",
                                      fontSize: "9px",
                                      padding: "5px",
                                      borderRadius: "8px",
                                      border: "1px solid #DDD3C2",
                                      background: "transparent",
                                      color: "#1C1F1B",
                                    }}
                                  >
                                    {"Small"}
                                  </span>
                                  <span
                                    style={{
                                      flex: "1",
                                      textAlign: "center",
                                      fontSize: "9px",
                                      padding: "5px",
                                      borderRadius: "8px",
                                      border: "1px solid #1C1F1B",
                                      background: "#1C1F1B",
                                      color: "#F2ECE1",
                                    }}
                                  >
                                    {"Regular"}
                                  </span>
                                  <span
                                    style={{
                                      flex: "1",
                                      textAlign: "center",
                                      fontSize: "9px",
                                      padding: "5px",
                                      borderRadius: "8px",
                                      border: "1px solid #DDD3C2",
                                      background: "transparent",
                                      color: "#1C1F1B",
                                    }}
                                  >
                                    {"Large"}
                                  </span>
                                </span>
                                <span
                                  style={{
                                    display: "block",
                                    textAlign: "center",
                                    fontSize: "10px",
                                    fontWeight: "700",
                                    color: "#F2ECE1",
                                    background: "#B5502B",
                                    borderRadius: "10px",
                                    padding: "9px",
                                  }}
                                >
                                  {"Add · ₹240"}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div style={{ position: "absolute", inset: "5px", borderRadius: "16px", overflow: "hidden", pointerEvents: "none" }}>
                      <span
                        style={{
                          position: "absolute",
                          left: "50%",
                          top: "90%",
                          width: "60px",
                          height: "60px",
                          margin: "-30px",
                          borderRadius: "50%",
                          background: "radial-gradient(closest-side, rgba(229,72,77,0.75), rgba(245,158,11,0.35), transparent)",
                        }}
                      />
                      <span
                        style={{
                          position: "absolute",
                          left: "52%",
                          top: "88%",
                          width: "40px",
                          height: "40px",
                          margin: "-20px",
                          borderRadius: "50%",
                          background: "radial-gradient(closest-side, rgba(229,72,77,0.75), rgba(245,158,11,0.35), transparent)",
                        }}
                      />
                      <span
                        style={{
                          position: "absolute",
                          left: "30%",
                          top: "52%",
                          width: "34px",
                          height: "34px",
                          margin: "-17px",
                          borderRadius: "50%",
                          background: "radial-gradient(closest-side, rgba(229,72,77,0.75), rgba(245,158,11,0.35), transparent)",
                        }}
                      />
                      <span
                        style={{
                          position: "absolute",
                          left: "70%",
                          top: "52%",
                          width: "26px",
                          height: "26px",
                          margin: "-13px",
                          borderRadius: "50%",
                          background: "radial-gradient(closest-side, rgba(229,72,77,0.75), rgba(245,158,11,0.35), transparent)",
                        }}
                      />
                      <span
                        style={{
                          position: "absolute",
                          left: "50%",
                          top: "30%",
                          width: "30px",
                          height: "30px",
                          margin: "-15px",
                          borderRadius: "50%",
                          background: "radial-gradient(closest-side, rgba(229,72,77,0.75), rgba(245,158,11,0.35), transparent)",
                        }}
                      />
                      <span
                        style={{
                          position: "absolute",
                          left: "48%",
                          top: "92%",
                          width: "30px",
                          height: "30px",
                          margin: "-15px",
                          borderRadius: "50%",
                          background: "radial-gradient(closest-side, rgba(229,72,77,0.75), rgba(245,158,11,0.35), transparent)",
                        }}
                      />
                    </div>
                  </div>
                  <span style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                    <span style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                      <span style={{ fontSize: "11px", color: "#5A6178" }}>{"Task success"}</span>
                      <span
                        style={{
                          height: "8px",
                          width: "120px",
                          borderRadius: "4px",
                          background: "#E4E8F1",
                          position: "relative",
                          overflow: "hidden",
                        }}
                      >
                        <span style={{ position: "absolute", left: "0", top: "0", bottom: "0", width: "86%", background: "#10B981" }} />
                      </span>
                      <strong style={{ fontSize: "12px" }}>{"[X] of [X] users"}</strong>
                    </span>
                    <span style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                      <span style={{ fontSize: "11px", color: "#5A6178" }}>{"Time to order"}</span>
                      <span
                        style={{
                          height: "8px",
                          width: "120px",
                          borderRadius: "4px",
                          background: "#E4E8F1",
                          position: "relative",
                          overflow: "hidden",
                        }}
                      >
                        <span style={{ position: "absolute", left: "0", top: "0", bottom: "0", width: "40%", background: "#1F4FE0" }} />
                      </span>
                      <strong style={{ fontSize: "12px" }}>{"[XX] sec"}</strong>
                    </span>
                    <span style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                      <span style={{ fontSize: "11px", color: "#5A6178" }}>{"Confused at"}</span>
                      <span
                        style={{
                          height: "8px",
                          width: "120px",
                          borderRadius: "4px",
                          background: "#E4E8F1",
                          position: "relative",
                          overflow: "hidden",
                        }}
                      >
                        <span style={{ position: "absolute", left: "0", top: "0", bottom: "0", width: "20%", background: "#E5484D" }} />
                      </span>
                      <strong style={{ fontSize: "12px" }}>{"size picker"}</strong>
                    </span>
                    <span style={{ fontSize: "10px", color: "#8A90A6" }}>{"Sample test"}</span>
                  </span>
                </div>
              </div>
              <div
                style={{
                  position: "absolute",
                  inset: "0",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  opacity: v.eng.o7,
                  transform: `translateY(${v.eng.t7}px) scale(calc(1 - ${v.eng.t7} * 0.004))`,
                  transition: "opacity .5s, transform .5s",
                }}
              >
                <div style={{ display: "flex", gap: "18px", alignItems: "center" }}>
                  <div style={{ position: "relative" }}>
                    <div
                      style={{
                        width: "140px",
                        height: "270px",
                        borderRadius: "20px",
                        background: "#0A0D1A",
                        padding: "5px",
                        boxSizing: "border-box",
                        boxShadow: "0 16px 34px rgba(10,13,26,0.2)",
                      }}
                    >
                      <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: "16px", overflow: "hidden" }}>
                        <div
                          style={{
                            position: "absolute",
                            left: "0",
                            top: "0",
                            width: "210px",
                            height: "390px",
                            transform: "scale(0.619)",
                            transformOrigin: "top left",
                          }}
                        >
                          <div
                            style={{
                              position: "absolute",
                              inset: "0",
                              background: "#FBF8F2",
                              display: "flex",
                              flexDirection: "column",
                              opacity: "1",
                              transition: "opacity .5s",
                            }}
                          >
                            <div
                              style={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                padding: "10px 18px 4px",
                                fontSize: "9px",
                                fontWeight: "600",
                                color: "#1C1F1B",
                              }}
                            >
                              <span>{"9:41"}</span>
                              <span style={{ letterSpacing: "1px" }}>{"▴ ▮"}</span>
                            </div>
                            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                              <div style={{ width: "200px", height: "150px", overflow: "hidden", position: "relative", flex: "none" }}>
                                <div
                                  style={{
                                    position: "absolute",
                                    left: "50%",
                                    top: "50%",
                                    width: "267px",
                                    height: "200px",
                                    transform: "translate(-50%, -50%) scale(0.750)",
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
                                      <svg
                                        viewBox="0 0 100 100"
                                        width="14"
                                        height="14"
                                        aria-hidden="true"
                                        style={{ display: "block", flex: "none" }}
                                      >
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
                              <div style={{ padding: "0 12px", display: "flex", flexDirection: "column", gap: "8px" }}>
                                <span style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                                  <strong
                                    style={{
                                      fontFamily: "var(--font-inter-tight), sans-serif",
                                      fontWeight: "600",
                                      fontSize: "15px",
                                      color: "#1C1F1B",
                                    }}
                                  >
                                    {"Flat white"}
                                  </strong>
                                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "10px" }}>{"₹240"}</span>
                                </span>
                                <span style={{ fontSize: "8.5px", color: "#6B6457", lineHeight: "1.4" }}>
                                  {"Coorg Washed, steamed milk, a thin silky top."}
                                </span>{" "}
                                <span style={{ display: "flex", gap: "5px" }}>
                                  <span
                                    style={{
                                      flex: "1",
                                      textAlign: "center",
                                      fontSize: "9px",
                                      padding: "5px",
                                      borderRadius: "8px",
                                      border: "1px solid #DDD3C2",
                                      background: "transparent",
                                      color: "#1C1F1B",
                                    }}
                                  >
                                    {"Small"}
                                  </span>
                                  <span
                                    style={{
                                      flex: "1",
                                      textAlign: "center",
                                      fontSize: "9px",
                                      padding: "5px",
                                      borderRadius: "8px",
                                      border: "1px solid #1C1F1B",
                                      background: "#1C1F1B",
                                      color: "#F2ECE1",
                                    }}
                                  >
                                    {"Regular"}
                                  </span>
                                  <span
                                    style={{
                                      flex: "1",
                                      textAlign: "center",
                                      fontSize: "9px",
                                      padding: "5px",
                                      borderRadius: "8px",
                                      border: "1px solid #DDD3C2",
                                      background: "transparent",
                                      color: "#1C1F1B",
                                    }}
                                  >
                                    {"Large"}
                                  </span>
                                </span>
                                <span
                                  style={{
                                    display: "block",
                                    textAlign: "center",
                                    fontSize: "10px",
                                    fontWeight: "700",
                                    color: "#F2ECE1",
                                    background: "#B5502B",
                                    borderRadius: "10px",
                                    padding: "9px",
                                  }}
                                >
                                  {"Add · ₹240"}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <span style={{ position: "absolute", left: "10px", top: "150px", width: "120px", borderTop: "1px solid #E5484D" }}>
                      <span
                        style={{
                          position: "absolute",
                          left: "50%",
                          top: "-14px",
                          transform: "translateX(-50%)",
                          fontFamily: "var(--font-jetbrains), monospace",
                          fontSize: "9px",
                          color: "#E5484D",
                          background: "#FFFFFF",
                          padding: "0 2px",
                        }}
                      >
                        {"16"}
                      </span>
                    </span>
                    <span style={{ position: "absolute", left: "20px", top: "245px", width: "100px", borderTop: "1px solid #E5484D" }}>
                      <span
                        style={{
                          position: "absolute",
                          left: "50%",
                          top: "-14px",
                          transform: "translateX(-50%)",
                          fontFamily: "var(--font-jetbrains), monospace",
                          fontSize: "9px",
                          color: "#E5484D",
                          background: "#FFFFFF",
                          padding: "0 2px",
                        }}
                      >
                        {"12"}
                      </span>
                    </span>
                  </div>
                  <pre
                    style={{
                      margin: "0",
                      fontFamily: "var(--font-jetbrains), monospace",
                      fontSize: "10.5px",
                      lineHeight: "1.7",
                      color: "#5A6178",
                      background: "#F8F9FC",
                      border: "1px solid #E4E8F1",
                      borderRadius: "12px",
                      padding: "12px 14px",
                    }}
                  >
                    {"Button / Primary\nfill    #B5502B\nradius  10\npadding 9 · 16\ntext    Inter 10 / 700"}
                  </pre>
                </div>
              </div>
            </div>{" "}
            <div
              role="group"
              aria-label="Choose a stage"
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
                {"Research"}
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
                {"User flow"}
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
                {"Wireframe"}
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
                {"Visual design"}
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
                {"Components"}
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
                {"Prototype"}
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
                {"User testing"}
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
                {"Handoff"}
              </button>
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <section aria-label="Tools we design and test with" style={{ paddingTop: "56px" }}>
        {" "}
        <p style={{ margin: "0 0 18px", textAlign: "center", fontSize: "14px", color: "#5A6178" }}>
          {"Tools we design and test with"}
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
                  src="/design/d0fdda97295f.svg"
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
                  {"Figma"}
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
                  src="/design/90ef12358c80.svg"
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
                  {"Miro"}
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
                  src="/design/04d4d3cac613.svg"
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
                  {"Maze"}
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
                  src="/design/e07d171ca147.svg"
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
                  {"Hotjar"}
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
                  src="/design/6a1b5225a3ac.svg"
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
                  {"Framer"}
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
                  src="/design/e99989b1fc55.svg"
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
                  {"Webflow"}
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
                  src="/design/3a4f78de68ef.svg"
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
                  {"Sketch"}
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
                  src="/design/268c56bf4352.svg"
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
                  {"LottieFiles"}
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
                  src="/design/ded7bcf9e379.svg"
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
                  {"Illustrator"}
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
                  src="/design/197e94ef8c31.svg"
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
                  {"Firefly"}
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
                  src="/design/d0fdda97295f.svg"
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
                  {"Figma"}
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
                  src="/design/90ef12358c80.svg"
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
                  {"Miro"}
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
                  src="/design/04d4d3cac613.svg"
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
                  {"Maze"}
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
                  src="/design/e07d171ca147.svg"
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
                  {"Hotjar"}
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
                  src="/design/6a1b5225a3ac.svg"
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
                  {"Framer"}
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
                  src="/design/e99989b1fc55.svg"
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
                  {"Webflow"}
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
                  src="/design/3a4f78de68ef.svg"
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
                  {"Sketch"}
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
                  src="/design/268c56bf4352.svg"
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
                  {"LottieFiles"}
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
                  src="/design/ded7bcf9e379.svg"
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
                  {"Illustrator"}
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
                  src="/design/197e94ef8c31.svg"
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
                  {"Firefly"}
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
                  src="/design/d0fdda97295f.svg"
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
                  {"Figma"}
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
                  src="/design/90ef12358c80.svg"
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
                  {"Miro"}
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
                  src="/design/04d4d3cac613.svg"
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
                  {"Maze"}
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
                  src="/design/e07d171ca147.svg"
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
                  {"Hotjar"}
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
                  src="/design/6a1b5225a3ac.svg"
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
                  {"Framer"}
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
                  src="/design/e99989b1fc55.svg"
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
                  {"Webflow"}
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
                  src="/design/3a4f78de68ef.svg"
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
                  {"Sketch"}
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
                  src="/design/268c56bf4352.svg"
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
                  {"LottieFiles"}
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
                  src="/design/ded7bcf9e379.svg"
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
                  {"Illustrator"}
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
                  src="/design/197e94ef8c31.svg"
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
                  {"Firefly"}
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
                  src="/design/d0fdda97295f.svg"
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
                  {"Figma"}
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
                  src="/design/90ef12358c80.svg"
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
                  {"Miro"}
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
                  src="/design/04d4d3cac613.svg"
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
                  {"Maze"}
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
                  src="/design/e07d171ca147.svg"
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
                  {"Hotjar"}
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
                  src="/design/6a1b5225a3ac.svg"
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
                  {"Framer"}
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
                  src="/design/e99989b1fc55.svg"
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
                  {"Webflow"}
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
                  src="/design/3a4f78de68ef.svg"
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
                  {"Sketch"}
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
                  src="/design/268c56bf4352.svg"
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
                  {"LottieFiles"}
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
                  src="/design/ded7bcf9e379.svg"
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
                  {"Illustrator"}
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
                  src="/design/197e94ef8c31.svg"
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
                  {"Firefly"}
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
            {"WHAT WE DESIGN"}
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
            {"From what people need to what they tap."}
          </h2>
          <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.6", color: "#5A6178" }}>
            {"Research and testing on either side of the pixels, so the design works, not just looks good."}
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
              <div style={{ width: "100%", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", alignItems: "center" }}>
                <span style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                  <span
                    style={{
                      width: "52px",
                      height: "52px",
                      borderRadius: "50%",
                      background: "#C99A4E",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "20px",
                      color: "#1C1F1B",
                    }}
                  >
                    {"A"}
                  </span>
                  <span style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                    <strong style={{ fontSize: "14px" }}>{"Aman, 29"}</strong>
                    <span style={{ fontSize: "12px", color: "#5A6178" }}>{"Orders before work, 4× a week"}</span>
                  </span>
                </span>
                <span style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <span
                    style={{
                      fontSize: "12px",
                      lineHeight: "1.4",
                      background: "#F4F6FB",
                      borderRadius: "4px 12px 12px 12px",
                      padding: "7px 10px",
                    }}
                  >
                    {"“I just want my usual, fast.”"}
                  </span>
                  <span
                    style={{
                      fontSize: "12px",
                      lineHeight: "1.4",
                      background: "#F4F6FB",
                      borderRadius: "4px 12px 12px 12px",
                      padding: "7px 10px",
                    }}
                  >
                    {"“Where do I scan the card?”"}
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
                {"User research"}
              </h3>
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A6178" }}>
                {"Short interviews and data that show what your users actually want."}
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
              <div style={{ width: "100%", display: "flex", gap: "10px", justifyContent: "center" }}>
                <span
                  style={{
                    width: "66px",
                    height: "120px",
                    borderRadius: "12px",
                    border: "1.5px solid #C3CADB",
                    padding: "7px",
                    boxSizing: "border-box",
                    display: "flex",
                    flexDirection: "column",
                    gap: "5px",
                  }}
                >
                  <span style={{ height: "30px", background: "#EEF1F6", borderRadius: "5px" }} />
                  <span style={{ height: "5px", background: "#DCE1EC", borderRadius: "3px" }} />
                  <span style={{ height: "5px", width: "60%", background: "#DCE1EC", borderRadius: "3px" }} />
                  <span style={{ marginTop: "auto", height: "12px", background: "#C3CADB", borderRadius: "4px" }} />
                </span>
                <span
                  style={{
                    width: "66px",
                    height: "120px",
                    borderRadius: "12px",
                    border: "1.5px solid #C3CADB",
                    padding: "7px",
                    boxSizing: "border-box",
                    display: "flex",
                    flexDirection: "column",
                    gap: "5px",
                  }}
                >
                  <span style={{ height: "30px", background: "#EEF1F6", borderRadius: "5px" }} />
                  <span style={{ height: "5px", background: "#DCE1EC", borderRadius: "3px" }} />
                  <span style={{ height: "5px", width: "60%", background: "#DCE1EC", borderRadius: "3px" }} />
                  <span style={{ marginTop: "auto", height: "12px", background: "#C3CADB", borderRadius: "4px" }} />
                </span>
                <span
                  style={{
                    width: "66px",
                    height: "120px",
                    borderRadius: "12px",
                    border: "1.5px solid #C3CADB",
                    padding: "7px",
                    boxSizing: "border-box",
                    display: "flex",
                    flexDirection: "column",
                    gap: "5px",
                  }}
                >
                  <span style={{ height: "30px", background: "#EEF1F6", borderRadius: "5px" }} />
                  <span style={{ height: "5px", background: "#DCE1EC", borderRadius: "3px" }} />
                  <span style={{ height: "5px", width: "60%", background: "#DCE1EC", borderRadius: "3px" }} />
                  <span style={{ marginTop: "auto", height: "12px", background: "#C3CADB", borderRadius: "4px" }} />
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
                {"Wireframes"}
              </h3>
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A6178" }}>
                {"Layouts and flows first, before colour and polish."}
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
                <span style={{ display: "flex", gap: "6px" }}>
                  <span
                    style={{ width: "26px", height: "26px", borderRadius: "6px", background: "#1C1F1B", border: "1px solid #E4E8F1" }}
                  />
                  <span
                    style={{ width: "26px", height: "26px", borderRadius: "6px", background: "#B5502B", border: "1px solid #E4E8F1" }}
                  />
                  <span
                    style={{ width: "26px", height: "26px", borderRadius: "6px", background: "#2E4636", border: "1px solid #E4E8F1" }}
                  />
                  <span
                    style={{ width: "26px", height: "26px", borderRadius: "6px", background: "#C99A4E", border: "1px solid #E4E8F1" }}
                  />
                  <span
                    style={{ width: "26px", height: "26px", borderRadius: "6px", background: "#F2ECE1", border: "1px solid #E4E8F1" }}
                  />
                </span>
                <span style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                  <span
                    style={{
                      fontSize: "11px",
                      fontWeight: "700",
                      padding: "6px 10px",
                      borderRadius: "8px",
                      background: "#B5502B",
                      color: "#F2ECE1",
                    }}
                  >
                    {"Primary"}
                  </span>
                  <span
                    style={{ fontSize: "11px", fontWeight: "700", padding: "6px 10px", borderRadius: "8px", border: "1.5px solid #1C1F1B" }}
                  >
                    {"Secondary"}
                  </span>
                  <span style={{ fontSize: "11px", padding: "6px 10px", borderRadius: "999px", background: "#EFE8DC" }}>{"Chip"}</span>
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "20px",
                    letterSpacing: "-0.03em",
                  }}
                >
                  {"Aa "}
                  <span style={{ fontSize: "14px" }}>{"Aa"}</span> <span style={{ fontSize: "11px" }}>{"Aa"}</span>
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
                {"Design system"}
              </h3>
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A6178" }}>
                {"Colours, type and components that keep every screen consistent."}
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
              <div style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
                <span
                  style={{ width: "50px", height: "88px", borderRadius: "10px", border: "1.5px solid #0A0D1A", background: "#FBF8F2" }}
                />
                <span style={{ color: "#1F4FE0" }}>{"⟶"}</span>
                <span
                  style={{ width: "50px", height: "88px", borderRadius: "10px", border: "1.5px solid #0A0D1A", background: "#F2ECE1" }}
                />
                <span style={{ color: "#1F4FE0" }}>{"⟶"}</span>
                <span
                  style={{ width: "50px", height: "88px", borderRadius: "10px", border: "1.5px solid #0A0D1A", background: "#E8F7F2" }}
                />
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
                {"Prototypes"}
              </h3>
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A6178" }}>
                {"Clickable flows you can try on a real phone."}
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
                    gridTemplateColumns: "130px 1fr 44px",
                    gap: "10px",
                    alignItems: "center",
                    fontSize: "12.5px",
                    color: "#C9D0EC",
                  }}
                >
                  <span>{"Find the cold brew"}</span>
                  <span
                    className="fx-m"
                    style={
                      {
                        "--i": "0",
                        height: "10px",
                        borderRadius: "5px",
                        background: "rgba(255,255,255,0.08)",
                        position: "relative",
                        overflow: "hidden",
                      } as CSSProperties
                    }
                  >
                    <span
                      style={{
                        position: "absolute",
                        left: "0",
                        top: "0",
                        bottom: "0",
                        width: "92%",
                        background: "#22D3EE",
                        borderRadius: "5px",
                      }}
                    />
                  </span>
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "11px", color: "#FFFFFF", textAlign: "right" }}>
                    {"[XX]%"}
                  </span>
                </span>
                <span
                  style={{
                    display: "grid",
                    gridTemplateColumns: "130px 1fr 44px",
                    gap: "10px",
                    alignItems: "center",
                    fontSize: "12.5px",
                    color: "#C9D0EC",
                  }}
                >
                  <span>{"Repeat last order"}</span>
                  <span
                    className="fx-m"
                    style={
                      {
                        "--i": "1",
                        height: "10px",
                        borderRadius: "5px",
                        background: "rgba(255,255,255,0.08)",
                        position: "relative",
                        overflow: "hidden",
                      } as CSSProperties
                    }
                  >
                    <span
                      style={{
                        position: "absolute",
                        left: "0",
                        top: "0",
                        bottom: "0",
                        width: "84%",
                        background: "#22D3EE",
                        borderRadius: "5px",
                      }}
                    />
                  </span>
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "11px", color: "#FFFFFF", textAlign: "right" }}>
                    {"[XX]%"}
                  </span>
                </span>
                <span
                  style={{
                    display: "grid",
                    gridTemplateColumns: "130px 1fr 44px",
                    gap: "10px",
                    alignItems: "center",
                    fontSize: "12.5px",
                    color: "#C9D0EC",
                  }}
                >
                  <span>{"Change cup size"}</span>
                  <span
                    className="fx-m"
                    style={
                      {
                        "--i": "2",
                        height: "10px",
                        borderRadius: "5px",
                        background: "rgba(255,255,255,0.08)",
                        position: "relative",
                        overflow: "hidden",
                      } as CSSProperties
                    }
                  >
                    <span
                      style={{
                        position: "absolute",
                        left: "0",
                        top: "0",
                        bottom: "0",
                        width: "58%",
                        background: "#F59E0B",
                        borderRadius: "5px",
                      }}
                    />
                  </span>
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "11px", color: "#FFFFFF", textAlign: "right" }}>
                    {"[XX]%"}
                  </span>
                </span>
                <span
                  style={{
                    display: "grid",
                    gridTemplateColumns: "130px 1fr 44px",
                    gap: "10px",
                    alignItems: "center",
                    fontSize: "12.5px",
                    color: "#C9D0EC",
                  }}
                >
                  <span>{"Pay with UPI"}</span>
                  <span
                    className="fx-m"
                    style={
                      {
                        "--i": "3",
                        height: "10px",
                        borderRadius: "5px",
                        background: "rgba(255,255,255,0.08)",
                        position: "relative",
                        overflow: "hidden",
                      } as CSSProperties
                    }
                  >
                    <span
                      style={{
                        position: "absolute",
                        left: "0",
                        top: "0",
                        bottom: "0",
                        width: "96%",
                        background: "#22D3EE",
                        borderRadius: "5px",
                      }}
                    />
                  </span>
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "11px", color: "#FFFFFF", textAlign: "right" }}>
                    {"[XX]%"}
                  </span>
                </span>
                <span style={{ fontSize: "11px", color: "#A3ABCF" }}>{"Sample results. The orange one gets redesigned."}</span>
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
                {"Usability testing"}
              </h3>
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#A3ABCF" }}>
                {"Real people try real tasks. We fix what trips them up."}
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
              <pre
                style={{
                  margin: "0",
                  width: "100%",
                  boxSizing: "border-box",
                  fontFamily: "var(--font-jetbrains), monospace",
                  fontSize: "11px",
                  lineHeight: "1.7",
                  color: "#5A6178",
                  background: "#F8F9FC",
                  border: "1px solid #E4E8F1",
                  borderRadius: "14px",
                  padding: "12px 14px",
                  overflow: "hidden",
                }}
              >
                {"Card / Product\npadding  12 16\nradius   14\ngap      8\nshadow   0 12 28 / 12%"}
              </pre>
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
                {"Developer handoff"}
              </h3>
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A6178" }}>
                {"Specs, spacing and assets in Figma, ready to build."}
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
                {"DESIGN FOR PEOPLE"}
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
                {"Designed by "}
                <span className="pr-m">
                  <span className="strike pr-s">{"opinion"}</span>
                </span>
                {"."}
                <br />
                {"Tested with people."}
              </h2>{" "}
            </div>{" "}
            <p className="pr-d" style={{ margin: "0", maxWidth: "360px", fontSize: "17px", lineHeight: "1.6" }}>
              {
                "What the boss likes and what customers can use aren’t always the same. We test early, so the screen that ships is the one that works."
              }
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
                gap: "14px",
              }}
            >
              <span style={{ display: "flex", justifyContent: "space-between" }}>
                <span
                  style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.12em", color: "#6E79AA" }}
                >
                  {"BEFORE · SIGN UP TO ORDER"}
                </span>
                <span style={{ fontSize: "12px", color: "#6E79AA" }}>{"7 fields"}</span>
              </span>
              <div style={{ display: "flex", flexDirection: "column", gap: "9px" }}>
                <span style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                  <span
                    className="fk"
                    style={
                      { "--d": "0.60s", position: "relative", fontSize: "10px", color: "#8F98C2", alignSelf: "flex-start" } as CSSProperties
                    }
                  >
                    {"Full name"}
                  </span>
                  <span style={{ height: "18px", borderRadius: "5px", border: "1px solid #2A335C" }} />
                </span>
                <span style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                  <span
                    className="fk"
                    style={
                      { "--d": "0.78s", position: "relative", fontSize: "10px", color: "#8F98C2", alignSelf: "flex-start" } as CSSProperties
                    }
                  >
                    {"Email"}
                  </span>
                  <span style={{ height: "18px", borderRadius: "5px", border: "1px solid #2A335C" }} />
                </span>
                <span style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                  <span
                    style={
                      { "--d": "0s", position: "relative", fontSize: "10px", color: "#8F98C2", alignSelf: "flex-start" } as CSSProperties
                    }
                  >
                    {"Phone"}
                  </span>
                  <span style={{ height: "18px", borderRadius: "5px", border: "1px solid #2A335C" }} />
                </span>
                <span style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                  <span
                    className="fk"
                    style={
                      { "--d": "1.14s", position: "relative", fontSize: "10px", color: "#8F98C2", alignSelf: "flex-start" } as CSSProperties
                    }
                  >
                    {"Date of birth"}
                  </span>
                  <span style={{ height: "18px", borderRadius: "5px", border: "1px solid #2A335C" }} />
                </span>
                <span style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                  <span
                    className="fk"
                    style={
                      { "--d": "1.32s", position: "relative", fontSize: "10px", color: "#8F98C2", alignSelf: "flex-start" } as CSSProperties
                    }
                  >
                    {"Gender"}
                  </span>
                  <span style={{ height: "18px", borderRadius: "5px", border: "1px solid #2A335C" }} />
                </span>
                <span style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                  <span
                    className="fk"
                    style={
                      { "--d": "1.50s", position: "relative", fontSize: "10px", color: "#8F98C2", alignSelf: "flex-start" } as CSSProperties
                    }
                  >
                    {"How did you hear about us?"}
                  </span>
                  <span style={{ height: "18px", borderRadius: "5px", border: "1px solid #2A335C" }} />
                </span>
                <span style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                  <span
                    className="fk"
                    style={
                      { "--d": "1.68s", position: "relative", fontSize: "10px", color: "#8F98C2", alignSelf: "flex-start" } as CSSProperties
                    }
                  >
                    {"Create a password"}
                  </span>
                  <span style={{ height: "18px", borderRadius: "5px", border: "1px solid #2A335C" }} />
                </span>
              </div>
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
                gap: "16px",
                boxShadow: "0 40px 100px rgba(31,79,224,0.25)",
              }}
            >
              <span style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span
                  style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.12em", color: "#8FA9FF" }}
                >
                  {"AFTER · ONE FIELD"}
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
              </span>{" "}
              <span
                style={{
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: "600",
                  fontSize: "26px",
                  lineHeight: "1.15",
                  letterSpacing: "-0.02em",
                  color: "#FFFFFF",
                }}
              >
                {"Enter your phone. We’ll send a code."}
              </span>
              <span
                style={{
                  height: "44px",
                  borderRadius: "10px",
                  border: "1px solid #3A4FB0",
                  display: "flex",
                  alignItems: "center",
                  padding: "0 14px",
                  fontSize: "15px",
                  color: "#A3ABCF",
                }}
              >
                {"+91"}
              </span>
              <span
                style={{
                  textAlign: "center",
                  fontSize: "14px",
                  fontWeight: "700",
                  color: "#0A0F24",
                  background: "#22D3EE",
                  borderRadius: "10px",
                  padding: "12px",
                }}
              >
                {"Continue"}
              </span>{" "}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "10px", marginTop: "auto" }}>
                <span
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "4px",
                    padding: "12px",
                    borderRadius: "12px",
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid #222B52",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#8F98C2" }}>{"Fields"}</span>
                  <span
                    style={{ fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "600", fontSize: "20px", color: "#FFFFFF" }}
                  >
                    {"7 → 1"}
                  </span>
                </span>
                <span
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "4px",
                    padding: "12px",
                    borderRadius: "12px",
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid #222B52",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#8F98C2" }}>{"Time"}</span>
                  <span
                    style={{ fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "600", fontSize: "20px", color: "#FFFFFF" }}
                  >
                    {"[XX]s → [X]s"}
                  </span>
                </span>
                <span
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "4px",
                    padding: "12px",
                    borderRadius: "12px",
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid #222B52",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#8F98C2" }}>{"Drop-offs"}</span>
                  <span
                    style={{ fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "600", fontSize: "20px", color: "#FFFFFF" }}
                  >
                    {"↓ [XX]%"}
                  </span>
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
              {"Six steps from problem to Figma file."}
            </h2>
          </div>{" "}
          <p style={{ margin: "0", maxWidth: "360px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
            {"Most projects take two to six weeks, depending on how many screens and how much testing."}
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
              d="M 98.3 110 C 161.3 38, 232.1 38, 295.0 110 C 357.9 182, 428.7 182, 491.7 110 C 554.6 38, 625.4 38, 688.3 110 C 751.3 182, 822.1 182, 885.0 110 C 947.9 38, 1018.7 38, 1081.7 110"
              fill="none"
              stroke="#C9D5FF"
              strokeWidth="3"
              strokeDasharray="2 10"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />{" "}
            <path
              className="hw-fill"
              d="M 98.3 110 C 161.3 38, 232.1 38, 295.0 110 C 357.9 182, 428.7 182, 491.7 110 C 554.6 38, 625.4 38, 688.3 110 C 751.3 182, 822.1 182, 885.0 110 C 947.9 38, 1018.7 38, 1081.7 110"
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
          <span className="hw-node on done" style={{ left: "8.333%" }}>
            <b>{"01"}</b>
          </span>
          <span className="hw-node" style={{ left: "25.000%" }}>
            <b>{"02"}</b>
          </span>
          <span className="hw-node" style={{ left: "41.667%" }}>
            <b>{"03"}</b>
          </span>
          <span className="hw-node" style={{ left: "58.333%" }}>
            <b>{"04"}</b>
          </span>
          <span className="hw-node" style={{ left: "75.000%" }}>
            <b>{"05"}</b>
          </span>
          <span className="hw-node" style={{ left: "91.667%" }}>
            <b>{"06"}</b>
          </span>{" "}
        </div>{" "}
        <div className="hw-grid" style={{ display: "grid", gridTemplateColumns: "repeat(6, minmax(0, 1fr))", gap: "12px" }}>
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
              {"Research"}
            </span>{" "}
            <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>
              {"Interviews, data and a look at competitors."}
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
              {"Flows"}
            </span>{" "}
            <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>{"The paths people take, step by step."}</span>{" "}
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
              {"Wireframes"}
            </span>{" "}
            <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>{"Layouts in grey, fast to change."}</span>{" "}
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
              {"Visual design"}
            </span>{" "}
            <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>{"Your brand, applied to every screen."}</span>{" "}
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
              {"Test"}
            </span>{" "}
            <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>{"Real people, real tasks, honest notes."}</span>{" "}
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
              {"Handoff"}
            </span>{" "}
            <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>{"Specs and assets, ready for developers."}</span>{" "}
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
              {"Design on its own, or with the build."}
            </h2>
          </div>{" "}
          <p style={{ margin: "0", maxWidth: "360px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
            {"You get a quote before work starts. The Figma files are yours once paid."}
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
                  src="/design/d0fdda97295f.svg"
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
                  src="/design/e07d171ca147.svg"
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
                {"UX audit"}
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
              <span style={{ fontSize: "13px", color: "#5A6178" }}>{"One-time · GST included"}</span>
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
                {"Review of your app or site"}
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
                {"Heatmaps and analytics checked"}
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
                {"Top issues, ranked"}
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
                {"Fixes shown as quick mock-ups"}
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
                  src="/design/d0fdda97295f.svg"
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
                  src="/design/04d4d3cac613.svg"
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
                  src="/design/90ef12358c80.svg"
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
                {"Product design"}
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
                {"₹[X,XX,000]"}
              </span>
              <span style={{ fontSize: "13px", color: "#A3ABCF" }}>{"Per project · GST included"}</span>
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
                {"Research and user flows"}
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
                {"Wireframes and visual design"}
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
                {"Clickable prototype and testing"}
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
                {"Design system and handoff"}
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
              {"NEED IT BUILT?"}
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
              {"We build what we design."}
            </span>{" "}
            <span style={{ fontSize: "15px", lineHeight: "1.6", color: "#5A6178" }}>
              {"Our developers take the Figma file straight to a website or an app, with no lost details."}
            </span>{" "}
            <div style={{ flex: "1", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "120px" }}>
              <span style={{ display: "flex", gap: "10px" }}>
                <img
                  src="/design/34e16811d11e.svg"
                  alt=""
                  width="30"
                  height="30"
                  style={{ width: "30px", height: "30px", display: "block", flex: "none" }}
                />
                <img
                  src="/design/545e637ce87c.svg"
                  alt=""
                  width="30"
                  height="30"
                  style={{ width: "30px", height: "30px", display: "block", flex: "none" }}
                />
                <img
                  src="/design/1de02ddde4e8.svg"
                  alt=""
                  width="30"
                  height="30"
                  style={{ width: "30px", height: "30px", display: "block", flex: "none" }}
                />
                <img
                  src="/design/9a2cbb34c3f4.svg"
                  alt=""
                  width="30"
                  height="30"
                  style={{ width: "30px", height: "30px", display: "block", flex: "none" }}
                />
              </span>
            </div>{" "}
            <Link
              href="/services/app-development"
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
              {"App development "}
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
                    {"Both."}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "24px",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {"What’s the difference between UI and UX?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"UX is how it works and feels to use. UI is how it looks. We do both, together."}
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
                    {"Do I get the Figma files?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"Yes. Every screen, component and prototype, in your own Figma account."}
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
                    {"Do you test with real users?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"Yes. A small round of testing with people who match your customers, before anything is built."}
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
                    {"2–6 weeks."}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "24px",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {"How long does it take?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"Depends on the number of screens and testing rounds. You get a timeline with your quote."}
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
                    {"Can you redesign an existing app or site?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"Yes. We start with an audit of what you have, then fix what matters most."}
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
                    {"Can you build it too?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"Yes. Our development team builds websites and apps from the same designs."}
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
              {"Tell us what you’re designing and who it’s for. We’ll send a short plan and one fixed price."}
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
              <select name="service" defaultValue={"UI/UX design"}>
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
