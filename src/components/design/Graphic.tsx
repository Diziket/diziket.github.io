"use client";
// Generated from the design export (Graphic). Edit the copy here; layout and styles come from the design.
/* eslint-disable @typescript-eslint/no-explicit-any, @next/next/no-img-element */
import { type CSSProperties } from "react";
import Link from "next/link";
import { useDC } from "./dc";
import { Component } from "./Graphic.logic";
import "./Graphic.css";

export function GraphicPage() {
  const { prRef, hwRef, ...v }: any = useDC(Component);
  return (
    <div
      className="dz dz-graphic"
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
            {"GRAPHIC DESIGN · NEW DELHI"}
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
            {"Design that gets "}
            <span style={{ color: "#1F4FE0" }}>{"noticed."}</span>
            {" Then remembered."}
          </h1>{" "}
          <p className="up d2" style={{ margin: "0", maxWidth: "520px", fontSize: "19px", lineHeight: "1.6", color: "#5A6178" }}>
            {
              "Social posts, thumbnails, menus, brochures, ads and slides, designed around your brand so every piece looks like it came from the same place."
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
              {"See what we design"}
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
                  src="/design/ded7bcf9e379.svg"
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
                  src="/design/197e94ef8c31.svg"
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
                  src="/design/51e9a08b3317.svg"
                  alt=""
                  width="18"
                  height="18"
                  style={{ width: "18px", height: "18px", display: "block", flex: "none" }}
                />
              </span>
            </span>
            <span style={{ fontSize: "14px", color: "#5A6178" }}>{"Made in the tools the pros use"}</span>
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
                  src="/design/d0fdda97295f.svg"
                  alt=""
                  width="18"
                  height="18"
                  style={{ width: "18px", height: "18px", display: "block", flex: "none" }}
                />
                <span style={{ fontSize: "13px", fontWeight: "600" }}>{"Halfmoon Coffee · Launch kit"}</span>
              </span>{" "}
              <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span style={{ display: "flex" }}>
                  <span
                    style={{
                      width: "22px",
                      height: "22px",
                      borderRadius: "50%",
                      background: "#1F4FE0",
                      border: "2px solid #FFFFFF",
                      marginLeft: "-6px",
                      fontSize: "10px",
                      fontWeight: "700",
                      color: "#FFFFFF",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {"D"}
                  </span>
                  <span
                    style={{
                      width: "22px",
                      height: "22px",
                      borderRadius: "50%",
                      background: "#B5502B",
                      border: "2px solid #FFFFFF",
                      marginLeft: "-6px",
                      fontSize: "10px",
                      fontWeight: "700",
                      color: "#FFFFFF",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {"R"}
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
                  {"Sample work"}
                </span>
              </span>{" "}
            </div>{" "}
            <div
              className="gd-canvas"
              style={{
                position: "relative",
                height: "340px",
                backgroundColor: "#EFEEEA",
                backgroundImage: "radial-gradient(#DAD7CF 1px, transparent 1.2px)",
                backgroundSize: "16px 16px",
              }}
            >
              {" "}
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
                <div
                  style={{
                    width: "250px",
                    height: "250px",
                    background: "#FBF8F2",
                    boxShadow: "0 1px 2px rgba(28,31,27,0.08), 0 12px 28px rgba(28,31,27,0.12)",
                    padding: "18px",
                    boxSizing: "border-box",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    color: "#1C1F1B",
                  }}
                >
                  {" "}
                  <span style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                      <svg viewBox="0 0 100 100" width="18" height="18" aria-hidden="true" style={{ display: "block", flex: "none" }}>
                        <circle cx="50" cy="50" r="44" fill="none" stroke="#1C1F1B" strokeWidth="7" />
                        <path d="M50 6 A44 44 0 0 1 50 94 Z" fill="#1C1F1B" />
                      </svg>
                      <span style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                        <span
                          style={{
                            fontFamily: "var(--font-inter-tight), sans-serif",
                            fontWeight: "700",
                            fontSize: "14.040000000000001px",
                            lineHeight: "1",
                            letterSpacing: "-0.035em",
                            color: "#1C1F1B",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {"halfmoon"}
                        </span>
                      </span>
                    </span>
                    <span
                      style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "9px", letterSpacing: "0.12em", color: "#6B6457" }}
                    >
                      {"ROAST NO. 14"}
                    </span>
                  </span>{" "}
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "38px",
                      lineHeight: "0.95",
                      letterSpacing: "-0.045em",
                    }}
                  >
                    {"Coorg,"}
                    <br />
                    {"washed."}
                  </span>{" "}
                  <span style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span style={{ display: "block", height: "1px", background: "#D9CFBE" }} />
                    <span
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1.4fr 1fr 1fr",
                        gap: "8px",
                        fontSize: "10px",
                        lineHeight: "1.35",
                        color: "#4A463F",
                      }}
                    >
                      <span>
                        <span
                          style={{
                            display: "block",
                            fontFamily: "var(--font-jetbrains), monospace",
                            fontSize: "8px",
                            letterSpacing: "0.1em",
                            color: "#8A8375",
                          }}
                        >
                          {"NOTES"}
                        </span>
                        {"Cocoa, orange peel"}
                      </span>
                      <span>
                        <span
                          style={{
                            display: "block",
                            fontFamily: "var(--font-jetbrains), monospace",
                            fontSize: "8px",
                            letterSpacing: "0.1em",
                            color: "#8A8375",
                          }}
                        >
                          {"ROAST"}
                        </span>
                        {"Medium"}
                      </span>
                      <span>
                        <span
                          style={{
                            display: "block",
                            fontFamily: "var(--font-jetbrains), monospace",
                            fontSize: "8px",
                            letterSpacing: "0.1em",
                            color: "#8A8375",
                          }}
                        >
                          {"250 G"}
                        </span>
                        {"₹[XXX]"}
                      </span>
                    </span>
                  </span>{" "}
                  <span style={{ fontSize: "10px", fontWeight: "600", color: "#B5502B" }}>{"Out Friday →"}</span>{" "}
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
                <div
                  style={{
                    width: "320px",
                    height: "180px",
                    background: "#1C1F1B",
                    position: "relative",
                    overflow: "hidden",
                    boxShadow: "0 1px 2px rgba(28,31,27,0.08), 0 12px 28px rgba(28,31,27,0.12)",
                  }}
                >
                  {" "}
                  <span style={{ position: "absolute", right: "-46px", top: "-20px", opacity: "0.95" }}>
                    <svg viewBox="0 0 100 100" width="210" height="210" aria-hidden="true" style={{ display: "block", flex: "none" }}>
                      <circle cx="50" cy="50" r="44" fill="none" stroke="#B5502B" strokeWidth="7" />
                      <path d="M50 6 A44 44 0 0 1 50 94 Z" fill="#B5502B" />
                    </svg>
                  </span>{" "}
                  <span
                    style={{
                      position: "absolute",
                      left: "18px",
                      top: "22px",
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "700",
                      fontSize: "34px",
                      lineHeight: "0.92",
                      letterSpacing: "-0.04em",
                      color: "#F2ECE1",
                    }}
                  >
                    {"7 pour-"}
                    <br />
                    {"overs."}
                    <br />
                    <span style={{ color: "#C99A4E" }}>{"1 winner."}</span>
                  </span>{" "}
                  <span
                    style={{
                      position: "absolute",
                      right: "8px",
                      bottom: "8px",
                      fontSize: "11px",
                      color: "#FFFFFF",
                      background: "rgba(0,0,0,0.8)",
                      borderRadius: "3px",
                      padding: "2px 6px",
                    }}
                  >
                    {"14:32"}
                  </span>{" "}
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
                <div style={{ position: "relative", width: "300px", height: "210px" }}>
                  {" "}
                  <div
                    style={{
                      position: "absolute",
                      left: "0",
                      top: "0",
                      width: "240px",
                      height: "137px",
                      background: "#2E4636",
                      boxShadow: "0 1px 2px rgba(28,31,27,0.08), 0 12px 28px rgba(28,31,27,0.12)",
                      transform: "rotate(-5deg)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <svg viewBox="0 0 100 100" width="46" height="46" aria-hidden="true" style={{ display: "block", flex: "none" }}>
                      <circle cx="50" cy="50" r="44" fill="none" stroke="#F2ECE1" strokeWidth="7" />
                      <path d="M50 6 A44 44 0 0 1 50 94 Z" fill="#F2ECE1" />
                    </svg>
                  </div>{" "}
                  <div
                    style={{
                      position: "absolute",
                      right: "0",
                      bottom: "0",
                      width: "240px",
                      height: "137px",
                      background: "#FBF8F2",
                      boxShadow: "0 1px 2px rgba(28,31,27,0.08), 0 12px 28px rgba(28,31,27,0.12)",
                      transform: "rotate(3deg)",
                      padding: "16px 18px",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    }}
                  >
                    {" "}
                    <span style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                      <span style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                        <strong style={{ fontSize: "13px", color: "#1C1F1B" }}>{"Riya Malhotra"}</strong>
                        <span style={{ fontSize: "10px", color: "#6B6457" }}>{"Head roaster"}</span>
                      </span>
                      <svg viewBox="0 0 100 100" width="18" height="18" aria-hidden="true" style={{ display: "block", flex: "none" }}>
                        <circle cx="50" cy="50" r="44" fill="none" stroke="#1C1F1B" strokeWidth="7" />
                        <path d="M50 6 A44 44 0 0 1 50 94 Z" fill="#1C1F1B" />
                      </svg>
                    </span>{" "}
                    <span
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "3px",
                        fontSize: "9.5px",
                        color: "#4A463F",
                        fontFamily: "var(--font-jetbrains), monospace",
                        letterSpacing: "0.02em",
                      }}
                    >
                      {"+91 969 631 5698"}
                      <span>{"riya@halfmoon.coffee"}</span>
                      <span>{"Hauz Khas Village, New Delhi"}</span>
                    </span>{" "}
                  </div>{" "}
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
                <div
                  style={{
                    width: "210px",
                    height: "280px",
                    background: "#FBF8F2",
                    boxShadow: "0 1px 2px rgba(28,31,27,0.08), 0 12px 28px rgba(28,31,27,0.12)",
                    padding: "20px 18px",
                    boxSizing: "border-box",
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                  }}
                >
                  {" "}
                  <span style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span
                      style={{
                        fontFamily: "var(--font-inter-tight), sans-serif",
                        fontWeight: "700",
                        fontSize: "18px",
                        lineHeight: "1",
                        letterSpacing: "-0.035em",
                        color: "#1C1F1B",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {"halfmoon"}
                    </span>
                    <span
                      style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "8px", letterSpacing: "0.2em", color: "#B5502B" }}
                    >
                      {"MENU"}
                    </span>
                  </span>
                  <span style={{ display: "block", height: "1px", background: "#D9CFBE" }} />{" "}
                  <span
                    style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "8px", letterSpacing: "0.16em", color: "#8A8375" }}
                  >
                    {"ESPRESSO"}
                  </span>
                  <span style={{ display: "flex", alignItems: "baseline", gap: "4px", fontSize: "10px", color: "#1C1F1B" }}>
                    <span>{"Espresso"}</span>
                    <span style={{ flex: "1", borderBottom: "1px dotted #B9AE9C", transform: "translateY(-2px)" }} />
                    <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "9px" }}>{"180"}</span>
                  </span>
                  <span style={{ display: "flex", alignItems: "baseline", gap: "4px", fontSize: "10px", color: "#1C1F1B" }}>
                    <span>{"Cortado"}</span>
                    <span style={{ flex: "1", borderBottom: "1px dotted #B9AE9C", transform: "translateY(-2px)" }} />
                    <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "9px" }}>{"220"}</span>
                  </span>
                  <span style={{ display: "flex", alignItems: "baseline", gap: "4px", fontSize: "10px", color: "#1C1F1B" }}>
                    <span>{"Flat white"}</span>
                    <span style={{ flex: "1", borderBottom: "1px dotted #B9AE9C", transform: "translateY(-2px)" }} />
                    <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "9px" }}>{"240"}</span>
                  </span>
                  <span style={{ display: "flex", alignItems: "baseline", gap: "4px", fontSize: "10px", color: "#1C1F1B" }}>
                    <span>{"Oat latte"}</span>
                    <span style={{ flex: "1", borderBottom: "1px dotted #B9AE9C", transform: "translateY(-2px)" }} />
                    <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "9px" }}>{"260"}</span>
                  </span>{" "}
                  <span
                    style={{
                      fontFamily: "var(--font-jetbrains), monospace",
                      fontSize: "8px",
                      letterSpacing: "0.16em",
                      color: "#8A8375",
                      marginTop: "4px",
                    }}
                  >
                    {"FILTER"}
                  </span>
                  <span style={{ display: "flex", alignItems: "baseline", gap: "4px", fontSize: "10px", color: "#1C1F1B" }}>
                    <span>{"Pour-over"}</span>
                    <span style={{ flex: "1", borderBottom: "1px dotted #B9AE9C", transform: "translateY(-2px)" }} />
                    <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "9px" }}>{"260"}</span>
                  </span>
                  <span style={{ display: "flex", alignItems: "baseline", gap: "4px", fontSize: "10px", color: "#1C1F1B" }}>
                    <span>{"Cold brew"}</span>
                    <span style={{ flex: "1", borderBottom: "1px dotted #B9AE9C", transform: "translateY(-2px)" }} />
                    <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "9px" }}>{"250"}</span>
                  </span>{" "}
                  <span style={{ marginTop: "auto", display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
                    <svg viewBox="0 0 100 100" width="16" height="16" aria-hidden="true" style={{ display: "block", flex: "none" }}>
                      <circle cx="50" cy="50" r="44" fill="none" stroke="#B5502B" strokeWidth="7" />
                      <path d="M50 6 A44 44 0 0 1 50 94 Z" fill="#B5502B" />
                    </svg>
                    <span style={{ fontSize: "8px", color: "#8A8375" }}>{"Sample menu"}</span>
                  </span>{" "}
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
                <div style={{ display: "flex", gap: "16px", alignItems: "flex-end" }}>
                  {" "}
                  <div
                    style={{
                      width: "160px",
                      height: "160px",
                      background: "#B5502B",
                      boxShadow: "0 1px 2px rgba(28,31,27,0.08), 0 12px 28px rgba(28,31,27,0.12)",
                      padding: "14px",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      color: "#F2ECE1",
                    }}
                  >
                    <svg viewBox="0 0 100 100" width="20" height="20" aria-hidden="true" style={{ display: "block", flex: "none" }}>
                      <circle cx="50" cy="50" r="44" fill="none" stroke="#F2ECE1" strokeWidth="7" />
                      <path d="M50 6 A44 44 0 0 1 50 94 Z" fill="#F2ECE1" />
                    </svg>
                    <span
                      style={{
                        fontFamily: "var(--font-inter-tight), sans-serif",
                        fontWeight: "700",
                        fontSize: "22px",
                        lineHeight: "0.95",
                        letterSpacing: "-0.04em",
                      }}
                    >
                      {"Fresh roast,"}
                      <br />
                      {"every Friday."}
                    </span>
                    <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "9px", letterSpacing: "0.08em" }}>
                      {"HALFMOON.COFFEE"}
                    </span>
                  </div>{" "}
                  <div
                    style={{
                      width: "104px",
                      height: "186px",
                      background: "#2E4636",
                      boxShadow: "0 1px 2px rgba(28,31,27,0.08), 0 12px 28px rgba(28,31,27,0.12)",
                      padding: "12px",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      color: "#F2ECE1",
                    }}
                  >
                    <span
                      style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "8px", letterSpacing: "0.14em", color: "#C99A4E" }}
                    >
                      {"NEW ROAST"}
                    </span>
                    <span
                      style={{
                        fontFamily: "var(--font-inter-tight), sans-serif",
                        fontWeight: "700",
                        fontSize: "18px",
                        lineHeight: "0.95",
                        letterSpacing: "-0.04em",
                      }}
                    >
                      {"Coorg,"}
                      <br />
                      {"washed."}
                    </span>
                    <span style={{ fontSize: "10px", fontWeight: "600" }}>{"Order beans →"}</span>
                  </div>{" "}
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
                <div
                  style={{
                    width: "300px",
                    background: "#FBF8F2",
                    boxShadow: "0 1px 2px rgba(28,31,27,0.08), 0 12px 28px rgba(28,31,27,0.12)",
                    padding: "18px 20px",
                    boxSizing: "border-box",
                    display: "flex",
                    flexDirection: "column",
                    gap: "11px",
                  }}
                >
                  {" "}
                  <span style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                    <span
                      style={{
                        fontFamily: "var(--font-inter-tight), sans-serif",
                        fontWeight: "600",
                        fontSize: "18px",
                        letterSpacing: "-0.03em",
                        color: "#1C1F1B",
                      }}
                    >
                      {"Brew ratios"}
                    </span>
                    <span
                      style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "8px", letterSpacing: "0.12em", color: "#8A8375" }}
                    >
                      {"COFFEE : WATER"}
                    </span>
                  </span>
                  <span style={{ display: "block", height: "1px", background: "#D9CFBE" }} />{" "}
                  <span
                    style={{
                      display: "grid",
                      gridTemplateColumns: "78px 1fr 38px",
                      alignItems: "center",
                      gap: "8px",
                      fontSize: "10.5px",
                      color: "#1C1F1B",
                    }}
                  >
                    <span>{"Espresso"}</span>
                    <span style={{ display: "flex", gap: "2px" }}>
                      <span style={{ width: "5px", height: "10px", background: "#B5502B", opacity: "1" }} />
                      <span style={{ width: "5px", height: "10px", background: "#1C1F1B", opacity: "0.75" }} />
                      <span style={{ width: "5px", height: "10px", background: "#1C1F1B", opacity: "0.75" }} />
                    </span>
                    <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "9px", textAlign: "right" }}>{"1 : 2"}</span>
                  </span>
                  <span
                    style={{
                      display: "grid",
                      gridTemplateColumns: "78px 1fr 38px",
                      alignItems: "center",
                      gap: "8px",
                      fontSize: "10.5px",
                      color: "#1C1F1B",
                    }}
                  >
                    <span>{"Pour-over"}</span>
                    <span style={{ display: "flex", gap: "2px" }}>
                      <span style={{ width: "5px", height: "10px", background: "#B5502B", opacity: "1" }} />
                      <span style={{ width: "5px", height: "10px", background: "#1C1F1B", opacity: "0.75" }} />
                      <span style={{ width: "5px", height: "10px", background: "#1C1F1B", opacity: "0.75" }} />
                      <span style={{ width: "5px", height: "10px", background: "#1C1F1B", opacity: "0.75" }} />
                      <span style={{ width: "5px", height: "10px", background: "#1C1F1B", opacity: "0.75" }} />
                      <span style={{ width: "5px", height: "10px", background: "#1C1F1B", opacity: "0.75" }} />
                      <span style={{ width: "5px", height: "10px", background: "#1C1F1B", opacity: "0.75" }} />
                      <span style={{ width: "5px", height: "10px", background: "#1C1F1B", opacity: "0.75" }} />
                      <span style={{ width: "5px", height: "10px", background: "#1C1F1B", opacity: "0.75" }} />
                      <span style={{ width: "5px", height: "10px", background: "#1C1F1B", opacity: "0.75" }} />
                      <span style={{ width: "5px", height: "10px", background: "#1C1F1B", opacity: "0.75" }} />
                      <span style={{ width: "5px", height: "10px", background: "#1C1F1B", opacity: "0.75" }} />
                      <span style={{ width: "5px", height: "10px", background: "#1C1F1B", opacity: "0.75" }} />
                      <span style={{ width: "5px", height: "10px", background: "#1C1F1B", opacity: "0.75" }} />
                      <span style={{ width: "5px", height: "10px", background: "#1C1F1B", opacity: "0.75" }} />
                      <span style={{ width: "5px", height: "10px", background: "#1C1F1B", opacity: "0.75" }} />
                      <span style={{ width: "5px", height: "10px", background: "#1C1F1B", opacity: "0.75" }} />
                    </span>
                    <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "9px", textAlign: "right" }}>{"1 : 16"}</span>
                  </span>
                  <span
                    style={{
                      display: "grid",
                      gridTemplateColumns: "78px 1fr 38px",
                      alignItems: "center",
                      gap: "8px",
                      fontSize: "10.5px",
                      color: "#1C1F1B",
                    }}
                  >
                    <span>{"French press"}</span>
                    <span style={{ display: "flex", gap: "2px" }}>
                      <span style={{ width: "5px", height: "10px", background: "#B5502B", opacity: "1" }} />
                      <span style={{ width: "5px", height: "10px", background: "#1C1F1B", opacity: "0.75" }} />
                      <span style={{ width: "5px", height: "10px", background: "#1C1F1B", opacity: "0.75" }} />
                      <span style={{ width: "5px", height: "10px", background: "#1C1F1B", opacity: "0.75" }} />
                      <span style={{ width: "5px", height: "10px", background: "#1C1F1B", opacity: "0.75" }} />
                      <span style={{ width: "5px", height: "10px", background: "#1C1F1B", opacity: "0.75" }} />
                      <span style={{ width: "5px", height: "10px", background: "#1C1F1B", opacity: "0.75" }} />
                      <span style={{ width: "5px", height: "10px", background: "#1C1F1B", opacity: "0.75" }} />
                      <span style={{ width: "5px", height: "10px", background: "#1C1F1B", opacity: "0.75" }} />
                      <span style={{ width: "5px", height: "10px", background: "#1C1F1B", opacity: "0.75" }} />
                      <span style={{ width: "5px", height: "10px", background: "#1C1F1B", opacity: "0.75" }} />
                      <span style={{ width: "5px", height: "10px", background: "#1C1F1B", opacity: "0.75" }} />
                      <span style={{ width: "5px", height: "10px", background: "#1C1F1B", opacity: "0.75" }} />
                      <span style={{ width: "5px", height: "10px", background: "#1C1F1B", opacity: "0.75" }} />
                      <span style={{ width: "5px", height: "10px", background: "#1C1F1B", opacity: "0.75" }} />
                      <span style={{ width: "5px", height: "10px", background: "#1C1F1B", opacity: "0.75" }} />
                    </span>
                    <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "9px", textAlign: "right" }}>{"1 : 15"}</span>
                  </span>
                  <span
                    style={{
                      display: "grid",
                      gridTemplateColumns: "78px 1fr 38px",
                      alignItems: "center",
                      gap: "8px",
                      fontSize: "10.5px",
                      color: "#1C1F1B",
                    }}
                  >
                    <span>{"Cold brew"}</span>
                    <span style={{ display: "flex", gap: "2px" }}>
                      <span style={{ width: "5px", height: "10px", background: "#B5502B", opacity: "1" }} />
                      <span style={{ width: "5px", height: "10px", background: "#1C1F1B", opacity: "0.75" }} />
                      <span style={{ width: "5px", height: "10px", background: "#1C1F1B", opacity: "0.75" }} />
                      <span style={{ width: "5px", height: "10px", background: "#1C1F1B", opacity: "0.75" }} />
                      <span style={{ width: "5px", height: "10px", background: "#1C1F1B", opacity: "0.75" }} />
                      <span style={{ width: "5px", height: "10px", background: "#1C1F1B", opacity: "0.75" }} />
                      <span style={{ width: "5px", height: "10px", background: "#1C1F1B", opacity: "0.75" }} />
                      <span style={{ width: "5px", height: "10px", background: "#1C1F1B", opacity: "0.75" }} />
                      <span style={{ width: "5px", height: "10px", background: "#1C1F1B", opacity: "0.75" }} />
                    </span>
                    <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "9px", textAlign: "right" }}>{"1 : 8"}</span>
                  </span>{" "}
                  <span style={{ fontSize: "8px", color: "#8A8375" }}>{"Each bar = 1 part. Sample infographic."}</span>{" "}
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
                <div
                  style={{
                    width: "320px",
                    height: "180px",
                    background: "#FBF8F2",
                    boxShadow: "0 1px 2px rgba(28,31,27,0.08), 0 12px 28px rgba(28,31,27,0.12)",
                    padding: "18px 20px",
                    boxSizing: "border-box",
                    display: "grid",
                    gridTemplateColumns: "1fr 104px",
                    gap: "16px",
                  }}
                >
                  {" "}
                  <span style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                    <span
                      style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "8px", letterSpacing: "0.14em", color: "#B5502B" }}
                    >
                      {"WHOLESALE · 03"}
                    </span>
                    <span
                      style={{
                        fontFamily: "var(--font-inter-tight), sans-serif",
                        fontWeight: "600",
                        fontSize: "21px",
                        lineHeight: "1",
                        letterSpacing: "-0.035em",
                        color: "#1C1F1B",
                      }}
                    >
                      {"Roasted for the cafés of Delhi."}
                    </span>
                    <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                      <svg viewBox="0 0 100 100" width="12" height="12" aria-hidden="true" style={{ display: "block", flex: "none" }}>
                        <circle cx="50" cy="50" r="44" fill="none" stroke="#1C1F1B" strokeWidth="7" />
                        <path d="M50 6 A44 44 0 0 1 50 94 Z" fill="#1C1F1B" />
                      </svg>
                      <span style={{ fontSize: "9px", color: "#6B6457" }}>{"halfmoon"}</span>
                    </span>
                  </span>{" "}
                  <span
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "flex-end",
                      gap: "4px",
                      borderLeft: "1px solid #D9CFBE",
                      paddingLeft: "14px",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--font-inter-tight), sans-serif",
                        fontWeight: "600",
                        fontSize: "40px",
                        letterSpacing: "-0.05em",
                        lineHeight: "0.9",
                        color: "#1C1F1B",
                      }}
                    >
                      {"[XX]"}
                    </span>
                    <span style={{ fontSize: "9px", color: "#6B6457" }}>{"partner cafés"}</span>
                  </span>{" "}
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
                <div
                  style={{
                    width: "300px",
                    background: "#FFFFFF",
                    border: "1px solid #E6E1D7",
                    boxShadow: "0 1px 2px rgba(28,31,27,0.08), 0 12px 28px rgba(28,31,27,0.12)",
                    overflow: "hidden",
                  }}
                >
                  {" "}
                  <div style={{ padding: "9px 14px", fontSize: "10.5px", color: "#6B6457", borderBottom: "1px solid #EEE9E0" }}>
                    {"halfmoon · "}
                    <strong style={{ color: "#1C1F1B" }}>{"The Friday roast"}</strong>
                  </div>{" "}
                  <div
                    style={{
                      height: "96px",
                      background: "#1C1F1B",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "0 20px",
                      overflow: "hidden",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--font-inter-tight), sans-serif",
                        fontWeight: "700",
                        fontSize: "24px",
                        color: "#F2ECE1",
                        lineHeight: "0.95",
                        letterSpacing: "-0.04em",
                      }}
                    >
                      {"The Friday"}
                      <br />
                      {"roast."}
                    </span>
                    <span style={{ marginRight: "-40px" }}>
                      <svg viewBox="0 0 100 100" width="110" height="110" aria-hidden="true" style={{ display: "block", flex: "none" }}>
                        <circle cx="50" cy="50" r="44" fill="none" stroke="#B5502B" strokeWidth="7" />
                        <path d="M50 6 A44 44 0 0 1 50 94 Z" fill="#B5502B" />
                      </svg>
                    </span>
                  </div>{" "}
                  <div style={{ padding: "12px 14px", display: "flex", flexDirection: "column", gap: "6px" }}>
                    <span style={{ fontSize: "11px", color: "#1C1F1B" }}>{"This week: Coorg, washed. Cocoa and orange peel."}</span>
                    <span style={{ height: "4px", width: "80%", background: "#EEE9E0" }} />
                    <span
                      style={{
                        alignSelf: "flex-start",
                        marginTop: "4px",
                        fontSize: "10px",
                        fontWeight: "600",
                        color: "#F2ECE1",
                        background: "#B5502B",
                        padding: "6px 11px",
                      }}
                    >
                      {"Order beans"}
                    </span>
                  </div>{" "}
                </div>
              </div>{" "}
              <span
                aria-hidden="true"
                className="gd-cur"
                style={{
                  position: "absolute",
                  left: "0",
                  top: "0",
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "2px",
                  pointerEvents: "none",
                }}
              >
                <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                  <path d="M4 3l7 17 2.5-7 7-2.5z" fill="#1F4FE0" stroke="#FFFFFF" strokeWidth="1.5" strokeLinejoin="round" />
                </svg>
                <span
                  style={{
                    marginTop: "14px",
                    fontSize: "11px",
                    fontWeight: "600",
                    color: "#FFFFFF",
                    background: "#1F4FE0",
                    borderRadius: "6px 6px 6px 2px",
                    padding: "3px 7px",
                  }}
                >
                  {"Diziket"}
                </span>
              </span>{" "}
            </div>{" "}
            <div
              role="group"
              aria-label="Choose a format"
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
                {"Instagram post"}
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
                {"YouTube thumbnail"}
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
                {"Business card"}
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
                {"Menu"}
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
                {"Ads"}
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
                {"Infographic"}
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
                {"Slides"}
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
                {"Email"}
              </button>
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <section aria-label="Made in, and made for" style={{ paddingTop: "56px" }}>
        {" "}
        <p style={{ margin: "0 0 18px", textAlign: "center", fontSize: "14px", color: "#5A6178" }}>{"Made in, and made for"}</p>{" "}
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
                  {"Photoshop"}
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
                  {"InDesign"}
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
                  {"Canva"}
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
                  {"WhatsApp"}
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
                  src="/design/51e9a08b3317.svg"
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
                  {"Behance"}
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
                  src="/design/4d20e09f4a8e.svg"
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
                  {"Dribbble"}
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
                  {"Photoshop"}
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
                  {"InDesign"}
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
                <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#C9D5FF", flex: "none" }} />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Canva"}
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
                  {"WhatsApp"}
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
                  src="/design/51e9a08b3317.svg"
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
                  {"Behance"}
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
                  src="/design/4d20e09f4a8e.svg"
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
                  {"Dribbble"}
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
                  {"Photoshop"}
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
                  {"InDesign"}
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
                <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#C9D5FF", flex: "none" }} />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Canva"}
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
                  {"WhatsApp"}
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
                  src="/design/51e9a08b3317.svg"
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
                  {"Behance"}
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
                  src="/design/4d20e09f4a8e.svg"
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
                  {"Dribbble"}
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
                  {"Photoshop"}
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
                  {"InDesign"}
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
                <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#C9D5FF", flex: "none" }} />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Canva"}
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
                  {"WhatsApp"}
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
                  src="/design/51e9a08b3317.svg"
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
                  {"Behance"}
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
                  src="/design/4d20e09f4a8e.svg"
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
                  {"Dribbble"}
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
            {"Everything your brand puts out."}
          </h2>
          <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.6", color: "#5A6178" }}>
            {"One team for the posts, the print and the pitch deck, so it all looks like you."}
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
              <div style={{ display: "flex", gap: "12px", width: "100%" }}>
                <div
                  className="fx-m"
                  style={
                    {
                      "--i": "0",
                      flex: "1",
                      aspectRatio: "1",
                      maxHeight: "140px",
                      background: "#FBF8F2",
                      border: "1px solid rgba(28,31,27,0.08)",
                      position: "relative",
                      overflow: "hidden",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      padding: "10px",
                      boxSizing: "border-box",
                    } as CSSProperties
                  }
                >
                  <span style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <svg viewBox="0 0 100 100" width="12" height="12" aria-hidden="true" style={{ display: "block", flex: "none" }}>
                      <circle cx="50" cy="50" r="44" fill="none" stroke="#1C1F1B" strokeWidth="7" />
                      <path d="M50 6 A44 44 0 0 1 50 94 Z" fill="#1C1F1B" />
                    </svg>
                    <span style={{ fontSize: "9px", color: "#1C1F1B", opacity: "0.8" }}>{"♥ [XXX]"}</span>
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "700",
                      fontSize: "17px",
                      lineHeight: "0.95",
                      letterSpacing: "-0.04em",
                      color: "#1C1F1B",
                    }}
                  >
                    {"Coorg,"}
                    <br />
                    {"washed."}
                  </span>
                </div>
                <div
                  className="fx-m"
                  style={
                    {
                      "--i": "1",
                      flex: "1",
                      aspectRatio: "1",
                      maxHeight: "140px",
                      background: "#2E4636",
                      border: "1px solid rgba(28,31,27,0.08)",
                      position: "relative",
                      overflow: "hidden",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      padding: "10px",
                      boxSizing: "border-box",
                    } as CSSProperties
                  }
                >
                  <span style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <svg viewBox="0 0 100 100" width="12" height="12" aria-hidden="true" style={{ display: "block", flex: "none" }}>
                      <circle cx="50" cy="50" r="44" fill="none" stroke="#F2ECE1" strokeWidth="7" />
                      <path d="M50 6 A44 44 0 0 1 50 94 Z" fill="#F2ECE1" />
                    </svg>
                    <span style={{ fontSize: "9px", color: "#F2ECE1", opacity: "0.8" }}>{"♥ [XX]"}</span>
                  </span>
                  <span style={{ alignSelf: "center", marginBottom: "8px" }}>
                    <svg viewBox="0 0 100 100" width="44" height="44" aria-hidden="true" style={{ display: "block", flex: "none" }}>
                      <circle cx="50" cy="50" r="44" fill="none" stroke="#F2ECE1" strokeWidth="7" />
                      <path d="M50 6 A44 44 0 0 1 50 94 Z" fill="#F2ECE1" />
                    </svg>
                  </span>
                </div>
                <div
                  className="fx-m"
                  style={
                    {
                      "--i": "2",
                      flex: "1",
                      aspectRatio: "1",
                      maxHeight: "140px",
                      background: "#B5502B",
                      border: "1px solid rgba(28,31,27,0.08)",
                      position: "relative",
                      overflow: "hidden",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      padding: "10px",
                      boxSizing: "border-box",
                    } as CSSProperties
                  }
                >
                  <span style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <svg viewBox="0 0 100 100" width="12" height="12" aria-hidden="true" style={{ display: "block", flex: "none" }}>
                      <circle cx="50" cy="50" r="44" fill="none" stroke="#F2ECE1" strokeWidth="7" />
                      <path d="M50 6 A44 44 0 0 1 50 94 Z" fill="#F2ECE1" />
                    </svg>
                    <span style={{ fontSize: "9px", color: "#F2ECE1", opacity: "0.8" }}>{"♥ [XXX]"}</span>
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "700",
                      fontSize: "17px",
                      lineHeight: "0.95",
                      letterSpacing: "-0.04em",
                      color: "#F2ECE1",
                    }}
                  >
                    {"Friday"}
                    <br />
                    {"drop."}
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
                {"Social media posts"}
              </h3>
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A6178" }}>
                {"Posts, reels covers and stories in your colours, ready to schedule."}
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
                  aspectRatio: "16/9",
                  maxHeight: "140px",
                  background: "#1C1F1B",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <span style={{ position: "absolute", right: "-30px", top: "-14px" }}>
                  <svg viewBox="0 0 100 100" width="150" height="150" aria-hidden="true" style={{ display: "block", flex: "none" }}>
                    <circle cx="50" cy="50" r="44" fill="none" stroke="#B5502B" strokeWidth="7" />
                    <path d="M50 6 A44 44 0 0 1 50 94 Z" fill="#B5502B" />
                  </svg>
                </span>
                <span
                  style={{
                    position: "absolute",
                    left: "14px",
                    top: "14px",
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "700",
                    fontSize: "21px",
                    lineHeight: "0.92",
                    letterSpacing: "-0.04em",
                    color: "#F2ECE1",
                  }}
                >
                  {"7 pour-overs."}
                  <br />
                  <span style={{ color: "#C99A4E" }}>{"1 winner."}</span>
                </span>
                <span
                  style={{
                    position: "absolute",
                    left: "14px",
                    bottom: "10px",
                    fontSize: "9px",
                    color: "#FFFFFF",
                    background: "rgba(0,0,0,0.8)",
                    borderRadius: "3px",
                    padding: "2px 5px",
                  }}
                >
                  {"14:32"}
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
                {"YouTube thumbnails"}
              </h3>
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A6178" }}>
                {"Bold, readable thumbnails that earn the click."}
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
              <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "9px" }}>
                <span style={{ display: "grid", gridTemplateColumns: "74px 1fr 34px", alignItems: "center", gap: "8px", fontSize: "12px" }}>
                  <span>{"Espresso"}</span>
                  <span className="gbar-h" style={{ height: "8px", width: "14%", background: "#C9D5FF", borderRadius: "2px" }} />
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "11px", color: "#5A6178", textAlign: "right" }}>
                    {"1:2"}
                  </span>
                </span>
                <span style={{ display: "grid", gridTemplateColumns: "74px 1fr 34px", alignItems: "center", gap: "8px", fontSize: "12px" }}>
                  <span>{"Pour-over"}</span>
                  <span className="gbar-h" style={{ height: "8px", width: "100%", background: "#1F4FE0", borderRadius: "2px" }} />
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "11px", color: "#5A6178", textAlign: "right" }}>
                    {"1:16"}
                  </span>
                </span>
                <span style={{ display: "grid", gridTemplateColumns: "74px 1fr 34px", alignItems: "center", gap: "8px", fontSize: "12px" }}>
                  <span>{"Press"}</span>
                  <span className="gbar-h" style={{ height: "8px", width: "92%", background: "#C9D5FF", borderRadius: "2px" }} />
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "11px", color: "#5A6178", textAlign: "right" }}>
                    {"1:15"}
                  </span>
                </span>
                <span style={{ display: "grid", gridTemplateColumns: "74px 1fr 34px", alignItems: "center", gap: "8px", fontSize: "12px" }}>
                  <span>{"Cold brew"}</span>
                  <span className="gbar-h" style={{ height: "8px", width: "50%", background: "#C9D5FF", borderRadius: "2px" }} />
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "11px", color: "#5A6178", textAlign: "right" }}>
                    {"1:8"}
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
                {"Infographics"}
              </h3>
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A6178" }}>
                {"Numbers and steps turned into something people share."}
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
              <div style={{ position: "relative", width: "100%", height: "140px" }}>
                {" "}
                <span
                  style={{
                    position: "absolute",
                    left: "4%",
                    top: "22px",
                    width: "50%",
                    height: "100px",
                    background: "#2E4636",
                    transform: "rotate(-6deg)",
                    boxShadow: "0 1px 2px rgba(28,31,27,0.08), 0 12px 28px rgba(28,31,27,0.12)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg viewBox="0 0 100 100" width="34" height="34" aria-hidden="true" style={{ display: "block", flex: "none" }}>
                    <circle cx="50" cy="50" r="44" fill="none" stroke="#F2ECE1" strokeWidth="7" />
                    <path d="M50 6 A44 44 0 0 1 50 94 Z" fill="#F2ECE1" />
                  </svg>
                </span>{" "}
                <span
                  style={{
                    position: "absolute",
                    left: "34%",
                    top: "0",
                    width: "42%",
                    height: "138px",
                    background: "#FBF8F2",
                    transform: "rotate(3deg)",
                    boxShadow: "0 1px 2px rgba(28,31,27,0.08), 0 12px 28px rgba(28,31,27,0.12)",
                    padding: "10px",
                    boxSizing: "border-box",
                    display: "flex",
                    flexDirection: "column",
                    gap: "6px",
                  }}
                >
                  <span style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span
                      style={{
                        fontFamily: "var(--font-inter-tight), sans-serif",
                        fontWeight: "700",
                        fontSize: "11px",
                        lineHeight: "1",
                        letterSpacing: "-0.035em",
                        color: "#1C1F1B",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {"halfmoon"}
                    </span>
                    <span
                      style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "6px", letterSpacing: "0.2em", color: "#B5502B" }}
                    >
                      {"MENU"}
                    </span>
                  </span>
                  <span style={{ display: "flex", gap: "3px", alignItems: "center" }}>
                    <span style={{ height: "3px", width: "38%", background: "#CFC5B3" }} />
                    <span style={{ flex: "1", borderBottom: "1px dotted #CFC5B3" }} />
                    <span style={{ height: "3px", width: "12%", background: "#CFC5B3" }} />
                  </span>
                  <span style={{ display: "flex", gap: "3px", alignItems: "center" }}>
                    <span style={{ height: "3px", width: "30%", background: "#CFC5B3" }} />
                    <span style={{ flex: "1", borderBottom: "1px dotted #CFC5B3" }} />
                    <span style={{ height: "3px", width: "12%", background: "#CFC5B3" }} />
                  </span>
                  <span style={{ display: "flex", gap: "3px", alignItems: "center" }}>
                    <span style={{ height: "3px", width: "44%", background: "#CFC5B3" }} />
                    <span style={{ flex: "1", borderBottom: "1px dotted #CFC5B3" }} />
                    <span style={{ height: "3px", width: "12%", background: "#CFC5B3" }} />
                  </span>
                  <span style={{ display: "flex", gap: "3px", alignItems: "center" }}>
                    <span style={{ height: "3px", width: "34%", background: "#CFC5B3" }} />
                    <span style={{ flex: "1", borderBottom: "1px dotted #CFC5B3" }} />
                    <span style={{ height: "3px", width: "12%", background: "#CFC5B3" }} />
                  </span>
                  <span style={{ display: "flex", gap: "3px", alignItems: "center" }}>
                    <span style={{ height: "3px", width: "40%", background: "#CFC5B3" }} />
                    <span style={{ flex: "1", borderBottom: "1px dotted #CFC5B3" }} />
                    <span style={{ height: "3px", width: "12%", background: "#CFC5B3" }} />
                  </span>
                </span>{" "}
                <span
                  style={{
                    position: "absolute",
                    right: "0",
                    bottom: "0",
                    fontSize: "11px",
                    fontWeight: "600",
                    color: "#1F4FE0",
                    background: "#EEF2FE",
                    borderRadius: "999px",
                    padding: "4px 9px",
                  }}
                >
                  {"Print-ready"}
                </span>{" "}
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
                {"Print"}
              </h3>
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A6178" }}>
                {"Business cards, menus, brochures, banners and packaging."}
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
              <div style={{ width: "100%", display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: "10px" }}>
                <span
                  className="adsz"
                  style={
                    {
                      "--i": "0",
                      width: "92px",
                      height: "92px",
                      flex: "none",
                      borderRadius: "6px",
                      border: "1.5px dashed #3A4FB0",
                      background: "rgba(31,79,224,0.08)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: "var(--font-jetbrains), monospace",
                      fontSize: "11px",
                      color: "#C9D0EC",
                    } as CSSProperties
                  }
                >
                  {"1:1"}
                </span>
                <span
                  className="adsz"
                  style={
                    {
                      "--i": "1",
                      width: "84px",
                      height: "105px",
                      flex: "none",
                      borderRadius: "6px",
                      border: "1.5px dashed #3A4FB0",
                      background: "rgba(31,79,224,0.08)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: "var(--font-jetbrains), monospace",
                      fontSize: "11px",
                      color: "#C9D0EC",
                    } as CSSProperties
                  }
                >
                  {"4:5"}
                </span>
                <span
                  className="adsz"
                  style={
                    {
                      "--i": "2",
                      width: "66px",
                      height: "118px",
                      flex: "none",
                      borderRadius: "6px",
                      border: "1.5px dashed #3A4FB0",
                      background: "rgba(31,79,224,0.08)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: "var(--font-jetbrains), monospace",
                      fontSize: "11px",
                      color: "#C9D0EC",
                    } as CSSProperties
                  }
                >
                  {"9:16"}
                </span>
                <span
                  className="adsz"
                  style={
                    {
                      "--i": "3",
                      width: "150px",
                      height: "84px",
                      flex: "none",
                      borderRadius: "6px",
                      border: "1.5px dashed #3A4FB0",
                      background: "rgba(31,79,224,0.22)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: "var(--font-jetbrains), monospace",
                      fontSize: "11px",
                      color: "#C9D0EC",
                    } as CSSProperties
                  }
                >
                  {"16:9"}
                </span>
                <span
                  className="adsz"
                  style={
                    {
                      "--i": "4",
                      width: "84px",
                      height: "118px",
                      flex: "none",
                      borderRadius: "6px",
                      border: "1.5px dashed #3A4FB0",
                      background: "rgba(31,79,224,0.08)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: "var(--font-jetbrains), monospace",
                      fontSize: "11px",
                      color: "#C9D0EC",
                    } as CSSProperties
                  }
                >
                  {"Print A5"}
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
                {"Ads in every size"}
              </h3>
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#A3ABCF" }}>
                {"One idea, resized for every feed, story, banner and print slot."}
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
              <div style={{ width: "100%", border: "1px solid #E4E8F1", borderRadius: "12px", overflow: "hidden", background: "#FBFCFE" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "6px", padding: "8px 10px", borderBottom: "1px solid #E4E8F1" }}>
                  <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#FF5F57" }} />
                  <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#FEBC2E" }} />
                  <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#28C840" }} />
                  <span style={{ marginLeft: "auto" }}>
                    <img
                      src="/design/d0fdda97295f.svg"
                      alt=""
                      width="14"
                      height="14"
                      style={{ width: "14px", height: "14px", display: "block", flex: "none" }}
                    />
                  </span>
                </div>
                <div style={{ padding: "12px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ height: "10px", width: "60%", borderRadius: "4px", background: "#0A0D1A" }} />
                  <span style={{ height: "6px", width: "80%", borderRadius: "3px", background: "#DCE1EC" }} />
                  <span style={{ display: "flex", gap: "6px", marginTop: "4px" }}>
                    <span style={{ height: "20px", width: "70px", borderRadius: "999px", background: "#1F4FE0" }} />
                    <span style={{ height: "20px", width: "56px", borderRadius: "999px", border: "1px solid #DCE1EC" }} />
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
                {"Website and app UI"}
              </h3>
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A6178" }}>
                {"Screens and layouts designed in Figma, ready for developers."}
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
                {"ONE BRAND, EVERYWHERE"}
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
                  <span className="strike pr-s">{"random"}</span>
                </span>
                {" designs."}
                <br />
                {"One brand, everywhere."}
              </h2>{" "}
            </div>{" "}
            <p className="pr-d" style={{ margin: "0", maxWidth: "360px", fontSize: "17px", lineHeight: "1.6" }}>
              {
                "We start with a small brand kit, then every post, print and ad uses it. Customers recognise you before they read your name."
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
                justifyContent: "space-between",
                gap: "24px",
              }}
            >
              {" "}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span
                  style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.12em", color: "#8FA9FF" }}
                >
                  {"BRAND KIT"}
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
                  {"Sample brand"}
                </span>
              </div>{" "}
              <div
                style={{
                  padding: "26px",
                  borderRadius: "16px",
                  background: "#F2ECE1",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <span style={{ display: "inline-flex", alignItems: "center", gap: "18px" }}>
                  <svg viewBox="0 0 100 100" width="54" height="54" aria-hidden="true" style={{ display: "block", flex: "none" }}>
                    <circle cx="50" cy="50" r="44" fill="none" stroke="#1C1F1B" strokeWidth="7" />
                    <path d="M50 6 A44 44 0 0 1 50 94 Z" fill="#1C1F1B" />
                  </svg>
                  <span style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <span
                      style={{
                        fontFamily: "var(--font-inter-tight), sans-serif",
                        fontWeight: "700",
                        fontSize: "42.120000000000005px",
                        lineHeight: "1",
                        letterSpacing: "-0.035em",
                        color: "#1C1F1B",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {"halfmoon"}
                    </span>
                    <span
                      style={{
                        fontFamily: "var(--font-jetbrains), monospace",
                        fontSize: "11px",
                        letterSpacing: "0.22em",
                        color: "#B5502B",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {"COFFEE ROASTERS"}
                    </span>
                  </span>
                </span>
              </div>{" "}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "10px" }}>
                <span className="sw" style={{ "--i": "0", display: "flex", flexDirection: "column", gap: "6px" } as CSSProperties}>
                  <span
                    style={{ height: "64px", borderRadius: "6px", background: "#1C1F1B", border: "1px solid rgba(255,255,255,0.10)" }}
                  />
                  <span style={{ fontSize: "12px", color: "#EEF1FF" }}>{"Roast"}</span>
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "10px", color: "#8F98C2" }}>{"#1C1F1B"}</span>
                </span>
                <span className="sw" style={{ "--i": "1", display: "flex", flexDirection: "column", gap: "6px" } as CSSProperties}>
                  <span
                    style={{ height: "64px", borderRadius: "6px", background: "#B5502B", border: "1px solid rgba(255,255,255,0.10)" }}
                  />
                  <span style={{ fontSize: "12px", color: "#EEF1FF" }}>{"Clay"}</span>
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "10px", color: "#8F98C2" }}>{"#B5502B"}</span>
                </span>
                <span className="sw" style={{ "--i": "2", display: "flex", flexDirection: "column", gap: "6px" } as CSSProperties}>
                  <span
                    style={{ height: "64px", borderRadius: "6px", background: "#2E4636", border: "1px solid rgba(255,255,255,0.10)" }}
                  />
                  <span style={{ fontSize: "12px", color: "#EEF1FF" }}>{"Moss"}</span>
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "10px", color: "#8F98C2" }}>{"#2E4636"}</span>
                </span>
                <span className="sw" style={{ "--i": "3", display: "flex", flexDirection: "column", gap: "6px" } as CSSProperties}>
                  <span
                    style={{ height: "64px", borderRadius: "6px", background: "#C99A4E", border: "1px solid rgba(255,255,255,0.10)" }}
                  />
                  <span style={{ fontSize: "12px", color: "#EEF1FF" }}>{"Ochre"}</span>
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "10px", color: "#8F98C2" }}>{"#C99A4E"}</span>
                </span>
                <span className="sw" style={{ "--i": "4", display: "flex", flexDirection: "column", gap: "6px" } as CSSProperties}>
                  <span
                    style={{ height: "64px", borderRadius: "6px", background: "#F2ECE1", border: "1px solid rgba(255,255,255,0.10)" }}
                  />
                  <span style={{ fontSize: "12px", color: "#EEF1FF" }}>{"Cream"}</span>
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "10px", color: "#8F98C2" }}>{"#F2ECE1"}</span>
                </span>
              </div>{" "}
              <div style={{ display: "flex", alignItems: "flex-end", gap: "18px", paddingTop: "16px", borderTop: "1px solid #1E2748" }}>
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "700",
                    fontSize: "64px",
                    lineHeight: "0.85",
                    letterSpacing: "-0.05em",
                    color: "#FFFFFF",
                  }}
                >
                  {"Aa"}
                </span>
                <span style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  <span style={{ fontSize: "13px", color: "#EEF1FF" }}>{"Headings · Inter Tight Bold"}</span>
                  <span style={{ fontSize: "13px", color: "#A3ABCF" }}>{"Body · Inter Regular"}</span>
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "11px", color: "#8F98C2" }}>
                    {"Labels · JetBrains Mono"}
                  </span>
                </span>
              </div>{" "}
            </div>{" "}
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
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.12em", color: "#8FA9FF" }}>
                {"THE SAME KIT, APPLIED"}
              </span>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                <div className="app" style={{ "--i": "0", display: "flex", flexDirection: "column", gap: "10px" } as CSSProperties}>
                  <div
                    style={{
                      width: "100%",
                      aspectRatio: "1",
                      borderRadius: "10px",
                      background: "#FBF8F2",
                      padding: "12px",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      color: "#1C1F1B",
                    }}
                  >
                    <svg viewBox="0 0 100 100" width="16" height="16" aria-hidden="true" style={{ display: "block", flex: "none" }}>
                      <circle cx="50" cy="50" r="44" fill="none" stroke="#1C1F1B" strokeWidth="7" />
                      <path d="M50 6 A44 44 0 0 1 50 94 Z" fill="#1C1F1B" />
                    </svg>
                    <span
                      style={{
                        fontFamily: "var(--font-inter-tight), sans-serif",
                        fontWeight: "700",
                        fontSize: "20px",
                        lineHeight: "0.92",
                        letterSpacing: "-0.045em",
                      }}
                    >
                      {"Coorg,"}
                      <br />
                      {"washed."}
                    </span>
                    <span style={{ fontSize: "9px", color: "#B5502B", fontWeight: "600" }}>{"Out Friday →"}</span>
                  </div>
                  <span style={{ fontSize: "13px", color: "#A3ABCF" }}>{"Instagram post"}</span>
                </div>
                <div className="app" style={{ "--i": "1", display: "flex", flexDirection: "column", gap: "10px" } as CSSProperties}>
                  <div
                    style={{
                      width: "100%",
                      aspectRatio: "1",
                      borderRadius: "10px",
                      background: "#262A36",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      padding: "12px",
                      boxSizing: "border-box",
                    }}
                  >
                    <div
                      style={{
                        width: "100%",
                        background: "#2E4636",
                        padding: "16px 10px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        boxShadow: "0 8px 20px rgba(0,0,0,0.4)",
                      }}
                    >
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "7px" }}>
                        <svg viewBox="0 0 100 100" width="22" height="22" aria-hidden="true" style={{ display: "block", flex: "none" }}>
                          <circle cx="50" cy="50" r="44" fill="none" stroke="#F2ECE1" strokeWidth="7" />
                          <path d="M50 6 A44 44 0 0 1 50 94 Z" fill="#F2ECE1" />
                        </svg>
                        <span style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                          <span
                            style={{
                              fontFamily: "var(--font-inter-tight), sans-serif",
                              fontWeight: "700",
                              fontSize: "17.16px",
                              lineHeight: "1",
                              letterSpacing: "-0.035em",
                              color: "#F2ECE1",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {"halfmoon"}
                          </span>
                          <span
                            style={{
                              fontFamily: "var(--font-jetbrains), monospace",
                              fontSize: "7px",
                              letterSpacing: "0.22em",
                              color: "#C99A4E",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {"COFFEE ROASTERS"}
                          </span>
                        </span>
                      </span>
                    </div>
                  </div>
                  <span style={{ fontSize: "13px", color: "#A3ABCF" }}>{"Shop sign"}</span>
                </div>
                <div className="app" style={{ "--i": "2", display: "flex", flexDirection: "column", gap: "10px" } as CSSProperties}>
                  <div
                    style={{
                      width: "100%",
                      aspectRatio: "1",
                      borderRadius: "10px",
                      background: "#1A2142",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <div
                      style={{
                        width: "54%",
                        height: "76%",
                        background: "#C8AE87",
                        position: "relative",
                        clipPath: "polygon(0 6%, 12% 0, 88% 0, 100% 6%, 100% 100%, 0 100%)",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "8px",
                      }}
                    >
                      <span
                        style={{
                          width: "74%",
                          background: "#FBF8F2",
                          padding: "9px 6px",
                          boxSizing: "border-box",
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          gap: "5px",
                        }}
                      >
                        <svg viewBox="0 0 100 100" width="18" height="18" aria-hidden="true" style={{ display: "block", flex: "none" }}>
                          <circle cx="50" cy="50" r="44" fill="none" stroke="#1C1F1B" strokeWidth="7" />
                          <path d="M50 6 A44 44 0 0 1 50 94 Z" fill="#1C1F1B" />
                        </svg>
                        <span
                          style={{
                            fontFamily: "var(--font-inter-tight), sans-serif",
                            fontWeight: "700",
                            fontSize: "10px",
                            letterSpacing: "-0.03em",
                            color: "#1C1F1B",
                          }}
                        >
                          {"halfmoon"}
                        </span>
                        <span
                          style={{
                            fontFamily: "var(--font-jetbrains), monospace",
                            fontSize: "5.5px",
                            letterSpacing: "0.12em",
                            color: "#B5502B",
                          }}
                        >
                          {"COORG · WASHED"}
                        </span>
                      </span>
                    </div>
                  </div>
                  <span style={{ fontSize: "13px", color: "#A3ABCF" }}>{"Coffee bag"}</span>
                </div>
                <div className="app" style={{ "--i": "3", display: "flex", flexDirection: "column", gap: "10px" } as CSSProperties}>
                  <div
                    style={{
                      width: "100%",
                      aspectRatio: "1",
                      borderRadius: "10px",
                      background: "#1A2142",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <div
                      style={{
                        width: "82%",
                        aspectRatio: "1.75",
                        background: "#FBF8F2",
                        padding: "10px",
                        boxSizing: "border-box",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        boxShadow: "0 14px 30px rgba(0,0,0,0.4)",
                      }}
                    >
                      <span style={{ display: "flex", justifyContent: "space-between" }}>
                        <span
                          style={{
                            fontFamily: "var(--font-inter-tight), sans-serif",
                            fontWeight: "700",
                            fontSize: "11px",
                            lineHeight: "1",
                            letterSpacing: "-0.035em",
                            color: "#1C1F1B",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {"halfmoon"}
                        </span>
                        <svg viewBox="0 0 100 100" width="11" height="11" aria-hidden="true" style={{ display: "block", flex: "none" }}>
                          <circle cx="50" cy="50" r="44" fill="none" stroke="#B5502B" strokeWidth="7" />
                          <path d="M50 6 A44 44 0 0 1 50 94 Z" fill="#B5502B" />
                        </svg>
                      </span>
                      <span style={{ fontSize: "8px", color: "#4A463F" }}>{"Riya Malhotra · Head roaster"}</span>
                    </div>
                  </div>
                  <span style={{ fontSize: "13px", color: "#A3ABCF" }}>{"Business card"}</span>
                </div>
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
              {"From brief to files in seven steps."}
            </h2>
          </div>{" "}
          <p style={{ margin: "0", maxWidth: "360px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
            {"First ideas in a few days. Final files in one to two weeks for most projects."}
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
              {"Understand"}
            </span>{" "}
            <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>
              {"Your business, audience and where the design will live."}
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
              {"Concepts"}
            </span>{" "}
            <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>{"A few directions to choose from."}</span>{" "}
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
              {"Design"}
            </span>{" "}
            <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>{"We build out the one you pick."}</span>{" "}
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
              {"Your review"}
            </span>{" "}
            <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>{"You comment, we change."}</span>{" "}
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
              {"Finalise"}
            </span>{" "}
            <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>{"Colours, text and sizes checked."}</span>{" "}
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
              {"Deliver"}
            </span>{" "}
            <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>{"Every file and size you need."}</span>{" "}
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
              {"Support"}
            </span>{" "}
            <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>{"Small changes after launch."}</span>{" "}
          </div>
        </div>
        <div
          className="reveal"
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "10px",
            padding: "18px 22px",
            borderRadius: "20px",
            background: "#F4F6FB",
            border: "1px solid #E4E8F1",
          }}
        >
          <strong style={{ fontSize: "15px", marginRight: "8px" }}>{"Files you get"}</strong>
          <span
            className="fl"
            style={
              {
                "--i": "0",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "10px 14px 10px 10px",
                borderRadius: "14px",
                background: "#FFFFFF",
                border: "1px solid #E4E8F1",
              } as CSSProperties
            }
          >
            <span
              style={{
                width: "34px",
                height: "40px",
                borderRadius: "4px 12px 4px 4px",
                background: "#C46A00",
                display: "flex",
                alignItems: "flex-end",
                justifyContent: "center",
                paddingBottom: "5px",
                boxSizing: "border-box",
                fontFamily: "var(--font-jetbrains), monospace",
                fontSize: "10px",
                fontWeight: "700",
                color: "#FFFFFF",
              }}
            >
              {"AI"}
            </span>
            <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
              <strong style={{ fontSize: "14px", fontWeight: "600" }}>{"AI"}</strong>
              <span style={{ fontSize: "12px", color: "#5A6178" }}>{"Editable source"}</span>
            </span>
          </span>
          <span
            className="fl"
            style={
              {
                "--i": "1",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "10px 14px 10px 10px",
                borderRadius: "14px",
                background: "#FFFFFF",
                border: "1px solid #E4E8F1",
              } as CSSProperties
            }
          >
            <span
              style={{
                width: "34px",
                height: "40px",
                borderRadius: "4px 12px 4px 4px",
                background: "#1F4FE0",
                display: "flex",
                alignItems: "flex-end",
                justifyContent: "center",
                paddingBottom: "5px",
                boxSizing: "border-box",
                fontFamily: "var(--font-jetbrains), monospace",
                fontSize: "10px",
                fontWeight: "700",
                color: "#FFFFFF",
              }}
            >
              {"SVG"}
            </span>
            <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
              <strong style={{ fontSize: "14px", fontWeight: "600" }}>{"SVG"}</strong>
              <span style={{ fontSize: "12px", color: "#5A6178" }}>{"Sharp at any size"}</span>
            </span>
          </span>
          <span
            className="fl"
            style={
              {
                "--i": "2",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "10px 14px 10px 10px",
                borderRadius: "14px",
                background: "#FFFFFF",
                border: "1px solid #E4E8F1",
              } as CSSProperties
            }
          >
            <span
              style={{
                width: "34px",
                height: "40px",
                borderRadius: "4px 12px 4px 4px",
                background: "#C9363B",
                display: "flex",
                alignItems: "flex-end",
                justifyContent: "center",
                paddingBottom: "5px",
                boxSizing: "border-box",
                fontFamily: "var(--font-jetbrains), monospace",
                fontSize: "10px",
                fontWeight: "700",
                color: "#FFFFFF",
              }}
            >
              {"PDF"}
            </span>
            <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
              <strong style={{ fontSize: "14px", fontWeight: "600" }}>{"PDF"}</strong>
              <span style={{ fontSize: "12px", color: "#5A6178" }}>{"Print-ready"}</span>
            </span>
          </span>
          <span
            className="fl"
            style={
              {
                "--i": "3",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "10px 14px 10px 10px",
                borderRadius: "14px",
                background: "#FFFFFF",
                border: "1px solid #E4E8F1",
              } as CSSProperties
            }
          >
            <span
              style={{
                width: "34px",
                height: "40px",
                borderRadius: "4px 12px 4px 4px",
                background: "#0F7A63",
                display: "flex",
                alignItems: "flex-end",
                justifyContent: "center",
                paddingBottom: "5px",
                boxSizing: "border-box",
                fontFamily: "var(--font-jetbrains), monospace",
                fontSize: "10px",
                fontWeight: "700",
                color: "#FFFFFF",
              }}
            >
              {"PNG"}
            </span>
            <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
              <strong style={{ fontSize: "14px", fontWeight: "600" }}>{"PNG"}</strong>
              <span style={{ fontSize: "12px", color: "#5A6178" }}>{"Web and social"}</span>
            </span>
          </span>
          <span
            className="fl"
            style={
              {
                "--i": "4",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "10px 14px 10px 10px",
                borderRadius: "14px",
                background: "#FFFFFF",
                border: "1px solid #E4E8F1",
              } as CSSProperties
            }
          >
            <span
              style={{
                width: "34px",
                height: "40px",
                borderRadius: "4px 12px 4px 4px",
                background: "#6D3BD6",
                display: "flex",
                alignItems: "flex-end",
                justifyContent: "center",
                paddingBottom: "5px",
                boxSizing: "border-box",
                fontFamily: "var(--font-jetbrains), monospace",
                fontSize: "10px",
                fontWeight: "700",
                color: "#FFFFFF",
              }}
            >
              {"JPG"}
            </span>
            <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
              <strong style={{ fontSize: "14px", fontWeight: "600" }}>{"JPG"}</strong>
              <span style={{ fontSize: "12px", color: "#5A6178" }}>{"Small and quick"}</span>
            </span>
          </span>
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
              {"Pay per design, or by the month."}
            </h2>
          </div>{" "}
          <p style={{ margin: "0", maxWidth: "360px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
            {"You get a quote before work starts. The designs and source files are yours once paid."}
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
                  src="/design/ded7bcf9e379.svg"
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
                {"Single project"}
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
                {"₹[X,XXX]"}
              </span>
              <span style={{ fontSize: "13px", color: "#5A6178" }}>{"Per project · GST included"}</span>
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
                {"A brochure, deck, menu or set of posts"}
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
                {"Two directions to choose from"}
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
                {"Revisions agreed in your quote"}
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
                {"All files and sizes"}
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
                  src="/design/a7ba5eab3082.svg"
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
            </div>{" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              <span
                style={{ fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "600", fontSize: "24px", letterSpacing: "-0.02em" }}
              >
                {"Monthly design"}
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
                {"[XX] designs a month"}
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
                {"Posts, stories, thumbnails and ads"}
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
                {"One brand kit, used everywhere"}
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
                {"Same-week turnaround"}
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
              {"NEED A LOGO FIRST?"}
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
              {"Start with the mark."}
            </span>{" "}
            <span style={{ fontSize: "15px", lineHeight: "1.6", color: "#5A6178" }}>
              {"Everything looks better on a strong logo. We design that too."}
            </span>{" "}
            <div style={{ flex: "1", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "120px" }}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "16px" }}>
                <svg viewBox="0 0 100 100" width="46" height="46" aria-hidden="true" style={{ display: "block", flex: "none" }}>
                  <circle cx="50" cy="50" r="44" fill="none" stroke="#1C1F1B" strokeWidth="7" />
                  <path d="M50 6 A44 44 0 0 1 50 94 Z" fill="#1C1F1B" />
                </svg>
                <span style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "700",
                      fontSize: "35.88px",
                      lineHeight: "1",
                      letterSpacing: "-0.035em",
                      color: "#1C1F1B",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {"halfmoon"}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-jetbrains), monospace",
                      fontSize: "9px",
                      letterSpacing: "0.22em",
                      color: "#B5502B",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {"COFFEE ROASTERS"}
                  </span>
                </span>
              </span>
            </div>{" "}
            <Link
              href="/services/logo-design"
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
              {"Logo design "}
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
                    {"How fast will I see designs?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"First concepts in a few days. Final files in one to two weeks for most projects."}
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
                    {"Agreed."}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "24px",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {"How many revisions do I get?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"A set number of rounds, written into your quote before we start, so there are no surprises."}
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
                    {"All of them."}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "24px",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {"Which files do I get?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"JPG, PNG and PDF for everyday use, plus editable AI and SVG source files."}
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
                    {"Print or digital?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"Both. We set up print files with the right colours and bleed, and web files at the right sizes."}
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
                    {"Do I own the designs?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"Yes. Once paid, the designs and the source files are yours."}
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
                {"It depends on what you need. Tell us and we’ll send one fixed price in rupees."}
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
              {"Tell us what you need designed. We’ll send ideas and one fixed price."}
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
              <select name="service" defaultValue={"Graphic design"}>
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
