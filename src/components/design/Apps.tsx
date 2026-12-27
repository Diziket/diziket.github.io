"use client";
// Generated from the design export (Apps). Edit the copy here; layout and styles come from the design.
/* eslint-disable @typescript-eslint/no-explicit-any, @next/next/no-img-element */
import { type CSSProperties } from "react";
import Link from "next/link";
import { useDC } from "./dc";
import { Component } from "./Apps.logic";
import "./Apps.css";

export function AppsPage() {
  const { prRef, hwRef, ...v }: any = useDC(Component);
  return (
    <div
      className="dz dz-apps"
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
            {"APP DEVELOPMENT · NEW DELHI"}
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
            {"iPhone and Android apps, "}
            <span style={{ color: "#1F4FE0" }}>{"from one build."}</span>
          </h1>{" "}
          <p className="up d2" style={{ margin: "0", maxWidth: "520px", fontSize: "19px", lineHeight: "1.6", color: "#5A6178" }}>
            {
              "We design first, then build with Flutter or React Native and publish on the App Store and Google Play. One codebase, both platforms, lower cost."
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
              {"What you get"}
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
                  src="/design/1de02ddde4e8.svg"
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
                  src="/design/9a2cbb34c3f4.svg"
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
                  src="/design/545e637ce87c.svg"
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
                  src="/design/34e16811d11e.svg"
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
                  src="/design/d8ee36de2369.svg"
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
                  src="/design/319aca24c38c.svg"
                  alt=""
                  width="18"
                  height="18"
                  style={{ width: "18px", height: "18px", display: "block", flex: "none" }}
                />
              </span>
            </span>
            <span style={{ fontSize: "14px", color: "#5A6178" }}>{"Built with tools the big apps use"}</span>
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
          <div style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", gap: "18px" }}>
            {" "}
            <div style={{ display: "flex", gap: "22px", alignItems: "flex-end" }}>
              {" "}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "10px", transform: "rotate(-3deg)" }}>
                <div
                  style={{
                    width: "210px",
                    height: "420px",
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
                    <div
                      style={{
                        position: "absolute",
                        inset: "0",
                        background: "#FBF8F2",
                        display: "flex",
                        flexDirection: "column",
                        opacity: v.eng.o0,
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
                          <svg viewBox="0 0 100 100" width="18" height="18" aria-hidden="true" style={{ display: "block", flex: "none" }}>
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
                          <svg viewBox="0 0 100 100" width="26" height="26" aria-hidden="true" style={{ display: "block", flex: "none" }}>
                            <circle cx="50" cy="50" r="44" fill="none" stroke="#B5502B" strokeWidth="7" />
                            <path d="M50 6 A44 44 0 0 1 50 94 Z" fill="#B5502B" />
                          </svg>
                        </div>{" "}
                        <span style={{ display: "flex", gap: "5px" }}>
                          <span
                            style={{ fontSize: "8px", padding: "4px 7px", borderRadius: "999px", background: "#1C1F1B", color: "#F2ECE1" }}
                          >
                            {"Coffee"}
                          </span>
                          <span
                            style={{ fontSize: "8px", padding: "4px 7px", borderRadius: "999px", background: "#EFE8DC", color: "#1C1F1B" }}
                          >
                            {"Beans"}
                          </span>
                          <span
                            style={{ fontSize: "8px", padding: "4px 7px", borderRadius: "999px", background: "#EFE8DC", color: "#1C1F1B" }}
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
                    <div
                      style={{
                        position: "absolute",
                        inset: "0",
                        background: "#FBF8F2",
                        display: "flex",
                        flexDirection: "column",
                        opacity: v.eng.o1,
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
                      <div style={{ padding: "4px 12px" }}>
                        <span
                          style={{
                            fontFamily: "var(--font-inter-tight), sans-serif",
                            fontWeight: "700",
                            fontSize: "16px",
                            letterSpacing: "-0.03em",
                            color: "#1C1F1B",
                          }}
                        >
                          {"Menu"}
                        </span>
                        <div
                          style={{ display: "flex", alignItems: "center", gap: "8px", padding: "7px 0", borderBottom: "1px solid #EEE7DA" }}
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
                                  style={{ width: "100%", height: "100%", background: "#1C1F1B", position: "relative", overflow: "hidden" }}
                                >
                                  <span style={{ position: "absolute", right: "-40px", top: "-10px" }}>
                                    <svg
                                      viewBox="0 0 100 100"
                                      width="170"
                                      height="170"
                                      aria-hidden="true"
                                      style={{ display: "block", flex: "none" }}
                                    >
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
                          </span>
                          <span style={{ flex: "1", display: "flex", flexDirection: "column" }}>
                            <strong style={{ fontSize: "10px", color: "#1C1F1B" }}>{"Espresso"}</strong>
                            <span style={{ fontSize: "8px", color: "#8A8375" }}>{"Ready in 8 min"}</span>
                          </span>
                          <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "9px", color: "#1C1F1B" }}>
                            {"₹180"}
                          </span>
                        </div>
                        <div
                          style={{ display: "flex", alignItems: "center", gap: "8px", padding: "7px 0", borderBottom: "1px solid #EEE7DA" }}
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
                                    background: "#2E4636",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                  }}
                                >
                                  <svg
                                    viewBox="0 0 100 100"
                                    width="70"
                                    height="70"
                                    aria-hidden="true"
                                    style={{ display: "block", flex: "none" }}
                                  >
                                    <circle cx="50" cy="50" r="44" fill="none" stroke="#F2ECE1" strokeWidth="7" />
                                    <path d="M50 6 A44 44 0 0 1 50 94 Z" fill="#F2ECE1" />
                                  </svg>
                                </div>
                              </div>
                            </div>
                          </span>
                          <span style={{ flex: "1", display: "flex", flexDirection: "column" }}>
                            <strong style={{ fontSize: "10px", color: "#1C1F1B" }}>{"Cortado"}</strong>
                            <span style={{ fontSize: "8px", color: "#8A8375" }}>{"Ready in 8 min"}</span>
                          </span>
                          <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "9px", color: "#1C1F1B" }}>
                            {"₹220"}
                          </span>
                        </div>
                        <div
                          style={{ display: "flex", alignItems: "center", gap: "8px", padding: "7px 0", borderBottom: "1px solid #EEE7DA" }}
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
                          style={{ display: "flex", alignItems: "center", gap: "8px", padding: "7px 0", borderBottom: "1px solid #EEE7DA" }}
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
                                    background: "#C99A4E",
                                    padding: "16px",
                                    boxSizing: "border-box",
                                    display: "flex",
                                    flexDirection: "column",
                                    justifyContent: "space-between",
                                    color: "#1C1F1B",
                                  }}
                                >
                                  <span
                                    style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "7px", letterSpacing: "0.14em" }}
                                  >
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
                            </div>
                          </span>
                          <span style={{ flex: "1", display: "flex", flexDirection: "column" }}>
                            <strong style={{ fontSize: "10px", color: "#1C1F1B" }}>{"Oat latte"}</strong>
                            <span style={{ fontSize: "8px", color: "#8A8375" }}>{"Ready in 8 min"}</span>
                          </span>
                          <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "9px", color: "#1C1F1B" }}>
                            {"₹260"}
                          </span>
                        </div>
                        <div
                          style={{ display: "flex", alignItems: "center", gap: "8px", padding: "7px 0", borderBottom: "1px solid #EEE7DA" }}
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
                        </div>
                      </div>
                    </div>
                    <div
                      style={{
                        position: "absolute",
                        inset: "0",
                        background: "#FBF8F2",
                        display: "flex",
                        flexDirection: "column",
                        opacity: v.eng.o2,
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
                    <div
                      style={{
                        position: "absolute",
                        inset: "0",
                        background: "#FBF8F2",
                        display: "flex",
                        flexDirection: "column",
                        opacity: v.eng.o3,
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
                          style={{ display: "flex", alignItems: "center", gap: "8px", padding: "7px 0", borderBottom: "1px solid #EEE7DA" }}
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
                          style={{ display: "flex", alignItems: "center", gap: "8px", padding: "7px 0", borderBottom: "1px solid #EEE7DA" }}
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
                          style={{ display: "flex", justifyContent: "space-between", fontSize: "9px", color: "#6B6457", paddingTop: "4px" }}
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
                    <div
                      style={{
                        position: "absolute",
                        inset: "0",
                        background: "#FBF8F2",
                        display: "flex",
                        flexDirection: "column",
                        opacity: v.eng.o4,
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
                      <div style={{ padding: "4px 12px", display: "flex", flexDirection: "column", gap: "7px" }}>
                        <span
                          style={{
                            fontFamily: "var(--font-inter-tight), sans-serif",
                            fontWeight: "700",
                            fontSize: "16px",
                            letterSpacing: "-0.03em",
                            color: "#1C1F1B",
                          }}
                        >
                          {"Pay ₹490"}
                        </span>
                        <span
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                            padding: "9px",
                            borderRadius: "10px",
                            border: "1px solid #1C1F1B",
                            background: "#FFFFFF",
                          }}
                        >
                          <span
                            style={{
                              width: "22px",
                              height: "22px",
                              borderRadius: "6px",
                              background: "#F4F6FB",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            <img
                              src="/design/0a437f195b80.svg"
                              alt=""
                              width="14"
                              height="14"
                              style={{ width: "14px", height: "14px", display: "block", flex: "none" }}
                            />
                          </span>
                          <span style={{ flex: "1", fontSize: "10px", color: "#1C1F1B" }}>{"Google Pay"}</span>
                          <span
                            style={{
                              width: "10px",
                              height: "10px",
                              borderRadius: "50%",
                              border: "2px solid #1C1F1B",
                              background: "#1C1F1B",
                            }}
                          />
                        </span>
                        <span
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                            padding: "9px",
                            borderRadius: "10px",
                            border: "1px solid #E6DDCD",
                            background: "#FFFFFF",
                          }}
                        >
                          <span
                            style={{
                              width: "22px",
                              height: "22px",
                              borderRadius: "6px",
                              background: "#F4F6FB",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            <img
                              src="/design/319aca24c38c.svg"
                              alt=""
                              width="14"
                              height="14"
                              style={{ width: "14px", height: "14px", display: "block", flex: "none" }}
                            />
                          </span>
                          <span style={{ flex: "1", fontSize: "10px", color: "#1C1F1B" }}>{"Card via Razorpay"}</span>
                          <span
                            style={{
                              width: "10px",
                              height: "10px",
                              borderRadius: "50%",
                              border: "2px solid #1C1F1B",
                              background: "transparent",
                            }}
                          />
                        </span>
                        <span
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                            padding: "9px",
                            borderRadius: "10px",
                            border: "1px solid #E6DDCD",
                            background: "#FFFFFF",
                          }}
                        >
                          <span
                            style={{
                              width: "22px",
                              height: "22px",
                              borderRadius: "6px",
                              background: "#F4F6FB",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            <span style={{ fontSize: "8px", fontWeight: "800" }}>{"UPI"}</span>
                          </span>
                          <span style={{ flex: "1", fontSize: "10px", color: "#1C1F1B" }}>{"UPI ID"}</span>
                          <span
                            style={{
                              width: "10px",
                              height: "10px",
                              borderRadius: "50%",
                              border: "2px solid #1C1F1B",
                              background: "transparent",
                            }}
                          />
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
                          {"Pay securely"}
                        </span>
                        <span style={{ fontSize: "8px", color: "#8A8375", textAlign: "center" }}>{"Sample screen"}</span>
                      </div>
                    </div>
                    <div
                      style={{
                        position: "absolute",
                        inset: "0",
                        background: "#FBF8F2",
                        display: "flex",
                        flexDirection: "column",
                        opacity: v.eng.o5,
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
                      <div style={{ padding: "4px 12px", display: "flex", flexDirection: "column", gap: "10px" }}>
                        <span
                          style={{
                            fontFamily: "var(--font-inter-tight), sans-serif",
                            fontWeight: "700",
                            fontSize: "16px",
                            letterSpacing: "-0.03em",
                            color: "#1C1F1B",
                          }}
                        >
                          {"Brewing now"}
                        </span>
                        <div
                          style={{
                            height: "90px",
                            borderRadius: "12px",
                            background: "#2E4636",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <svg viewBox="0 0 100 100" width="48" height="48" aria-hidden="true" style={{ display: "block", flex: "none" }}>
                            <circle cx="50" cy="50" r="44" fill="none" stroke="#F2ECE1" strokeWidth="7" />
                            <path d="M50 6 A44 44 0 0 1 50 94 Z" fill="#F2ECE1" />
                          </svg>
                        </div>
                        <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                          <span style={{ width: "14px", height: "14px", borderRadius: "50%", background: "#B5502B", flex: "none" }} />
                          <span style={{ flex: "1", fontSize: "10px", color: "#1C1F1B" }}>{"Order placed"}</span>
                          <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "8px", color: "#8A8375" }}>
                            {"9:41"}
                          </span>
                        </span>
                        <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                          <span style={{ width: "14px", height: "14px", borderRadius: "50%", background: "#B5502B", flex: "none" }} />
                          <span style={{ flex: "1", fontSize: "10px", color: "#1C1F1B" }}>{"Brewing"}</span>
                          <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "8px", color: "#8A8375" }}>{"now"}</span>
                        </span>
                        <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                          <span style={{ width: "14px", height: "14px", borderRadius: "50%", background: "#E6DDCD", flex: "none" }} />
                          <span style={{ flex: "1", fontSize: "10px", color: "#1C1F1B" }}>{"Ready for pickup"}</span>
                          <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "8px", color: "#8A8375" }}>
                            {"~9:49"}
                          </span>
                        </span>
                      </div>
                    </div>
                    <div
                      style={{
                        position: "absolute",
                        inset: "0",
                        background: "#FBF8F2",
                        display: "flex",
                        flexDirection: "column",
                        opacity: v.eng.o6,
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
                      <div style={{ padding: "4px 12px", display: "flex", flexDirection: "column", gap: "10px" }}>
                        <span
                          style={{
                            fontFamily: "var(--font-inter-tight), sans-serif",
                            fontWeight: "700",
                            fontSize: "16px",
                            letterSpacing: "-0.03em",
                            color: "#1C1F1B",
                          }}
                        >
                          {"Rewards"}
                        </span>
                        <div
                          style={{
                            background: "#1C1F1B",
                            borderRadius: "14px",
                            padding: "14px",
                            display: "flex",
                            flexDirection: "column",
                            gap: "10px",
                          }}
                        >
                          <span style={{ display: "flex", justifyContent: "space-between", color: "#F2ECE1", fontSize: "9px" }}>
                            <span>{"HALFMOON CARD"}</span>
                            <svg viewBox="0 0 100 100" width="14" height="14" aria-hidden="true" style={{ display: "block", flex: "none" }}>
                              <circle cx="50" cy="50" r="44" fill="none" stroke="#C99A4E" strokeWidth="7" />
                              <path d="M50 6 A44 44 0 0 1 50 94 Z" fill="#C99A4E" />
                            </svg>
                          </span>
                          <span style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "6px" }}>
                            <span style={{ aspectRatio: "1", borderRadius: "50%", border: "1.5px solid #C99A4E", background: "#C99A4E" }} />
                            <span style={{ aspectRatio: "1", borderRadius: "50%", border: "1.5px solid #C99A4E", background: "#C99A4E" }} />
                            <span style={{ aspectRatio: "1", borderRadius: "50%", border: "1.5px solid #C99A4E", background: "#C99A4E" }} />
                            <span style={{ aspectRatio: "1", borderRadius: "50%", border: "1.5px solid #C99A4E", background: "#C99A4E" }} />
                            <span style={{ aspectRatio: "1", borderRadius: "50%", border: "1.5px solid #C99A4E", background: "#C99A4E" }} />
                            <span style={{ aspectRatio: "1", borderRadius: "50%", border: "1.5px solid #C99A4E", background: "#C99A4E" }} />
                            <span style={{ aspectRatio: "1", borderRadius: "50%", border: "1.5px solid #C99A4E", background: "#C99A4E" }} />
                            <span
                              style={{ aspectRatio: "1", borderRadius: "50%", border: "1.5px solid #C99A4E", background: "transparent" }}
                            />
                            <span
                              style={{ aspectRatio: "1", borderRadius: "50%", border: "1.5px solid #C99A4E", background: "transparent" }}
                            />
                            <span
                              style={{ aspectRatio: "1", borderRadius: "50%", border: "1.5px solid #C99A4E", background: "transparent" }}
                            />
                          </span>
                          <span style={{ fontSize: "10px", color: "#F2ECE1" }}>{"3 more for a free coffee"}</span>
                        </div>
                        <span
                          style={{
                            display: "block",
                            textAlign: "center",
                            fontSize: "10px",
                            fontWeight: "700",
                            color: "#F2ECE1",
                            background: "#1C1F1B",
                            borderRadius: "10px",
                            padding: "9px",
                          }}
                        >
                          {"Order again"}
                        </span>
                      </div>
                    </div>
                    <div
                      style={{
                        position: "absolute",
                        inset: "0",
                        background: "#E9E2D6",
                        display: "flex",
                        flexDirection: "column",
                        opacity: v.eng.o7,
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
                      <div style={{ padding: "20px 12px", display: "flex", flexDirection: "column", gap: "8px", alignItems: "center" }}>
                        <span
                          style={{
                            fontFamily: "var(--font-inter-tight), sans-serif",
                            fontSize: "40px",
                            fontWeight: "300",
                            color: "#1C1F1B",
                          }}
                        >
                          {"9:49"}
                        </span>
                        <span style={{ fontSize: "9px", color: "#6B6457" }}>{"Saturday, 27 December"}</span>
                        <div
                          style={{
                            width: "100%",
                            marginTop: "18px",
                            background: "rgba(255,255,255,0.85)",
                            border: "1px solid #E6DDCD",
                            borderRadius: "14px",
                            padding: "10px",
                            display: "flex",
                            gap: "8px",
                            alignItems: "flex-start",
                            boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
                          }}
                        >
                          <span
                            style={{
                              width: "24px",
                              height: "24px",
                              borderRadius: "6px",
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
                          <span style={{ flex: "1", display: "flex", flexDirection: "column", gap: "2px" }}>
                            <span style={{ display: "flex", justifyContent: "space-between", fontSize: "8px", color: "#8A8375" }}>
                              <span>{"HALFMOON"}</span>
                              <span>{"now"}</span>
                            </span>
                            <strong style={{ fontSize: "10px", color: "#1C1F1B" }}>{"Your flat white is ready ☕"}</strong>
                            <span style={{ fontSize: "9px", color: "#6B6457" }}>{"Counter 2, Hauz Khas."}</span>
                          </span>
                        </div>
                      </div>
                    </div>
                    <span
                      style={{
                        position: "absolute",
                        left: "50%",
                        top: "6px",
                        width: "60px",
                        height: "16px",
                        marginLeft: "-30px",
                        borderRadius: "10px",
                        background: "#0A0D1A",
                      }}
                    />
                  </div>
                </div>
                <span style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "12px", fontWeight: "600" }}>
                  <img
                    src="/design/1de02ddde4e8.svg"
                    alt=""
                    width="14"
                    height="14"
                    style={{ width: "14px", height: "14px", display: "block", flex: "none" }}
                  />
                  {"iOS"}
                </span>
              </div>{" "}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "10px",
                  transform: "rotate(3deg) translateY(-14px)",
                }}
              >
                <div
                  style={{
                    width: "210px",
                    height: "420px",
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
                    <div
                      style={{
                        position: "absolute",
                        inset: "0",
                        background: "#FBF8F2",
                        display: "flex",
                        flexDirection: "column",
                        opacity: v.eng.o0,
                        transition: "opacity .5s",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          padding: "8px 14px 4px",
                          fontSize: "9px",
                          fontWeight: "600",
                          color: "#1C1F1B",
                        }}
                      >
                        <span>{"9:41"}</span>
                        <span style={{ letterSpacing: "1px" }}>{"● ▲ ▮"}</span>
                      </div>
                      <div style={{ padding: "4px 12px", display: "flex", flexDirection: "column", gap: "9px" }}>
                        <span style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                          <svg viewBox="0 0 100 100" width="18" height="18" aria-hidden="true" style={{ display: "block", flex: "none" }}>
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
                          <svg viewBox="0 0 100 100" width="26" height="26" aria-hidden="true" style={{ display: "block", flex: "none" }}>
                            <circle cx="50" cy="50" r="44" fill="none" stroke="#B5502B" strokeWidth="7" />
                            <path d="M50 6 A44 44 0 0 1 50 94 Z" fill="#B5502B" />
                          </svg>
                        </div>{" "}
                        <span style={{ display: "flex", gap: "5px" }}>
                          <span
                            style={{ fontSize: "8px", padding: "4px 7px", borderRadius: "999px", background: "#1C1F1B", color: "#F2ECE1" }}
                          >
                            {"Coffee"}
                          </span>
                          <span
                            style={{ fontSize: "8px", padding: "4px 7px", borderRadius: "999px", background: "#EFE8DC", color: "#1C1F1B" }}
                          >
                            {"Beans"}
                          </span>
                          <span
                            style={{ fontSize: "8px", padding: "4px 7px", borderRadius: "999px", background: "#EFE8DC", color: "#1C1F1B" }}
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
                    <div
                      style={{
                        position: "absolute",
                        inset: "0",
                        background: "#FBF8F2",
                        display: "flex",
                        flexDirection: "column",
                        opacity: v.eng.o1,
                        transition: "opacity .5s",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          padding: "8px 14px 4px",
                          fontSize: "9px",
                          fontWeight: "600",
                          color: "#1C1F1B",
                        }}
                      >
                        <span>{"9:41"}</span>
                        <span style={{ letterSpacing: "1px" }}>{"● ▲ ▮"}</span>
                      </div>
                      <div style={{ padding: "4px 12px" }}>
                        <span
                          style={{
                            fontFamily: "var(--font-inter-tight), sans-serif",
                            fontWeight: "700",
                            fontSize: "16px",
                            letterSpacing: "-0.03em",
                            color: "#1C1F1B",
                          }}
                        >
                          {"Menu"}
                        </span>
                        <div
                          style={{ display: "flex", alignItems: "center", gap: "8px", padding: "7px 0", borderBottom: "1px solid #EEE7DA" }}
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
                                  style={{ width: "100%", height: "100%", background: "#1C1F1B", position: "relative", overflow: "hidden" }}
                                >
                                  <span style={{ position: "absolute", right: "-40px", top: "-10px" }}>
                                    <svg
                                      viewBox="0 0 100 100"
                                      width="170"
                                      height="170"
                                      aria-hidden="true"
                                      style={{ display: "block", flex: "none" }}
                                    >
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
                          </span>
                          <span style={{ flex: "1", display: "flex", flexDirection: "column" }}>
                            <strong style={{ fontSize: "10px", color: "#1C1F1B" }}>{"Espresso"}</strong>
                            <span style={{ fontSize: "8px", color: "#8A8375" }}>{"Ready in 8 min"}</span>
                          </span>
                          <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "9px", color: "#1C1F1B" }}>
                            {"₹180"}
                          </span>
                        </div>
                        <div
                          style={{ display: "flex", alignItems: "center", gap: "8px", padding: "7px 0", borderBottom: "1px solid #EEE7DA" }}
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
                                    background: "#2E4636",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                  }}
                                >
                                  <svg
                                    viewBox="0 0 100 100"
                                    width="70"
                                    height="70"
                                    aria-hidden="true"
                                    style={{ display: "block", flex: "none" }}
                                  >
                                    <circle cx="50" cy="50" r="44" fill="none" stroke="#F2ECE1" strokeWidth="7" />
                                    <path d="M50 6 A44 44 0 0 1 50 94 Z" fill="#F2ECE1" />
                                  </svg>
                                </div>
                              </div>
                            </div>
                          </span>
                          <span style={{ flex: "1", display: "flex", flexDirection: "column" }}>
                            <strong style={{ fontSize: "10px", color: "#1C1F1B" }}>{"Cortado"}</strong>
                            <span style={{ fontSize: "8px", color: "#8A8375" }}>{"Ready in 8 min"}</span>
                          </span>
                          <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "9px", color: "#1C1F1B" }}>
                            {"₹220"}
                          </span>
                        </div>
                        <div
                          style={{ display: "flex", alignItems: "center", gap: "8px", padding: "7px 0", borderBottom: "1px solid #EEE7DA" }}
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
                          style={{ display: "flex", alignItems: "center", gap: "8px", padding: "7px 0", borderBottom: "1px solid #EEE7DA" }}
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
                                    background: "#C99A4E",
                                    padding: "16px",
                                    boxSizing: "border-box",
                                    display: "flex",
                                    flexDirection: "column",
                                    justifyContent: "space-between",
                                    color: "#1C1F1B",
                                  }}
                                >
                                  <span
                                    style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "7px", letterSpacing: "0.14em" }}
                                  >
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
                            </div>
                          </span>
                          <span style={{ flex: "1", display: "flex", flexDirection: "column" }}>
                            <strong style={{ fontSize: "10px", color: "#1C1F1B" }}>{"Oat latte"}</strong>
                            <span style={{ fontSize: "8px", color: "#8A8375" }}>{"Ready in 8 min"}</span>
                          </span>
                          <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "9px", color: "#1C1F1B" }}>
                            {"₹260"}
                          </span>
                        </div>
                        <div
                          style={{ display: "flex", alignItems: "center", gap: "8px", padding: "7px 0", borderBottom: "1px solid #EEE7DA" }}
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
                        </div>
                      </div>
                    </div>
                    <div
                      style={{
                        position: "absolute",
                        inset: "0",
                        background: "#FBF8F2",
                        display: "flex",
                        flexDirection: "column",
                        opacity: v.eng.o2,
                        transition: "opacity .5s",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          padding: "8px 14px 4px",
                          fontSize: "9px",
                          fontWeight: "600",
                          color: "#1C1F1B",
                        }}
                      >
                        <span>{"9:41"}</span>
                        <span style={{ letterSpacing: "1px" }}>{"● ▲ ▮"}</span>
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
                    <div
                      style={{
                        position: "absolute",
                        inset: "0",
                        background: "#FBF8F2",
                        display: "flex",
                        flexDirection: "column",
                        opacity: v.eng.o3,
                        transition: "opacity .5s",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          padding: "8px 14px 4px",
                          fontSize: "9px",
                          fontWeight: "600",
                          color: "#1C1F1B",
                        }}
                      >
                        <span>{"9:41"}</span>
                        <span style={{ letterSpacing: "1px" }}>{"● ▲ ▮"}</span>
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
                          style={{ display: "flex", alignItems: "center", gap: "8px", padding: "7px 0", borderBottom: "1px solid #EEE7DA" }}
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
                          style={{ display: "flex", alignItems: "center", gap: "8px", padding: "7px 0", borderBottom: "1px solid #EEE7DA" }}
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
                          style={{ display: "flex", justifyContent: "space-between", fontSize: "9px", color: "#6B6457", paddingTop: "4px" }}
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
                    <div
                      style={{
                        position: "absolute",
                        inset: "0",
                        background: "#FBF8F2",
                        display: "flex",
                        flexDirection: "column",
                        opacity: v.eng.o4,
                        transition: "opacity .5s",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          padding: "8px 14px 4px",
                          fontSize: "9px",
                          fontWeight: "600",
                          color: "#1C1F1B",
                        }}
                      >
                        <span>{"9:41"}</span>
                        <span style={{ letterSpacing: "1px" }}>{"● ▲ ▮"}</span>
                      </div>
                      <div style={{ padding: "4px 12px", display: "flex", flexDirection: "column", gap: "7px" }}>
                        <span
                          style={{
                            fontFamily: "var(--font-inter-tight), sans-serif",
                            fontWeight: "700",
                            fontSize: "16px",
                            letterSpacing: "-0.03em",
                            color: "#1C1F1B",
                          }}
                        >
                          {"Pay ₹490"}
                        </span>
                        <span
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                            padding: "9px",
                            borderRadius: "10px",
                            border: "1px solid #1C1F1B",
                            background: "#FFFFFF",
                          }}
                        >
                          <span
                            style={{
                              width: "22px",
                              height: "22px",
                              borderRadius: "6px",
                              background: "#F4F6FB",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            <img
                              src="/design/0a437f195b80.svg"
                              alt=""
                              width="14"
                              height="14"
                              style={{ width: "14px", height: "14px", display: "block", flex: "none" }}
                            />
                          </span>
                          <span style={{ flex: "1", fontSize: "10px", color: "#1C1F1B" }}>{"Google Pay"}</span>
                          <span
                            style={{
                              width: "10px",
                              height: "10px",
                              borderRadius: "50%",
                              border: "2px solid #1C1F1B",
                              background: "#1C1F1B",
                            }}
                          />
                        </span>
                        <span
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                            padding: "9px",
                            borderRadius: "10px",
                            border: "1px solid #E6DDCD",
                            background: "#FFFFFF",
                          }}
                        >
                          <span
                            style={{
                              width: "22px",
                              height: "22px",
                              borderRadius: "6px",
                              background: "#F4F6FB",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            <img
                              src="/design/319aca24c38c.svg"
                              alt=""
                              width="14"
                              height="14"
                              style={{ width: "14px", height: "14px", display: "block", flex: "none" }}
                            />
                          </span>
                          <span style={{ flex: "1", fontSize: "10px", color: "#1C1F1B" }}>{"Card via Razorpay"}</span>
                          <span
                            style={{
                              width: "10px",
                              height: "10px",
                              borderRadius: "50%",
                              border: "2px solid #1C1F1B",
                              background: "transparent",
                            }}
                          />
                        </span>
                        <span
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                            padding: "9px",
                            borderRadius: "10px",
                            border: "1px solid #E6DDCD",
                            background: "#FFFFFF",
                          }}
                        >
                          <span
                            style={{
                              width: "22px",
                              height: "22px",
                              borderRadius: "6px",
                              background: "#F4F6FB",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            <span style={{ fontSize: "8px", fontWeight: "800" }}>{"UPI"}</span>
                          </span>
                          <span style={{ flex: "1", fontSize: "10px", color: "#1C1F1B" }}>{"UPI ID"}</span>
                          <span
                            style={{
                              width: "10px",
                              height: "10px",
                              borderRadius: "50%",
                              border: "2px solid #1C1F1B",
                              background: "transparent",
                            }}
                          />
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
                          {"Pay securely"}
                        </span>
                        <span style={{ fontSize: "8px", color: "#8A8375", textAlign: "center" }}>{"Sample screen"}</span>
                      </div>
                    </div>
                    <div
                      style={{
                        position: "absolute",
                        inset: "0",
                        background: "#FBF8F2",
                        display: "flex",
                        flexDirection: "column",
                        opacity: v.eng.o5,
                        transition: "opacity .5s",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          padding: "8px 14px 4px",
                          fontSize: "9px",
                          fontWeight: "600",
                          color: "#1C1F1B",
                        }}
                      >
                        <span>{"9:41"}</span>
                        <span style={{ letterSpacing: "1px" }}>{"● ▲ ▮"}</span>
                      </div>
                      <div style={{ padding: "4px 12px", display: "flex", flexDirection: "column", gap: "10px" }}>
                        <span
                          style={{
                            fontFamily: "var(--font-inter-tight), sans-serif",
                            fontWeight: "700",
                            fontSize: "16px",
                            letterSpacing: "-0.03em",
                            color: "#1C1F1B",
                          }}
                        >
                          {"Brewing now"}
                        </span>
                        <div
                          style={{
                            height: "90px",
                            borderRadius: "12px",
                            background: "#2E4636",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <svg viewBox="0 0 100 100" width="48" height="48" aria-hidden="true" style={{ display: "block", flex: "none" }}>
                            <circle cx="50" cy="50" r="44" fill="none" stroke="#F2ECE1" strokeWidth="7" />
                            <path d="M50 6 A44 44 0 0 1 50 94 Z" fill="#F2ECE1" />
                          </svg>
                        </div>
                        <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                          <span style={{ width: "14px", height: "14px", borderRadius: "50%", background: "#B5502B", flex: "none" }} />
                          <span style={{ flex: "1", fontSize: "10px", color: "#1C1F1B" }}>{"Order placed"}</span>
                          <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "8px", color: "#8A8375" }}>
                            {"9:41"}
                          </span>
                        </span>
                        <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                          <span style={{ width: "14px", height: "14px", borderRadius: "50%", background: "#B5502B", flex: "none" }} />
                          <span style={{ flex: "1", fontSize: "10px", color: "#1C1F1B" }}>{"Brewing"}</span>
                          <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "8px", color: "#8A8375" }}>{"now"}</span>
                        </span>
                        <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                          <span style={{ width: "14px", height: "14px", borderRadius: "50%", background: "#E6DDCD", flex: "none" }} />
                          <span style={{ flex: "1", fontSize: "10px", color: "#1C1F1B" }}>{"Ready for pickup"}</span>
                          <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "8px", color: "#8A8375" }}>
                            {"~9:49"}
                          </span>
                        </span>
                      </div>
                    </div>
                    <div
                      style={{
                        position: "absolute",
                        inset: "0",
                        background: "#FBF8F2",
                        display: "flex",
                        flexDirection: "column",
                        opacity: v.eng.o6,
                        transition: "opacity .5s",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          padding: "8px 14px 4px",
                          fontSize: "9px",
                          fontWeight: "600",
                          color: "#1C1F1B",
                        }}
                      >
                        <span>{"9:41"}</span>
                        <span style={{ letterSpacing: "1px" }}>{"● ▲ ▮"}</span>
                      </div>
                      <div style={{ padding: "4px 12px", display: "flex", flexDirection: "column", gap: "10px" }}>
                        <span
                          style={{
                            fontFamily: "var(--font-inter-tight), sans-serif",
                            fontWeight: "700",
                            fontSize: "16px",
                            letterSpacing: "-0.03em",
                            color: "#1C1F1B",
                          }}
                        >
                          {"Rewards"}
                        </span>
                        <div
                          style={{
                            background: "#1C1F1B",
                            borderRadius: "14px",
                            padding: "14px",
                            display: "flex",
                            flexDirection: "column",
                            gap: "10px",
                          }}
                        >
                          <span style={{ display: "flex", justifyContent: "space-between", color: "#F2ECE1", fontSize: "9px" }}>
                            <span>{"HALFMOON CARD"}</span>
                            <svg viewBox="0 0 100 100" width="14" height="14" aria-hidden="true" style={{ display: "block", flex: "none" }}>
                              <circle cx="50" cy="50" r="44" fill="none" stroke="#C99A4E" strokeWidth="7" />
                              <path d="M50 6 A44 44 0 0 1 50 94 Z" fill="#C99A4E" />
                            </svg>
                          </span>
                          <span style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "6px" }}>
                            <span style={{ aspectRatio: "1", borderRadius: "50%", border: "1.5px solid #C99A4E", background: "#C99A4E" }} />
                            <span style={{ aspectRatio: "1", borderRadius: "50%", border: "1.5px solid #C99A4E", background: "#C99A4E" }} />
                            <span style={{ aspectRatio: "1", borderRadius: "50%", border: "1.5px solid #C99A4E", background: "#C99A4E" }} />
                            <span style={{ aspectRatio: "1", borderRadius: "50%", border: "1.5px solid #C99A4E", background: "#C99A4E" }} />
                            <span style={{ aspectRatio: "1", borderRadius: "50%", border: "1.5px solid #C99A4E", background: "#C99A4E" }} />
                            <span style={{ aspectRatio: "1", borderRadius: "50%", border: "1.5px solid #C99A4E", background: "#C99A4E" }} />
                            <span style={{ aspectRatio: "1", borderRadius: "50%", border: "1.5px solid #C99A4E", background: "#C99A4E" }} />
                            <span
                              style={{ aspectRatio: "1", borderRadius: "50%", border: "1.5px solid #C99A4E", background: "transparent" }}
                            />
                            <span
                              style={{ aspectRatio: "1", borderRadius: "50%", border: "1.5px solid #C99A4E", background: "transparent" }}
                            />
                            <span
                              style={{ aspectRatio: "1", borderRadius: "50%", border: "1.5px solid #C99A4E", background: "transparent" }}
                            />
                          </span>
                          <span style={{ fontSize: "10px", color: "#F2ECE1" }}>{"3 more for a free coffee"}</span>
                        </div>
                        <span
                          style={{
                            display: "block",
                            textAlign: "center",
                            fontSize: "10px",
                            fontWeight: "700",
                            color: "#F2ECE1",
                            background: "#1C1F1B",
                            borderRadius: "10px",
                            padding: "9px",
                          }}
                        >
                          {"Order again"}
                        </span>
                      </div>
                    </div>
                    <div
                      style={{
                        position: "absolute",
                        inset: "0",
                        background: "#E9E2D6",
                        display: "flex",
                        flexDirection: "column",
                        opacity: v.eng.o7,
                        transition: "opacity .5s",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          padding: "8px 14px 4px",
                          fontSize: "9px",
                          fontWeight: "600",
                          color: "#1C1F1B",
                        }}
                      >
                        <span>{"9:41"}</span>
                        <span style={{ letterSpacing: "1px" }}>{"● ▲ ▮"}</span>
                      </div>
                      <div style={{ padding: "20px 12px", display: "flex", flexDirection: "column", gap: "8px", alignItems: "center" }}>
                        <span
                          style={{
                            fontFamily: "var(--font-inter-tight), sans-serif",
                            fontSize: "40px",
                            fontWeight: "300",
                            color: "#1C1F1B",
                          }}
                        >
                          {"9:49"}
                        </span>
                        <span style={{ fontSize: "9px", color: "#6B6457" }}>{"Saturday, 27 December"}</span>
                        <div
                          style={{
                            width: "100%",
                            marginTop: "18px",
                            background: "rgba(255,255,255,0.85)",
                            border: "1px solid #E6DDCD",
                            borderRadius: "14px",
                            padding: "10px",
                            display: "flex",
                            gap: "8px",
                            alignItems: "flex-start",
                            boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
                          }}
                        >
                          <span
                            style={{
                              width: "24px",
                              height: "24px",
                              borderRadius: "6px",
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
                          <span style={{ flex: "1", display: "flex", flexDirection: "column", gap: "2px" }}>
                            <span style={{ display: "flex", justifyContent: "space-between", fontSize: "8px", color: "#8A8375" }}>
                              <span>{"HALFMOON"}</span>
                              <span>{"now"}</span>
                            </span>
                            <strong style={{ fontSize: "10px", color: "#1C1F1B" }}>{"Your flat white is ready ☕"}</strong>
                            <span style={{ fontSize: "9px", color: "#6B6457" }}>{"Counter 2, Hauz Khas."}</span>
                          </span>
                        </div>
                      </div>
                    </div>
                    <span
                      style={{
                        position: "absolute",
                        left: "50%",
                        top: "7px",
                        width: "9px",
                        height: "9px",
                        marginLeft: "-4px",
                        borderRadius: "50%",
                        background: "#0A0D1A",
                      }}
                    />
                  </div>
                </div>
                <span style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "12px", fontWeight: "600" }}>
                  <img
                    src="/design/9a2cbb34c3f4.svg"
                    alt=""
                    width="14"
                    height="14"
                    style={{ width: "14px", height: "14px", display: "block", flex: "none" }}
                  />
                  {"Android"}
                </span>
              </div>{" "}
            </div>{" "}
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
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
                {"Sample app"}
              </span>
              <span style={{ fontSize: "12px", color: "#5A6178" }}>{"Same code, both phones"}</span>
            </div>{" "}
            <div
              role="group"
              aria-label="Choose a screen"
              style={{ display: "flex", gap: "6px", flexWrap: "wrap", justifyContent: "center", maxWidth: "460px" }}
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
                {"Home"}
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
                {"Menu"}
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
                {"Product"}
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
                {"Cart"}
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
                {"UPI pay"}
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
                {"Tracking"}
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
                {"Rewards"}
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
                {"Notification"}
              </button>
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <section aria-label="Built with, and launched on" style={{ paddingTop: "56px" }}>
        {" "}
        <p style={{ margin: "0 0 18px", textAlign: "center", fontSize: "14px", color: "#5A6178" }}>{"Built with, and launched on"}</p>{" "}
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
                  src="/design/1de02ddde4e8.svg"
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
                  {"iOS"}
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
                  src="/design/9a2cbb34c3f4.svg"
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
                  {"Android"}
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
                  src="/design/545e637ce87c.svg"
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
                  {"Flutter"}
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
                  src="/design/34e16811d11e.svg"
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
                  {"React Native"}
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
                  src="/design/9500e012d0db.svg"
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
                  {"Kotlin"}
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
                  src="/design/f463f63f3e26.svg"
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
                  {"Swift"}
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
                  src="/design/d8ee36de2369.svg"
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
                  {"Firebase"}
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
                  src="/design/dcf1f20344f2.svg"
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
                  {"Supabase"}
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
                  src="/design/5ca5735dab2b.svg"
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
                  {"Node.js"}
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
                  src="/design/4b36d118b599.svg"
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
                  {"Expo"}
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
                  src="/design/319aca24c38c.svg"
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
                  {"Razorpay"}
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
                  src="/design/4243dc251d8b.svg"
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
                  {"Stripe"}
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
                  src="/design/0a437f195b80.svg"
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
                  {"Google Pay"}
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
                  src="/design/a8e703752d2c.svg"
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
                  {"App Store"}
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
                  src="/design/2198f16b7ab4.svg"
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
                  {"Google Play"}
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
                  src="/design/1de02ddde4e8.svg"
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
                  {"iOS"}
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
                  src="/design/9a2cbb34c3f4.svg"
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
                  {"Android"}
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
                  src="/design/545e637ce87c.svg"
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
                  {"Flutter"}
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
                  src="/design/34e16811d11e.svg"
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
                  {"React Native"}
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
                  src="/design/9500e012d0db.svg"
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
                  {"Kotlin"}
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
                  src="/design/f463f63f3e26.svg"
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
                  {"Swift"}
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
                  src="/design/d8ee36de2369.svg"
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
                  {"Firebase"}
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
                  src="/design/dcf1f20344f2.svg"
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
                  {"Supabase"}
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
                  src="/design/5ca5735dab2b.svg"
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
                  {"Node.js"}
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
                  src="/design/4b36d118b599.svg"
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
                  {"Expo"}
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
                  src="/design/319aca24c38c.svg"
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
                  {"Razorpay"}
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
                  src="/design/4243dc251d8b.svg"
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
                  {"Stripe"}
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
                  src="/design/0a437f195b80.svg"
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
                  {"Google Pay"}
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
                  src="/design/a8e703752d2c.svg"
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
                  {"App Store"}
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
                  src="/design/2198f16b7ab4.svg"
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
                  {"Google Play"}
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
                  src="/design/1de02ddde4e8.svg"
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
                  {"iOS"}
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
                  src="/design/9a2cbb34c3f4.svg"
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
                  {"Android"}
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
                  src="/design/545e637ce87c.svg"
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
                  {"Flutter"}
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
                  src="/design/34e16811d11e.svg"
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
                  {"React Native"}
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
                  src="/design/9500e012d0db.svg"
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
                  {"Kotlin"}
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
                  src="/design/f463f63f3e26.svg"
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
                  {"Swift"}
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
                  src="/design/d8ee36de2369.svg"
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
                  {"Firebase"}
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
                  src="/design/dcf1f20344f2.svg"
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
                  {"Supabase"}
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
                  src="/design/5ca5735dab2b.svg"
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
                  {"Node.js"}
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
                  src="/design/4b36d118b599.svg"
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
                  {"Expo"}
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
                  src="/design/319aca24c38c.svg"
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
                  {"Razorpay"}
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
                  src="/design/4243dc251d8b.svg"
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
                  {"Stripe"}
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
                  src="/design/0a437f195b80.svg"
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
                  {"Google Pay"}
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
                  src="/design/a8e703752d2c.svg"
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
                  {"App Store"}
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
                  src="/design/2198f16b7ab4.svg"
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
                  {"Google Play"}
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
                  src="/design/1de02ddde4e8.svg"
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
                  {"iOS"}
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
                  src="/design/9a2cbb34c3f4.svg"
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
                  {"Android"}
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
                  src="/design/545e637ce87c.svg"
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
                  {"Flutter"}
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
                  src="/design/34e16811d11e.svg"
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
                  {"React Native"}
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
                  src="/design/9500e012d0db.svg"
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
                  {"Kotlin"}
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
                  src="/design/f463f63f3e26.svg"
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
                  {"Swift"}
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
                  src="/design/d8ee36de2369.svg"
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
                  {"Firebase"}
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
                  src="/design/dcf1f20344f2.svg"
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
                  {"Supabase"}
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
                  src="/design/5ca5735dab2b.svg"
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
                  {"Node.js"}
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
                  src="/design/4b36d118b599.svg"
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
                  {"Expo"}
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
                  src="/design/319aca24c38c.svg"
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
                  {"Razorpay"}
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
                  src="/design/4243dc251d8b.svg"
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
                  {"Stripe"}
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
                  src="/design/0a437f195b80.svg"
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
                  {"Google Pay"}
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
                  src="/design/a8e703752d2c.svg"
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
                  {"App Store"}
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
                  src="/design/2198f16b7ab4.svg"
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
                  {"Google Play"}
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
            {"WHAT YOU GET"}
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
            {"Built around how your business actually works."}
          </h2>
          <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.6", color: "#5A6178" }}>
            {"From the first sketch to the store listing, and the updates after."}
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
              <div style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: "14px" }}>
                <span
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "5px",
                    padding: "8px",
                    width: "74px",
                    height: "130px",
                    boxSizing: "border-box",
                    border: "1.5px solid #C3CADB",
                    borderRadius: "12px",
                    background: "#FFFFFF",
                  }}
                >
                  <span style={{ height: "8px", width: "60%", background: "#DCE1EC", borderRadius: "3px" }} />
                  <span style={{ height: "40px", background: "#EEF1F6", borderRadius: "6px" }} />
                  <span style={{ height: "5px", background: "#DCE1EC", borderRadius: "3px" }} />
                  <span style={{ height: "5px", width: "70%", background: "#DCE1EC", borderRadius: "3px" }} />
                  <span style={{ marginTop: "auto", height: "14px", background: "#C3CADB", borderRadius: "4px" }} />
                </span>
                <span style={{ color: "#8A90A6" }}>{"→"}</span>
                <span
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "5px",
                    padding: "8px",
                    width: "74px",
                    height: "130px",
                    boxSizing: "border-box",
                    border: "1.5px solid #C3CADB",
                    borderRadius: "12px",
                    background: "#FFFFFF",
                  }}
                >
                  <span style={{ height: "8px", width: "60%", background: "#DCE1EC", borderRadius: "3px" }} />
                  <span style={{ height: "40px", background: "#EEF1F6", borderRadius: "6px" }} />
                  <span style={{ height: "5px", background: "#DCE1EC", borderRadius: "3px" }} />
                  <span style={{ height: "5px", width: "70%", background: "#DCE1EC", borderRadius: "3px" }} />
                  <span style={{ marginTop: "auto", height: "14px", background: "#C3CADB", borderRadius: "4px" }} />
                </span>
                <span style={{ color: "#8A90A6" }}>{"→"}</span>
                <span
                  style={{
                    width: "74px",
                    height: "130px",
                    borderRadius: "12px",
                    overflow: "hidden",
                    border: "1.5px solid #1C1F1B",
                    background: "#FBF8F2",
                    display: "flex",
                    flexDirection: "column",
                    gap: "4px",
                    padding: "6px",
                    boxSizing: "border-box",
                  }}
                >
                  <div style={{ width: "60px", height: "46px", overflow: "hidden", position: "relative", flex: "none" }}>
                    <div
                      style={{
                        position: "absolute",
                        left: "50%",
                        top: "50%",
                        width: "261px",
                        height: "200px",
                        transform: "translate(-50%, -50%) scale(0.230)",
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
                  <strong style={{ fontSize: "8px", color: "#1C1F1B" }}>{"Flat white"}</strong>
                  <span style={{ fontSize: "7px", color: "#6B6457" }}>{"₹240"}</span>
                  <span style={{ marginTop: "auto" }}>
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
                      {"Add"}
                    </span>
                  </span>
                </span>
                <span
                  style={{ display: "flex", flexDirection: "column", gap: "4px", fontSize: "11px", color: "#5A6178", maxWidth: "110px" }}
                >
                  <img
                    src="/design/d0fdda97295f.svg"
                    alt=""
                    width="18"
                    height="18"
                    style={{ width: "18px", height: "18px", display: "block", flex: "none" }}
                  />
                  {"Tap through it before a line of code."}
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
                {"Product design"}
              </h3>
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A6178" }}>
                {"User flows, wireframes and a clickable prototype you can test before we build."}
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
              <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "10px", alignItems: "center" }}>
                <span style={{ display: "flex", gap: "14px" }}>
                  <span
                    style={{
                      width: "46px",
                      height: "46px",
                      borderRadius: "12px",
                      background: "#F4F6FB",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <img
                      src="/design/1de02ddde4e8.svg"
                      alt=""
                      width="24"
                      height="24"
                      style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                    />
                  </span>
                  <span
                    style={{
                      width: "46px",
                      height: "46px",
                      borderRadius: "12px",
                      background: "#F4F6FB",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <img
                      src="/design/545e637ce87c.svg"
                      alt=""
                      width="24"
                      height="24"
                      style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                    />
                  </span>
                  <span
                    style={{
                      width: "46px",
                      height: "46px",
                      borderRadius: "12px",
                      background: "#F4F6FB",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <img
                      src="/design/9a2cbb34c3f4.svg"
                      alt=""
                      width="24"
                      height="24"
                      style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                    />
                  </span>
                </span>
                <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "11px", color: "#5A6178" }}>
                  {"1 codebase → 2 stores"}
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
                {"One build, two stores"}
              </h3>
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A6178" }}>
                {"Flutter or React Native for iOS and Android, with native performance."}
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
                  border: "1px solid #E4E8F1",
                  borderRadius: "12px",
                  overflow: "hidden",
                  display: "grid",
                  gridTemplateColumns: "56px 1fr",
                }}
              >
                <span style={{ background: "#0A0F24", display: "flex", flexDirection: "column", gap: "6px", padding: "10px 8px" }}>
                  <span style={{ height: "5px", borderRadius: "3px", background: "#8FA9FF" }} />
                  <span style={{ height: "5px", borderRadius: "3px", background: "#26305A" }} />
                  <span style={{ height: "5px", borderRadius: "3px", background: "#26305A" }} />
                  <span style={{ height: "5px", borderRadius: "3px", background: "#26305A" }} />
                  <span style={{ height: "5px", borderRadius: "3px", background: "#26305A" }} />
                </span>
                <span style={{ padding: "10px", display: "flex", flexDirection: "column", gap: "6px" }}>
                  <span style={{ display: "flex", gap: "6px" }}>
                    <span
                      style={{
                        flex: "1",
                        padding: "5px",
                        borderRadius: "6px",
                        background: "#F4F6FB",
                        display: "flex",
                        flexDirection: "column",
                      }}
                    >
                      <span style={{ fontSize: "8px", color: "#5A6178" }}>{"Orders"}</span>
                      <strong style={{ fontSize: "11px" }}>{"[XXX]"}</strong>
                    </span>
                    <span
                      style={{
                        flex: "1",
                        padding: "5px",
                        borderRadius: "6px",
                        background: "#F4F6FB",
                        display: "flex",
                        flexDirection: "column",
                      }}
                    >
                      <span style={{ fontSize: "8px", color: "#5A6178" }}>{"Users"}</span>
                      <strong style={{ fontSize: "11px" }}>{"[X,XXX]"}</strong>
                    </span>
                  </span>
                  <span
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontSize: "9px",
                      padding: "3px 0",
                      borderTop: "1px solid #EEF1F6",
                    }}
                  >
                    <span>{"#1040"}</span>
                    <span style={{ color: "#0F7A63" }}>{"Paid"}</span>
                  </span>
                  <span
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontSize: "9px",
                      padding: "3px 0",
                      borderTop: "1px solid #EEF1F6",
                    }}
                  >
                    <span>{"#1041"}</span>
                    <span style={{ color: "#0F7A63" }}>{"Paid"}</span>
                  </span>
                  <span
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontSize: "9px",
                      padding: "3px 0",
                      borderTop: "1px solid #EEF1F6",
                    }}
                  >
                    <span>{"#1042"}</span>
                    <span style={{ color: "#0F7A63" }}>{"Paid"}</span>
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
                {"Backend and admin panel"}
              </h3>
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A6178" }}>
                {"APIs, databases and a simple dashboard to manage users, orders and content."}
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
                    padding: "7px 10px",
                    borderRadius: "10px",
                    background: "#F8F9FC",
                    border: "1px solid #E4E8F1",
                    fontSize: "12.5px",
                  }}
                >
                  <img
                    src="/design/0a437f195b80.svg"
                    alt=""
                    width="16"
                    height="16"
                    style={{ width: "16px", height: "16px", display: "block", flex: "none" }}
                  />
                  {"UPI and Google Pay"}
                </span>
                <span
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "7px 10px",
                    borderRadius: "10px",
                    background: "#F8F9FC",
                    border: "1px solid #E4E8F1",
                    fontSize: "12.5px",
                  }}
                >
                  <img
                    src="/design/319aca24c38c.svg"
                    alt=""
                    width="16"
                    height="16"
                    style={{ width: "16px", height: "16px", display: "block", flex: "none" }}
                  />
                  {"Cards via Razorpay"}
                </span>
                <span
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "7px 10px",
                    borderRadius: "10px",
                    background: "#F8F9FC",
                    border: "1px solid #E4E8F1",
                    fontSize: "12.5px",
                  }}
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="16"
                    height="16"
                    fill="none"
                    stroke="#1F4FE0"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none" }}
                  >
                    <rect x="7" y="3" width="10" height="18" rx="2.5" />
                    <path d="M11 18h2" />
                  </svg>
                  {"OTP and Google sign-in"}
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
                {"Payments and logins"}
              </h3>
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A6178" }}>
                {"UPI, Razorpay, Stripe, OTP login, Google and Apple sign-in."}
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
                      borderRadius: "12px",
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid #26305A",
                    } as CSSProperties
                  }
                >
                  <span
                    style={{
                      width: "32px",
                      height: "32px",
                      borderRadius: "8px",
                      background: "#FFFFFF",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <img
                      src="/design/a8e703752d2c.svg"
                      alt=""
                      width="18"
                      height="18"
                      style={{ width: "18px", height: "18px", display: "block", flex: "none" }}
                    />
                  </span>
                  <span style={{ flex: "1", display: "flex", flexDirection: "column", gap: "2px" }}>
                    <strong style={{ fontSize: "13px", color: "#FFFFFF" }}>{"App Store"}</strong>
                    <span style={{ fontSize: "11px", color: "#A3ABCF" }}>{"Listing, screenshots, review"}</span>
                  </span>
                  <span style={{ fontSize: "11px", color: "#22D3EE" }}>{"✓ Approved"}</span>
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
                      borderRadius: "12px",
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid #26305A",
                    } as CSSProperties
                  }
                >
                  <span
                    style={{
                      width: "32px",
                      height: "32px",
                      borderRadius: "8px",
                      background: "#FFFFFF",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <img
                      src="/design/2198f16b7ab4.svg"
                      alt=""
                      width="18"
                      height="18"
                      style={{ width: "18px", height: "18px", display: "block", flex: "none" }}
                    />
                  </span>
                  <span style={{ flex: "1", display: "flex", flexDirection: "column", gap: "2px" }}>
                    <strong style={{ fontSize: "13px", color: "#FFFFFF" }}>{"Google Play"}</strong>
                    <span style={{ fontSize: "11px", color: "#A3ABCF" }}>{"Listing, testing track, release"}</span>
                  </span>
                  <span style={{ fontSize: "11px", color: "#22D3EE" }}>{"✓ Live"}</span>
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
                {"Store launch"}
              </h3>
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#A3ABCF" }}>
                {"We handle App Store and Play Store listings, reviews and release."}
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
              <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "6px" }}>
                <span style={{ display: "flex", gap: "10px", alignItems: "baseline", fontSize: "12.5px" }}>
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "11px", color: "#1F4FE0", width: "34px" }}>
                    {"v1.4"}
                  </span>
                  <span style={{ color: "#0A0D1A" }}>{"Rewards card"}</span>
                </span>
                <span style={{ display: "flex", gap: "10px", alignItems: "baseline", fontSize: "12.5px" }}>
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "11px", color: "#8A90A6", width: "34px" }}>
                    {"v1.3"}
                  </span>
                  <span style={{ color: "#5A6178" }}>{"Android 15 update"}</span>
                </span>
                <span style={{ display: "flex", gap: "10px", alignItems: "baseline", fontSize: "12.5px" }}>
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "11px", color: "#8A90A6", width: "34px" }}>
                    {"v1.2"}
                  </span>
                  <span style={{ color: "#5A6178" }}>{"Faster checkout"}</span>
                </span>
                <span style={{ display: "flex", gap: "10px", alignItems: "baseline", fontSize: "12.5px" }}>
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "11px", color: "#8A90A6", width: "34px" }}>
                    {"v1.1"}
                  </span>
                  <span style={{ color: "#5A6178" }}>{"Bug fixes"}</span>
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
                {"Updates and support"}
              </h3>
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A6178" }}>
                {"Bug fixes, OS updates and new features on a simple monthly plan."}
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
                {"DESIGN FIRST"}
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
                  <span className="strike pr-s">{"guesswork"}</span>
                </span>
                {"."}
                <br />
                {"Tap the app before we build it."}
              </h2>{" "}
            </div>{" "}
            <p className="pr-d" style={{ margin: "0", maxWidth: "360px", fontSize: "17px", lineHeight: "1.6" }}>
              {"Fixing a design takes minutes. Fixing code takes weeks. So you get a clickable prototype on your own phone first."}
            </p>{" "}
          </div>{" "}
          <div
            style={{ display: "grid", gridTemplateColumns: "minmax(0, 1.5fr) minmax(0, 1fr)", gap: "24px", alignItems: "stretch" }}
            className="dk-grid"
          >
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
              <span style={{ display: "flex", justifyContent: "space-between" }}>
                <span
                  style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.12em", color: "#8FA9FF" }}
                >
                  {"CLICKABLE PROTOTYPE"}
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
                  {"Sample app"}
                </span>
              </span>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "6px", flexWrap: "wrap" }}>
                <div
                  className="cc"
                  style={{ "--i": "0", display: "flex", flexDirection: "column", alignItems: "center", gap: "10px" } as CSSProperties}
                >
                  <div
                    style={{
                      width: "120px",
                      height: "230px",
                      borderRadius: "20px",
                      background: "#0A0D1A",
                      padding: "5px",
                      boxSizing: "border-box",
                    }}
                  >
                    <div
                      style={{
                        position: "relative",
                        width: "100%",
                        height: "100%",
                        borderRadius: "16px",
                        overflow: "hidden",
                        background: "#FBF8F2",
                      }}
                    >
                      <div
                        style={{
                          position: "absolute",
                          left: "0",
                          top: "0",
                          width: "210px",
                          height: "403px",
                          transform: "scale(0.524)",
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
                  <span style={{ fontSize: "12px", color: "#A3ABCF" }}>{"Home"}</span>
                </div>
                <span
                  className="cc"
                  style={{ "--i": "0", color: "#8FA9FF", fontSize: "20px", alignSelf: "center", marginBottom: "26px" } as CSSProperties}
                >
                  {"→"}
                </span>
                <div
                  className="cc"
                  style={{ "--i": "1", display: "flex", flexDirection: "column", alignItems: "center", gap: "10px" } as CSSProperties}
                >
                  <div
                    style={{
                      width: "120px",
                      height: "230px",
                      borderRadius: "20px",
                      background: "#0A0D1A",
                      padding: "5px",
                      boxSizing: "border-box",
                    }}
                  >
                    <div
                      style={{
                        position: "relative",
                        width: "100%",
                        height: "100%",
                        borderRadius: "16px",
                        overflow: "hidden",
                        background: "#FBF8F2",
                      }}
                    >
                      <div
                        style={{
                          position: "absolute",
                          left: "0",
                          top: "0",
                          width: "210px",
                          height: "403px",
                          transform: "scale(0.524)",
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
                  <span style={{ fontSize: "12px", color: "#A3ABCF" }}>{"Product"}</span>
                </div>
                <span
                  className="cc"
                  style={{ "--i": "1", color: "#8FA9FF", fontSize: "20px", alignSelf: "center", marginBottom: "26px" } as CSSProperties}
                >
                  {"→"}
                </span>
                <div
                  className="cc"
                  style={{ "--i": "2", display: "flex", flexDirection: "column", alignItems: "center", gap: "10px" } as CSSProperties}
                >
                  <div
                    style={{
                      width: "120px",
                      height: "230px",
                      borderRadius: "20px",
                      background: "#0A0D1A",
                      padding: "5px",
                      boxSizing: "border-box",
                    }}
                  >
                    <div
                      style={{
                        position: "relative",
                        width: "100%",
                        height: "100%",
                        borderRadius: "16px",
                        overflow: "hidden",
                        background: "#FBF8F2",
                      }}
                    >
                      <div
                        style={{
                          position: "absolute",
                          left: "0",
                          top: "0",
                          width: "210px",
                          height: "403px",
                          transform: "scale(0.524)",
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
                  <span style={{ fontSize: "12px", color: "#A3ABCF" }}>{"Cart"}</span>
                </div>
                <span
                  className="cc"
                  style={{ "--i": "2", color: "#8FA9FF", fontSize: "20px", alignSelf: "center", marginBottom: "26px" } as CSSProperties}
                >
                  {"→"}
                </span>
                <div
                  className="cc"
                  style={{ "--i": "3", display: "flex", flexDirection: "column", alignItems: "center", gap: "10px" } as CSSProperties}
                >
                  <div
                    style={{
                      width: "120px",
                      height: "230px",
                      borderRadius: "20px",
                      background: "#0A0D1A",
                      padding: "5px",
                      boxSizing: "border-box",
                    }}
                  >
                    <div
                      style={{
                        position: "relative",
                        width: "100%",
                        height: "100%",
                        borderRadius: "16px",
                        overflow: "hidden",
                        background: "#FBF8F2",
                      }}
                    >
                      <div
                        style={{
                          position: "absolute",
                          left: "0",
                          top: "0",
                          width: "210px",
                          height: "403px",
                          transform: "scale(0.524)",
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
                          <div style={{ padding: "4px 12px", display: "flex", flexDirection: "column", gap: "10px" }}>
                            <span
                              style={{
                                fontFamily: "var(--font-inter-tight), sans-serif",
                                fontWeight: "700",
                                fontSize: "16px",
                                letterSpacing: "-0.03em",
                                color: "#1C1F1B",
                              }}
                            >
                              {"Brewing now"}
                            </span>
                            <div
                              style={{
                                height: "90px",
                                borderRadius: "12px",
                                background: "#2E4636",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                              }}
                            >
                              <svg
                                viewBox="0 0 100 100"
                                width="48"
                                height="48"
                                aria-hidden="true"
                                style={{ display: "block", flex: "none" }}
                              >
                                <circle cx="50" cy="50" r="44" fill="none" stroke="#F2ECE1" strokeWidth="7" />
                                <path d="M50 6 A44 44 0 0 1 50 94 Z" fill="#F2ECE1" />
                              </svg>
                            </div>
                            <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                              <span style={{ width: "14px", height: "14px", borderRadius: "50%", background: "#B5502B", flex: "none" }} />
                              <span style={{ flex: "1", fontSize: "10px", color: "#1C1F1B" }}>{"Order placed"}</span>
                              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "8px", color: "#8A8375" }}>
                                {"9:41"}
                              </span>
                            </span>
                            <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                              <span style={{ width: "14px", height: "14px", borderRadius: "50%", background: "#B5502B", flex: "none" }} />
                              <span style={{ flex: "1", fontSize: "10px", color: "#1C1F1B" }}>{"Brewing"}</span>
                              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "8px", color: "#8A8375" }}>
                                {"now"}
                              </span>
                            </span>
                            <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                              <span style={{ width: "14px", height: "14px", borderRadius: "50%", background: "#E6DDCD", flex: "none" }} />
                              <span style={{ flex: "1", fontSize: "10px", color: "#1C1F1B" }}>{"Ready for pickup"}</span>
                              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "8px", color: "#8A8375" }}>
                                {"~9:49"}
                              </span>
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <span style={{ fontSize: "12px", color: "#A3ABCF" }}>{"Tracking"}</span>
                </div>
              </div>
            </div>{" "}
            <div
              style={{
                background: "rgba(14,20,48,0.92)",
                border: "1px solid #1E2748",
                borderRadius: "28px",
                padding: "28px",
                display: "flex",
                flexDirection: "column",
                gap: "6px",
              }}
            >
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.12em", color: "#8FA9FF" }}>
                {"BEFORE ANY CODE"}
              </span>
              <ul style={{ listStyle: "none", margin: "8px 0 0", padding: "0" }}>
                <li
                  className="app"
                  style={
                    {
                      "--i": "0",
                      display: "flex",
                      gap: "12px",
                      alignItems: "flex-start",
                      fontSize: "17px",
                      lineHeight: "1.5",
                      padding: "14px 0",
                      borderTop: "1px solid #1E2748",
                      color: "#EEF1FF",
                    } as CSSProperties
                  }
                >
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
                  {"Every screen, tappable on your phone"}
                </li>
                <li
                  className="app"
                  style={
                    {
                      "--i": "1",
                      display: "flex",
                      gap: "12px",
                      alignItems: "flex-start",
                      fontSize: "17px",
                      lineHeight: "1.5",
                      padding: "14px 0",
                      borderTop: "1px solid #1E2748",
                      color: "#EEF1FF",
                    } as CSSProperties
                  }
                >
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
                  {"Your team tries it before we write code"}
                </li>
                <li
                  className="app"
                  style={
                    {
                      "--i": "2",
                      display: "flex",
                      gap: "12px",
                      alignItems: "flex-start",
                      fontSize: "17px",
                      lineHeight: "1.5",
                      padding: "14px 0",
                      borderTop: "1px solid #1E2748",
                      color: "#EEF1FF",
                    } as CSSProperties
                  }
                >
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
                  {"Changes cost minutes, not weeks"}
                </li>
                <li
                  className="app"
                  style={
                    {
                      "--i": "3",
                      display: "flex",
                      gap: "12px",
                      alignItems: "flex-start",
                      fontSize: "17px",
                      lineHeight: "1.5",
                      padding: "14px 0",
                      borderTop: "1px solid #1E2748",
                      color: "#EEF1FF",
                    } as CSSProperties
                  }
                >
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
                  {"You approve the prototype, then we build"}
                </li>
              </ul>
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
              {"From idea to both app stores."}
            </h2>
          </div>{" "}
          <p style={{ margin: "0", maxWidth: "360px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
            {"A first version usually ships in two to four months, then we keep improving it."}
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
              {"Discover"}
            </span>{" "}
            <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>
              {"Who it’s for and what the first version must do."}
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
              {"Design"}
            </span>{" "}
            <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>
              {"Flows, screens and a prototype you can tap."}
            </span>{" "}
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
              {"Build"}
            </span>{" "}
            <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>
              {"One codebase, weekly builds you can try."}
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
              {"Test"}
            </span>{" "}
            <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>
              {"On real phones, with your team, before launch."}
            </span>{" "}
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
              {"Launch"}
            </span>{" "}
            <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>{"Store listings, review and release."}</span>{" "}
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
              {"Support"}
            </span>{" "}
            <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>{"Fixes, OS updates and new features."}</span>{" "}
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
              {"One clear price, before we start."}
            </h2>
          </div>{" "}
          <p style={{ margin: "0", maxWidth: "360px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
            {"We scope it with you, then quote once in rupees, GST included. The code and store accounts are yours."}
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
                  src="/design/1de02ddde4e8.svg"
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
                  src="/design/9a2cbb34c3f4.svg"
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
                  src="/design/545e637ce87c.svg"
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
                {"App build"}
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
                {"₹[X,XX,000]"}
              </span>
              <span style={{ fontSize: "13px", color: "#5A6178" }}>{"Per app · GST included"}</span>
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
                {"Design and clickable prototype"}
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
                {"iOS and Android from one codebase"}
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
                {"Backend, admin panel and APIs"}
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
                {"Store publishing on both platforms"}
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
                  src="/design/d8ee36de2369.svg"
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
                  src="/design/2198f16b7ab4.svg"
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
                  src="/design/a8e703752d2c.svg"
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
                {"Care plan"}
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
              <span style={{ fontSize: "13px", color: "#A3ABCF" }}>{"After launch · cancel any month"}</span>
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
                {"Bug fixes and crash monitoring"}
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
                {"iOS and Android updates"}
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
                {"Small new features each month"}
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
                {"Monthly check-in"}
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
              {"DESIGN ONLY?"}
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
              {"Start with the UI and UX."}
            </span>{" "}
            <span style={{ fontSize: "15px", lineHeight: "1.6", color: "#5A6178" }}>
              {"Need screens and a prototype first, to test or raise money? We design those on their own too."}
            </span>{" "}
            <div style={{ flex: "1", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "120px" }}>
              <span style={{ display: "flex", gap: "10px" }}>
                <img
                  src="/design/d0fdda97295f.svg"
                  alt=""
                  width="30"
                  height="30"
                  style={{ width: "30px", height: "30px", display: "block", flex: "none" }}
                />
                <img
                  src="/design/04d4d3cac613.svg"
                  alt=""
                  width="30"
                  height="30"
                  style={{ width: "30px", height: "30px", display: "block", flex: "none" }}
                />
                <img
                  src="/design/90ef12358c80.svg"
                  alt=""
                  width="30"
                  height="30"
                  style={{ width: "30px", height: "30px", display: "block", flex: "none" }}
                />
                <img
                  src="/design/268c56bf4352.svg"
                  alt=""
                  width="30"
                  height="30"
                  style={{ width: "30px", height: "30px", display: "block", flex: "none" }}
                />
              </span>
            </div>{" "}
            <Link
              href="/services/ui-ux-design"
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
              {"UI/UX design "}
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
                    {"How much does an app cost?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"It depends on screens and features. You get a fixed quote after a short scoping call."}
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
                    {"8–16 weeks."}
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
                {"A first version usually ships in two to four months."}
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
                    {"Do I own the code?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"Yes. The source code and store accounts are yours."}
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
                    {"Either."}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "24px",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {"Flutter or React Native?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"Both give you one codebase for iOS and Android. We’ll pick what suits your app and your team."}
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
                    {"We handle it."}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "24px",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {"Will Apple and Google approve it?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"We follow their guidelines and manage the review. The final call is theirs, but we fix anything they flag."}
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
                    {"Can you take over an existing app?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"Yes. We review the code first, then fix, improve or rebuild as needed."}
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
              {"Tell us about your app idea. We’ll help shape a first version worth building, and send one fixed price."}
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
              <select name="service" defaultValue={"App development"}>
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
