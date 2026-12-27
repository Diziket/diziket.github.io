"use client";
// Generated from the design export (Ads). Edit the copy here; layout and styles come from the design.
/* eslint-disable @typescript-eslint/no-explicit-any, @next/next/no-img-element */
import { type CSSProperties } from "react";
import Link from "next/link";
import { useDC } from "./dc";
import { Component } from "./Ads.logic";
import "./Ads.css";

export function AdsPage() {
  const { prRef, hwRef, ...v }: any = useDC(Component);
  return (
    <div
      className="dz dz-ads"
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
            {"SEM & PPC · GOOGLE ADS"}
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
            {"Google Ads that bring "}
            <span style={{ color: "#1F4FE0" }}>{"calls,"}</span>
            {" not just clicks."}
          </h1>{" "}
          <p className="up d2" style={{ margin: "0", maxWidth: "520px", fontSize: "19px", lineHeight: "1.6", color: "#5A6178" }}>
            {
              "Search, Maps, Shopping, YouTube and Microsoft ads, aimed at people already searching for what you sell, with every call and form tracked back to the rupee."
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
                  src="/design/dd5042457f3e.svg"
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
                  src="/design/f7debd0f93e5.svg"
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
                  src="/design/230b3c102cae.svg"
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
                  src="/design/5f210bb127e3.svg"
                  alt=""
                  width="18"
                  height="18"
                  style={{ width: "18px", height: "18px", display: "block", flex: "none" }}
                />
              </span>
            </span>
            <span style={{ fontSize: "14px", color: "#5A6178" }}>{"Pay only when someone clicks"}</span>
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
                  src="/design/c55a5b0ee47a.svg"
                  alt=""
                  width="18"
                  height="18"
                  style={{ width: "18px", height: "18px", display: "block", flex: "none" }}
                />
                <span style={{ fontSize: "13px", fontWeight: "600" }}>{"Your Business · Overview"}</span>
              </span>
              <span style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                <span style={{ fontSize: "11px", color: "#5A6178" }}>{"Last 30 days"}</span>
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
              </span>
            </div>{" "}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "8px", padding: "14px 16px 0" }}>
              <span
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "2px",
                  padding: "9px 11px",
                  borderRadius: "12px",
                  background: "#F8F9FC",
                  border: "1px solid #E4E8F1",
                }}
              >
                <span style={{ fontSize: "10px", color: "#5A6178" }}>{"Clicks"}</span>
                <strong
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {"[X,XXX]"}
                </strong>
                <span style={{ fontSize: "9px", color: "#0F7A63" }}>{"↑ [XX]%"}</span>
              </span>
              <span
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "2px",
                  padding: "9px 11px",
                  borderRadius: "12px",
                  background: "#F8F9FC",
                  border: "1px solid #E4E8F1",
                }}
              >
                <span style={{ fontSize: "10px", color: "#5A6178" }}>{"Calls"}</span>
                <strong
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {"[XXX]"}
                </strong>
                <span style={{ fontSize: "9px", color: "#0F7A63" }}>{"Tracked"}</span>
              </span>
              <span
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "2px",
                  padding: "9px 11px",
                  borderRadius: "12px",
                  background: "#F8F9FC",
                  border: "1px solid #E4E8F1",
                }}
              >
                <span style={{ fontSize: "10px", color: "#5A6178" }}>{"Forms"}</span>
                <strong
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {"[XX]"}
                </strong>
                <span style={{ fontSize: "9px", color: "#0F7A63" }}>{"Tracked"}</span>
              </span>
              <span
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "2px",
                  padding: "9px 11px",
                  borderRadius: "12px",
                  background: "#F8F9FC",
                  border: "1px solid #E4E8F1",
                }}
              >
                <span style={{ fontSize: "10px", color: "#5A6178" }}>{"Cost / lead"}</span>
                <strong
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {"₹[XXX]"}
                </strong>
                <span style={{ fontSize: "9px", color: "#0F7A63" }}>{"↓ [XX]%"}</span>
              </span>
            </div>{" "}
            <div
              style={{
                margin: "14px 16px 0",
                position: "relative",
                height: "216px",
                borderRadius: "14px",
                border: "1px solid #E4E8F1",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: "0",
                  padding: "16px",
                  opacity: v.eng.o0,
                  transform: `translateY(${v.eng.t0}px)`,
                  transition: "opacity .45s, transform .45s",
                }}
              >
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      border: "1px solid #DFE1E5",
                      borderRadius: "999px",
                      padding: "7px 12px",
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
                  <span style={{ fontSize: "10px", color: "#202124" }}>
                    <strong>{"Sponsored"}</strong>
                  </span>
                  <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <span
                      style={{
                        width: "18px",
                        height: "18px",
                        borderRadius: "9px",
                        background: "#1C1F1B",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flex: "none",
                      }}
                    >
                      <svg viewBox="0 0 100 100" width="10" height="10" aria-hidden="true" style={{ display: "block", flex: "none" }}>
                        <circle cx="50" cy="50" r="44" fill="none" stroke="#F2ECE1" strokeWidth="7" />
                        <path d="M50 6 A44 44 0 0 1 50 94 Z" fill="#F2ECE1" />
                      </svg>
                    </span>
                    <span style={{ display: "flex", flexDirection: "column" }}>
                      <span style={{ fontSize: "10px", color: "#202124" }}>{"Halfmoon Coffee"}</span>
                      <span style={{ fontSize: "9px", color: "#4D5156" }}>{"halfmoon.coffee"}</span>
                    </span>
                  </span>
                  <span style={{ fontSize: "15px", color: "#1A0DAB", lineHeight: "1.25" }}>
                    {"Fresh Coffee Beans in Delhi | Roasted Every Friday"}
                  </span>
                  <span style={{ fontSize: "11px", color: "#4D5156", lineHeight: "1.4" }}>
                    {"Small-batch roasters in Hauz Khas. Free delivery over ₹[XXX]. Order by Thursday."}
                  </span>
                  <span style={{ display: "flex", gap: "14px", fontSize: "11px", color: "#1A0DAB" }}>
                    <span>{"Shop beans"}</span>
                    <span>{"Subscriptions"}</span>
                    <span>{"Wholesale"}</span>
                  </span>
                </div>
              </div>
              <div
                style={{
                  position: "absolute",
                  inset: "0",
                  padding: "16px",
                  opacity: v.eng.o1,
                  transform: `translateY(${v.eng.t1}px)`,
                  transition: "opacity .45s, transform .45s",
                }}
              >
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      border: "1px solid #DFE1E5",
                      borderRadius: "999px",
                      padding: "7px 12px",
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
                    {"cafe near me"}
                  </span>
                  <div style={{ height: "70px", borderRadius: "10px", background: "#E8EEF4", position: "relative", overflow: "hidden" }}>
                    <span
                      style={{
                        position: "absolute",
                        inset: "0",
                        background: "repeating-linear-gradient(35deg, transparent 0 18px, #DCE5EE 18px 20px)",
                      }}
                    />
                    <span style={{ position: "absolute", left: "44%", top: "26%" }}>
                      <img
                        src="/design/f7debd0f93e5.svg"
                        alt=""
                        width="22"
                        height="22"
                        style={{ width: "22px", height: "22px", display: "block", flex: "none" }}
                      />
                    </span>
                  </div>
                  <span style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                      <span style={{ fontSize: "9px" }}>
                        <strong>{"Ad"}</strong>
                        {" · Halfmoon Coffee"}
                      </span>
                      <span style={{ fontSize: "10px", color: "#4D5156" }}>{"★ 4.8 (212) · Open · 600 m"}</span>
                    </span>
                    <span
                      style={{
                        fontSize: "10px",
                        color: "#1A73E8",
                        border: "1px solid #DADCE0",
                        borderRadius: "999px",
                        padding: "5px 10px",
                      }}
                    >
                      {"Directions"}
                    </span>
                  </span>
                </div>
              </div>
              <div
                style={{
                  position: "absolute",
                  inset: "0",
                  padding: "16px",
                  opacity: v.eng.o2,
                  transform: `translateY(${v.eng.t2}px)`,
                  transition: "opacity .45s, transform .45s",
                }}
              >
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      border: "1px solid #DFE1E5",
                      borderRadius: "999px",
                      padding: "7px 12px",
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
                    {"coffee shop for office catering"}
                  </span>
                  <span style={{ fontSize: "10px", color: "#202124" }}>
                    <strong>{"Sponsored"}</strong>
                  </span>
                  <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <span
                      style={{
                        width: "18px",
                        height: "18px",
                        borderRadius: "9px",
                        background: "#1C1F1B",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flex: "none",
                      }}
                    >
                      <svg viewBox="0 0 100 100" width="10" height="10" aria-hidden="true" style={{ display: "block", flex: "none" }}>
                        <circle cx="50" cy="50" r="44" fill="none" stroke="#F2ECE1" strokeWidth="7" />
                        <path d="M50 6 A44 44 0 0 1 50 94 Z" fill="#F2ECE1" />
                      </svg>
                    </span>
                    <span style={{ display: "flex", flexDirection: "column" }}>
                      <span style={{ fontSize: "10px", color: "#202124" }}>{"Halfmoon Coffee"}</span>
                      <span style={{ fontSize: "9px", color: "#4D5156" }}>{"halfmoon.coffee"}</span>
                    </span>
                  </span>
                  <span style={{ fontSize: "15px", color: "#1A0DAB" }}>{"Office Coffee, Delivered Daily"}</span>
                  <span style={{ fontSize: "11px", color: "#4D5156" }}>{"Fresh brew for teams of 10 to 200."}</span>
                  <span
                    style={{
                      alignSelf: "flex-start",
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                      fontSize: "11px",
                      fontWeight: "600",
                      color: "#1A73E8",
                      border: "1px solid #DADCE0",
                      borderRadius: "999px",
                      padding: "6px 12px",
                    }}
                  >
                    {"📞 Call +91 969 631 5698"}
                  </span>
                </div>
              </div>
              <div
                style={{
                  position: "absolute",
                  inset: "0",
                  padding: "16px",
                  opacity: v.eng.o3,
                  transform: `translateY(${v.eng.t3}px)`,
                  transition: "opacity .45s, transform .45s",
                }}
              >
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      border: "1px solid #DFE1E5",
                      borderRadius: "999px",
                      padding: "7px 12px",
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
                    {"coorg coffee beans"}
                  </span>
                  <span style={{ fontSize: "10px" }}>
                    <strong>{"Sponsored"}</strong>
                    {" · Shop"}
                  </span>
                  <span style={{ display: "flex", gap: "10px" }}>
                    <span style={{ display: "flex", flexDirection: "column", gap: "4px", width: "92px" }}>
                      <div style={{ width: "92px", height: "92px", overflow: "hidden", position: "relative", flex: "none" }}>
                        <div
                          style={{
                            position: "absolute",
                            left: "50%",
                            top: "50%",
                            width: "200px",
                            height: "200px",
                            transform: "translate(-50%, -50%) scale(0.460)",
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
                      <span style={{ fontSize: "10px", color: "#202124", lineHeight: "1.3" }}>{"Coorg Washed 250 g"}</span>
                      <strong style={{ fontSize: "11px" }}>{"₹[XXX]"}</strong>
                      <span style={{ fontSize: "9px", color: "#4D5156" }}>{"halfmoon.coffee"}</span>
                    </span>
                    <span style={{ display: "flex", flexDirection: "column", gap: "4px", width: "92px" }}>
                      <div style={{ width: "92px", height: "92px", overflow: "hidden", position: "relative", flex: "none" }}>
                        <div
                          style={{
                            position: "absolute",
                            left: "50%",
                            top: "50%",
                            width: "200px",
                            height: "200px",
                            transform: "translate(-50%, -50%) scale(0.460)",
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
                            <svg viewBox="0 0 100 100" width="70" height="70" aria-hidden="true" style={{ display: "block", flex: "none" }}>
                              <circle cx="50" cy="50" r="44" fill="none" stroke="#F2ECE1" strokeWidth="7" />
                              <path d="M50 6 A44 44 0 0 1 50 94 Z" fill="#F2ECE1" />
                            </svg>
                          </div>
                        </div>
                      </div>
                      <span style={{ fontSize: "10px", color: "#202124", lineHeight: "1.3" }}>{"House Blend 500 g"}</span>
                      <strong style={{ fontSize: "11px" }}>{"₹[XXX]"}</strong>
                      <span style={{ fontSize: "9px", color: "#4D5156" }}>{"halfmoon.coffee"}</span>
                    </span>
                    <span style={{ display: "flex", flexDirection: "column", gap: "4px", width: "92px" }}>
                      <div style={{ width: "92px", height: "92px", overflow: "hidden", position: "relative", flex: "none" }}>
                        <div
                          style={{
                            position: "absolute",
                            left: "50%",
                            top: "50%",
                            width: "200px",
                            height: "200px",
                            transform: "translate(-50%, -50%) scale(0.460)",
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
                      <span style={{ fontSize: "10px", color: "#202124", lineHeight: "1.3" }}>{"Cold Brew Pack"}</span>
                      <strong style={{ fontSize: "11px" }}>{"₹[XXX]"}</strong>
                      <span style={{ fontSize: "9px", color: "#4D5156" }}>{"halfmoon.coffee"}</span>
                    </span>
                  </span>
                </div>
              </div>
              <div
                style={{
                  position: "absolute",
                  inset: "0",
                  padding: "16px",
                  opacity: v.eng.o4,
                  transform: `translateY(${v.eng.t4}px)`,
                  transition: "opacity .45s, transform .45s",
                }}
              >
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "10px", color: "#4D5156" }}>{"On a news site you read"}</span>
                  <div style={{ display: "flex", gap: "10px" }}>
                    <div style={{ flex: "1", display: "flex", flexDirection: "column", gap: "6px" }}>
                      <span style={{ height: "6px", width: "90%", background: "#E4E8F1", borderRadius: "3px" }} />
                      <span style={{ height: "6px", width: "80%", background: "#E4E8F1", borderRadius: "3px" }} />
                      <span style={{ height: "6px", width: "95%", background: "#E4E8F1", borderRadius: "3px" }} />
                      <span style={{ height: "6px", width: "70%", background: "#E4E8F1", borderRadius: "3px" }} />
                      <span style={{ height: "6px", width: "85%", background: "#E4E8F1", borderRadius: "3px" }} />
                      <span style={{ height: "6px", width: "60%", background: "#E4E8F1", borderRadius: "3px" }} />
                      <span style={{ height: "6px", width: "88%", background: "#E4E8F1", borderRadius: "3px" }} />
                    </div>
                    <div style={{ width: "130px", flex: "none" }}>
                      <div style={{ width: "130px", height: "108px", overflow: "hidden", position: "relative", flex: "none" }}>
                        <div
                          style={{
                            position: "absolute",
                            left: "50%",
                            top: "50%",
                            width: "241px",
                            height: "200px",
                            transform: "translate(-50%, -50%) scale(0.540)",
                          }}
                        >
                          <div style={{ width: "100%", height: "100%", background: "#1C1F1B", position: "relative", overflow: "hidden" }}>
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
                      <span
                        style={{ display: "flex", justifyContent: "space-between", fontSize: "9px", color: "#5A6178", paddingTop: "3px" }}
                      >
                        <span>{"Ad · halfmoon.coffee"}</span>
                        <span>{"ⓘ"}</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div
                style={{
                  position: "absolute",
                  inset: "0",
                  padding: "16px",
                  opacity: v.eng.o5,
                  transform: `translateY(${v.eng.t5}px)`,
                  transition: "opacity .45s, transform .45s",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                    background: "#0F0F0F",
                    margin: "-16px",
                    padding: "16px",
                    borderRadius: "14px",
                  }}
                >
                  <div style={{ position: "relative" }}>
                    <div style={{ width: "300px", height: "150px", overflow: "hidden", position: "relative", flex: "none" }}>
                      <div
                        style={{
                          position: "absolute",
                          left: "50%",
                          top: "50%",
                          width: "400px",
                          height: "200px",
                          transform: "translate(-50%, -50%) scale(0.750)",
                        }}
                      >
                        <div style={{ width: "100%", height: "100%", background: "#1C1F1B", position: "relative", overflow: "hidden" }}>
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
                    <span
                      style={{
                        position: "absolute",
                        left: "8px",
                        top: "8px",
                        fontSize: "9px",
                        fontWeight: "700",
                        color: "#0F0F0F",
                        background: "#FACC15",
                        borderRadius: "3px",
                        padding: "2px 5px",
                      }}
                    >
                      {"Ad · 0:05"}
                    </span>
                    <span
                      style={{
                        position: "absolute",
                        right: "8px",
                        bottom: "8px",
                        fontSize: "10px",
                        color: "#FFFFFF",
                        background: "rgba(0,0,0,0.7)",
                        padding: "4px 8px",
                        borderRadius: "3px",
                      }}
                    >
                      {"Skip ad ▸"}
                    </span>
                  </div>
                  <span style={{ display: "flex", gap: "8px", color: "#FFFFFF", alignItems: "center" }}>
                    <span
                      style={{
                        width: "24px",
                        height: "24px",
                        borderRadius: "12px",
                        background: "#F2ECE1",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flex: "none",
                      }}
                    >
                      <svg viewBox="0 0 100 100" width="13" height="13" aria-hidden="true" style={{ display: "block", flex: "none" }}>
                        <circle cx="50" cy="50" r="44" fill="none" stroke="#1C1F1B" strokeWidth="7" />
                        <path d="M50 6 A44 44 0 0 1 50 94 Z" fill="#1C1F1B" />
                      </svg>
                    </span>
                    <span style={{ flex: "1", fontSize: "11px" }}>{"Fresh roast, every Friday"}</span>
                    <span
                      style={{
                        fontSize: "10px",
                        fontWeight: "600",
                        background: "#3EA6FF",
                        color: "#0F0F0F",
                        borderRadius: "999px",
                        padding: "5px 10px",
                      }}
                    >
                      {"Visit site"}
                    </span>
                  </span>
                </div>
              </div>
              <div
                style={{
                  position: "absolute",
                  inset: "0",
                  padding: "16px",
                  opacity: v.eng.o6,
                  transform: `translateY(${v.eng.t6}px)`,
                  transition: "opacity .45s, transform .45s",
                }}
              >
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                  <span
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "4px",
                      padding: "8px",
                      borderRadius: "10px",
                      border: "1px solid #E4E8F1",
                      fontSize: "10px",
                    }}
                  >
                    <img
                      src="/design/dd5042457f3e.svg"
                      alt=""
                      width="14"
                      height="14"
                      style={{ width: "14px", height: "14px", display: "block", flex: "none" }}
                    />
                    <strong>{"Search"}</strong>
                    <span style={{ color: "#5A6178" }}>{"Text ad"}</span>
                  </span>
                  <span
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "4px",
                      padding: "8px",
                      borderRadius: "10px",
                      border: "1px solid #E4E8F1",
                      fontSize: "10px",
                    }}
                  >
                    <img
                      src="/design/af77bffd8273.svg"
                      alt=""
                      width="14"
                      height="14"
                      style={{ width: "14px", height: "14px", display: "block", flex: "none" }}
                    />
                    <strong>{"YouTube"}</strong>
                    <span style={{ color: "#5A6178" }}>{"6s bumper"}</span>
                  </span>
                  <span
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "4px",
                      padding: "8px",
                      borderRadius: "10px",
                      border: "1px solid #E4E8F1",
                      fontSize: "10px",
                    }}
                  >
                    <img
                      src="/design/f7debd0f93e5.svg"
                      alt=""
                      width="14"
                      height="14"
                      style={{ width: "14px", height: "14px", display: "block", flex: "none" }}
                    />
                    <strong>{"Maps"}</strong>
                    <span style={{ color: "#5A6178" }}>{"Local pin"}</span>
                  </span>
                  <span
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "4px",
                      padding: "8px",
                      borderRadius: "10px",
                      border: "1px solid #E4E8F1",
                      fontSize: "10px",
                    }}
                  >
                    <img
                      src="/design/180232cba288.svg"
                      alt=""
                      width="14"
                      height="14"
                      style={{ width: "14px", height: "14px", display: "block", flex: "none" }}
                    />
                    <strong>{"Gmail"}</strong>
                    <span style={{ color: "#5A6178" }}>{"Promo tab"}</span>
                  </span>
                  <span style={{ gridColumn: "span 2", fontSize: "10px", color: "#5A6178" }}>
                    {"One campaign, every Google channel, optimised to your goal."}
                  </span>
                </div>
              </div>
              <div
                style={{
                  position: "absolute",
                  inset: "0",
                  padding: "16px",
                  opacity: v.eng.o7,
                  transform: `translateY(${v.eng.t7}px)`,
                  transition: "opacity .45s, transform .45s",
                }}
              >
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      border: "1px solid #DFE1E5",
                      borderRadius: "4px",
                      padding: "7px 12px",
                      fontSize: "11px",
                    }}
                  >
                    <span style={{ fontWeight: "800", color: "#0078D4" }}>{"b"}</span>
                    {"coffee subscription india"}
                  </span>
                  <span style={{ fontSize: "9px", color: "#4D5156" }}>{"Ad · halfmoon.coffee"}</span>
                  <span style={{ fontSize: "15px", color: "#4007A2" }}>{"Coffee Subscription · Fresh Every Week"}</span>
                  <span style={{ fontSize: "11px", color: "#4D5156", lineHeight: "1.4" }}>
                    {"Roasted to order. Skip or pause any time. Delivered across India."}
                  </span>
                  <span style={{ fontSize: "10px", color: "#5A6178" }}>{"Often cheaper clicks, older and B2B audiences."}</span>
                </div>
              </div>
            </div>{" "}
            <div
              role="group"
              aria-label="Choose an ad type"
              style={{ display: "flex", gap: "6px", flexWrap: "wrap", padding: "14px 16px" }}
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
                {"Search"}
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
                {"Maps"}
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
                {"Call ads"}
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
                {"Shopping"}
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
                {"Display"}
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
                {"YouTube"}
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
                {"Performance Max"}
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
                {"Microsoft Ads"}
              </button>
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <section aria-label="Where your ads run, and how we track them" style={{ paddingTop: "56px" }}>
        {" "}
        <p style={{ margin: "0 0 18px", textAlign: "center", fontSize: "14px", color: "#5A6178" }}>
          {"Where your ads run, and how we track them"}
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
                  src="/design/f7debd0f93e5.svg"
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
                  {"Google Maps"}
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
                  src="/design/180232cba288.svg"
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
                  {"Gmail"}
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
                  {"Microsoft Advertising"}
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
                <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#C9D5FF", flex: "none" }} />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"LinkedIn Ads"}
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
                  src="/design/5f210bb127e3.svg"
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
                  {"Tag Manager"}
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
                  src="/design/f7debd0f93e5.svg"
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
                  {"Google Maps"}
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
                  src="/design/180232cba288.svg"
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
                  {"Gmail"}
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
                  {"Microsoft Advertising"}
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
                <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#C9D5FF", flex: "none" }} />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"LinkedIn Ads"}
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
                  src="/design/5f210bb127e3.svg"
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
                  {"Tag Manager"}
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
                  src="/design/f7debd0f93e5.svg"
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
                  {"Google Maps"}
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
                  src="/design/180232cba288.svg"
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
                  {"Gmail"}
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
                  {"Microsoft Advertising"}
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
                <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#C9D5FF", flex: "none" }} />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"LinkedIn Ads"}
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
                  src="/design/5f210bb127e3.svg"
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
                  {"Tag Manager"}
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
                  src="/design/f7debd0f93e5.svg"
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
                  {"Google Maps"}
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
                  src="/design/180232cba288.svg"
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
                  {"Gmail"}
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
                  {"Microsoft Advertising"}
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
                <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#C9D5FF", flex: "none" }} />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"LinkedIn Ads"}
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
                  src="/design/5f210bb127e3.svg"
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
                  {"Tag Manager"}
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
            {"Every campaign set up to pay off."}
          </h2>
          <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.6", color: "#5A6178" }}>
            {"Keywords, ads, landing pages and tracking, built properly and checked every week."}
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
              <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "0" }}>
                <span
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 60px 50px",
                    gap: "10px",
                    alignItems: "center",
                    padding: "8px 0",
                    borderTop: "none",
                    fontSize: "12.5px",
                  }}
                >
                  <span
                    className=""
                    style={{ "--d": "0.4s", position: "relative", color: "#0A0D1A", justifySelf: "start" } as CSSProperties}
                  >
                    {"coffee beans delivery delhi"}
                  </span>
                  <span
                    style={{
                      fontSize: "11px",
                      color: "#0F7A63",
                      background: "#E8F7F2",
                      borderRadius: "999px",
                      padding: "2px 8px",
                      textAlign: "center",
                    }}
                  >
                    {"Buy"}
                  </span>
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "11px", color: "#5A6178", textAlign: "right" }}>
                    {"[XX]"}
                  </span>
                </span>
                <span
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 60px 50px",
                    gap: "10px",
                    alignItems: "center",
                    padding: "8px 0",
                    borderTop: "1px solid #EEF1F6",
                    fontSize: "12.5px",
                  }}
                >
                  <span
                    className=""
                    style={{ "--d": "0.6s", position: "relative", color: "#0A0D1A", justifySelf: "start" } as CSSProperties}
                  >
                    {"cafe near hauz khas"}
                  </span>
                  <span
                    style={{
                      fontSize: "11px",
                      color: "#0F7A63",
                      background: "#E8F7F2",
                      borderRadius: "999px",
                      padding: "2px 8px",
                      textAlign: "center",
                    }}
                  >
                    {"Visit"}
                  </span>
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "11px", color: "#5A6178", textAlign: "right" }}>
                    {"[XX]"}
                  </span>
                </span>
                <span
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 60px 50px",
                    gap: "10px",
                    alignItems: "center",
                    padding: "8px 0",
                    borderTop: "1px solid #EEF1F6",
                    fontSize: "12.5px",
                  }}
                >
                  <span
                    className="fk"
                    style={{ "--d": "0.8s", position: "relative", color: "#8A90A6", justifySelf: "start" } as CSSProperties}
                  >
                    {"free coffee recipes"}
                  </span>
                  <span
                    style={{
                      fontSize: "11px",
                      color: "#B42318",
                      background: "#FEECEC",
                      borderRadius: "999px",
                      padding: "2px 8px",
                      textAlign: "center",
                    }}
                  >
                    {"Blocked"}
                  </span>
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "11px", color: "#5A6178", textAlign: "right" }}>
                    {"—"}
                  </span>
                </span>
                <span
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 60px 50px",
                    gap: "10px",
                    alignItems: "center",
                    padding: "8px 0",
                    borderTop: "1px solid #EEF1F6",
                    fontSize: "12.5px",
                  }}
                >
                  <span
                    className="fk"
                    style={{ "--d": "1.0s", position: "relative", color: "#8A90A6", justifySelf: "start" } as CSSProperties}
                  >
                    {"coffee jobs delhi"}
                  </span>
                  <span
                    style={{
                      fontSize: "11px",
                      color: "#B42318",
                      background: "#FEECEC",
                      borderRadius: "999px",
                      padding: "2px 8px",
                      textAlign: "center",
                    }}
                  >
                    {"Blocked"}
                  </span>
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "11px", color: "#5A6178", textAlign: "right" }}>
                    {"—"}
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
                {"Keyword research"}
              </h3>
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A6178" }}>
                {"The searches that buy, and the ones we block so you don’t pay for them."}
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
                  gap: "4px",
                  border: "1px solid #E4E8F1",
                  borderRadius: "14px",
                  padding: "12px",
                  background: "#FBFCFE",
                }}
              >
                <span style={{ fontSize: "10px" }}>
                  <strong>{"Sponsored"}</strong>
                </span>
                <span style={{ fontSize: "14px", color: "#1A0DAB", lineHeight: "1.25" }}>
                  {"Fresh Coffee Beans in Delhi | Roasted Every Friday"}
                </span>
                <span style={{ fontSize: "11px", color: "#4D5156" }}>{"Free delivery over ₹[XXX]. Order by Thursday."}</span>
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
                {"Ad copy"}
              </h3>
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A6178" }}>
                {"Clear ads with your offer, area and a reason to click."}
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
              <div style={{ width: "100%", border: "1px solid #E4E8F1", borderRadius: "12px", overflow: "hidden" }}>
                <div
                  style={{
                    height: "44px",
                    background: "#1C1F1B",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "0 12px",
                  }}
                >
                  <span
                    style={{ fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "700", fontSize: "13px", color: "#F2ECE1" }}
                  >
                    {"Roasted Friday."}
                  </span>
                  <svg viewBox="0 0 100 100" width="20" height="20" aria-hidden="true" style={{ display: "block", flex: "none" }}>
                    <circle cx="50" cy="50" r="44" fill="none" stroke="#B5502B" strokeWidth="7" />
                    <path d="M50 6 A44 44 0 0 1 50 94 Z" fill="#B5502B" />
                  </svg>
                </div>
                <div style={{ padding: "10px 12px", display: "flex", flexDirection: "column", gap: "6px" }}>
                  <span style={{ height: "5px", width: "80%", background: "#EEF1F6" }} />
                  <span
                    style={{
                      alignSelf: "flex-start",
                      fontSize: "10px",
                      fontWeight: "700",
                      color: "#F2ECE1",
                      background: "#B5502B",
                      padding: "6px 10px",
                    }}
                  >
                    {"Order beans"}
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
                {"Landing pages"}
              </h3>
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A6178" }}>
                {"Fast pages built for the ad, with one clear action."}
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
                <span style={{ display: "flex", gap: "2px" }}>
                  <span style={{ flex: "1", height: "26px", borderRadius: "3px", background: "#EEF1F6" }} />
                  <span style={{ flex: "1", height: "26px", borderRadius: "3px", background: "#EEF1F6" }} />
                  <span style={{ flex: "1", height: "26px", borderRadius: "3px", background: "#EEF1F6" }} />
                  <span style={{ flex: "1", height: "26px", borderRadius: "3px", background: "#EEF1F6" }} />
                  <span style={{ flex: "1", height: "26px", borderRadius: "3px", background: "#EEF1F6" }} />
                  <span style={{ flex: "1", height: "26px", borderRadius: "3px", background: "#EEF1F6" }} />
                  <span style={{ flex: "1", height: "26px", borderRadius: "3px", background: "#EEF1F6" }} />
                  <span style={{ flex: "1", height: "26px", borderRadius: "3px", background: "#C9D5FF" }} />
                  <span style={{ flex: "1", height: "26px", borderRadius: "3px", background: "#C9D5FF" }} />
                  <span style={{ flex: "1", height: "26px", borderRadius: "3px", background: "#1F4FE0" }} />
                  <span style={{ flex: "1", height: "26px", borderRadius: "3px", background: "#1F4FE0" }} />
                  <span style={{ flex: "1", height: "26px", borderRadius: "3px", background: "#1F4FE0" }} />
                  <span style={{ flex: "1", height: "26px", borderRadius: "3px", background: "#1F4FE0" }} />
                  <span style={{ flex: "1", height: "26px", borderRadius: "3px", background: "#1F4FE0" }} />
                  <span style={{ flex: "1", height: "26px", borderRadius: "3px", background: "#1F4FE0" }} />
                  <span style={{ flex: "1", height: "26px", borderRadius: "3px", background: "#1F4FE0" }} />
                  <span style={{ flex: "1", height: "26px", borderRadius: "3px", background: "#1F4FE0" }} />
                  <span style={{ flex: "1", height: "26px", borderRadius: "3px", background: "#1F4FE0" }} />
                  <span style={{ flex: "1", height: "26px", borderRadius: "3px", background: "#1F4FE0" }} />
                  <span style={{ flex: "1", height: "26px", borderRadius: "3px", background: "#C9D5FF" }} />
                  <span style={{ flex: "1", height: "26px", borderRadius: "3px", background: "#C9D5FF" }} />
                  <span style={{ flex: "1", height: "26px", borderRadius: "3px", background: "#EEF1F6" }} />
                  <span style={{ flex: "1", height: "26px", borderRadius: "3px", background: "#EEF1F6" }} />
                  <span style={{ flex: "1", height: "26px", borderRadius: "3px", background: "#EEF1F6" }} />
                </span>
                <span
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontFamily: "var(--font-jetbrains), monospace",
                    fontSize: "10px",
                    color: "#8A90A6",
                  }}
                >
                  <span>{"12 AM"}</span>
                  <span>{"9 AM"}</span>
                  <span>{"7 PM"}</span>
                  <span>{"12 AM"}</span>
                </span>
                <span style={{ display: "flex", gap: "12px", fontSize: "11px", color: "#5A6178" }}>
                  <span style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                    <span style={{ width: "8px", height: "8px", background: "#1F4FE0", borderRadius: "2px" }} />
                    {"Full bids"}
                  </span>
                  <span style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                    <span style={{ width: "8px", height: "8px", background: "#C9D5FF", borderRadius: "2px" }} />
                    {"Lower bids"}
                  </span>
                  <span style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                    <span style={{ width: "8px", height: "8px", background: "#EEF1F6", borderRadius: "2px" }} />
                    {"Off"}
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
                {"Ad schedule"}
              </h3>
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A6178" }}>{"Full bids when you can answer the phone."}</span>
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
              <div style={{ width: "100%", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                <span
                  className="fx-m"
                  style={
                    {
                      "--i": "0",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "8px",
                      padding: "10px 12px",
                      borderRadius: "10px",
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid #26305A",
                      fontSize: "13px",
                    } as CSSProperties
                  }
                >
                  <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                    <span style={{ color: "#EEF1FF" }}>{"Calls from ads"}</span>
                    <span style={{ fontSize: "11px", color: "#8F98C2" }}>{"Call tracking"}</span>
                  </span>
                  <span style={{ color: "#22D3EE" }}>{"✓"}</span>
                </span>
                <span
                  className="fx-m"
                  style={
                    {
                      "--i": "1",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "8px",
                      padding: "10px 12px",
                      borderRadius: "10px",
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid #26305A",
                      fontSize: "13px",
                    } as CSSProperties
                  }
                >
                  <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                    <span style={{ color: "#EEF1FF" }}>{"Form leads"}</span>
                    <span style={{ fontSize: "11px", color: "#8F98C2" }}>{"Google tag"}</span>
                  </span>
                  <span style={{ color: "#22D3EE" }}>{"✓"}</span>
                </span>
                <span
                  className="fx-m"
                  style={
                    {
                      "--i": "2",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "8px",
                      padding: "10px 12px",
                      borderRadius: "10px",
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid #26305A",
                      fontSize: "13px",
                    } as CSSProperties
                  }
                >
                  <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                    <span style={{ color: "#EEF1FF" }}>{"WhatsApp clicks"}</span>
                    <span style={{ fontSize: "11px", color: "#8F98C2" }}>{"Tag Manager"}</span>
                  </span>
                  <span style={{ color: "#22D3EE" }}>{"✓"}</span>
                </span>
                <span
                  className="fx-m"
                  style={
                    {
                      "--i": "3",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "8px",
                      padding: "10px 12px",
                      borderRadius: "10px",
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid #26305A",
                      fontSize: "13px",
                    } as CSSProperties
                  }
                >
                  <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                    <span style={{ color: "#EEF1FF" }}>{"Sales"}</span>
                    <span style={{ fontSize: "11px", color: "#8F98C2" }}>{"Analytics"}</span>
                  </span>
                  <span style={{ color: "#22D3EE" }}>{"✓"}</span>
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
                {"Every lead tracked"}
              </h3>
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#A3ABCF" }}>
                {"Calls, forms, WhatsApp clicks and sales, counted before we spend a rupee."}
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
              <div style={{ width: "100%", display: "flex", gap: "8px", justifyContent: "center" }}>
                <span style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                  <div style={{ width: "62px", height: "62px", overflow: "hidden", position: "relative", flex: "none" }}>
                    <div
                      style={{
                        position: "absolute",
                        left: "50%",
                        top: "50%",
                        width: "200px",
                        height: "200px",
                        transform: "translate(-50%, -50%) scale(0.310)",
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
                  <span style={{ fontSize: "9px" }}>{"₹[XXX]"}</span>
                </span>
                <span style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                  <div style={{ width: "62px", height: "62px", overflow: "hidden", position: "relative", flex: "none" }}>
                    <div
                      style={{
                        position: "absolute",
                        left: "50%",
                        top: "50%",
                        width: "200px",
                        height: "200px",
                        transform: "translate(-50%, -50%) scale(0.310)",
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
                        <svg viewBox="0 0 100 100" width="70" height="70" aria-hidden="true" style={{ display: "block", flex: "none" }}>
                          <circle cx="50" cy="50" r="44" fill="none" stroke="#F2ECE1" strokeWidth="7" />
                          <path d="M50 6 A44 44 0 0 1 50 94 Z" fill="#F2ECE1" />
                        </svg>
                      </div>
                    </div>
                  </div>
                  <span style={{ fontSize: "9px" }}>{"₹[XXX]"}</span>
                </span>
                <span style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                  <div style={{ width: "62px", height: "62px", overflow: "hidden", position: "relative", flex: "none" }}>
                    <div
                      style={{
                        position: "absolute",
                        left: "50%",
                        top: "50%",
                        width: "200px",
                        height: "200px",
                        transform: "translate(-50%, -50%) scale(0.310)",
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
                  <span style={{ fontSize: "9px" }}>{"₹[XXX]"}</span>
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
                {"Shopping and video"}
              </h3>
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A6178" }}>
                {"Product ads and YouTube spots for online stores."}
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
                {"ADS AND SEO"}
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
                  <span className="strike pr-s">{"either/or"}</span>
                </span>
                {"."}
                <br />
                {"Ads now. SEO for later."}
              </h2>{" "}
            </div>{" "}
            <p className="pr-d" style={{ margin: "0", maxWidth: "360px", fontSize: "17px", lineHeight: "1.6" }}>
              {
                "Ads bring calls this week but stop when the budget stops. SEO takes months but keeps working. Most businesses need a bit of both."
              }
            </p>{" "}
          </div>{" "}
          <div
            style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1.3fr)", gap: "24px", alignItems: "stretch" }}
            className="dk-grid"
          >
            {" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                  padding: "18px",
                  borderRadius: "18px",
                  background: "#111A3D",
                  border: "1px solid #222B52",
                }}
              >
                <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#8FA9FF" }} />
                  <strong
                    style={{ fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "600", fontSize: "20px", color: "#FFFFFF" }}
                  >
                    {"Google Ads"}
                  </strong>
                </span>
                <span style={{ fontSize: "13px", color: "#A3ABCF" }}>{"Fast"}</span>
                <span style={{ display: "flex", gap: "8px", fontSize: "14px", color: "#EEF1FF" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#8FA9FF"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  {"Calls within days"}
                </span>
                <span style={{ display: "flex", gap: "8px", fontSize: "14px", color: "#EEF1FF" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#8FA9FF"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  {"You control the spend"}
                </span>
                <span style={{ display: "flex", gap: "8px", fontSize: "14px", color: "#EEF1FF" }}>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="#8FA9FF"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ flex: "none", marginTop: "3px" }}
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  {"Stops when the budget stops"}
                </span>
              </div>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                  padding: "18px",
                  borderRadius: "18px",
                  background: "#111A3D",
                  border: "1px solid #222B52",
                }}
              >
                <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#22D3EE" }} />
                  <strong
                    style={{ fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "600", fontSize: "20px", color: "#FFFFFF" }}
                  >
                    {"SEO"}
                  </strong>
                </span>
                <span style={{ fontSize: "13px", color: "#A3ABCF" }}>{"Lasting"}</span>
                <span style={{ display: "flex", gap: "8px", fontSize: "14px", color: "#EEF1FF" }}>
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
                  {"Builds over months"}
                </span>
                <span style={{ display: "flex", gap: "8px", fontSize: "14px", color: "#EEF1FF" }}>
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
                  {"No cost per click"}
                </span>
                <span style={{ display: "flex", gap: "8px", fontSize: "14px", color: "#EEF1FF" }}>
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
                  {"Keeps working"}
                </span>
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
                gap: "14px",
              }}
            >
              <span style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span
                  style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.12em", color: "#8FA9FF" }}
                >
                  {"LEADS OVER 12 MONTHS"}
                </span>
                <span
                  style={{
                    fontSize: "11px",
                    color: "#0A0F24",
                    background: "#8FA9FF",
                    borderRadius: "999px",
                    padding: "4px 9px",
                    fontWeight: "600",
                  }}
                >
                  {"Illustration, not a forecast"}
                </span>
              </span>
              <div style={{ flex: "1", display: "flex", alignItems: "center" }}>
                <svg
                  viewBox="0 0 400 180"
                  width="100%"
                  height="180"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  style={{ display: "block", overflow: "visible" }}
                >
                  <path d="M0 170 H400" stroke="#26305A" />
                  <path
                    className="spk"
                    d="M0 160 L40 70 L80 64 L120 66 L160 62 L200 64 L240 60 L280 62 L320 60 L360 62 L400 60"
                    fill="none"
                    stroke="#8FA9FF"
                    strokeWidth="2.5"
                    pathLength="1"
                  />
                  <path
                    className="spk"
                    d="M0 168 L40 164 L80 156 L120 144 L160 128 L200 110 L240 92 L280 74 L320 58 L360 44 L400 32"
                    fill="none"
                    stroke="#22D3EE"
                    strokeWidth="2.5"
                    pathLength="1"
                  />
                </svg>
              </div>
              <span
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontFamily: "var(--font-jetbrains), monospace",
                  fontSize: "10px",
                  color: "#6E79AA",
                }}
              >
                <span>{"Month 1"}</span>
                <span>{"Month 6"}</span>
                <span>{"Month 12"}</span>
              </span>
              <span style={{ display: "flex", gap: "16px", fontSize: "12px", color: "#A3ABCF" }}>
                <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <span style={{ width: "14px", height: "3px", background: "#8FA9FF" }} />
                  {"Google Ads"}
                </span>
                <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <span style={{ width: "14px", height: "3px", background: "#22D3EE" }} />
                  {"SEO"}
                </span>
              </span>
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
              {"Eight steps, then every week after."}
            </h2>
          </div>{" "}
          <p style={{ margin: "0", maxWidth: "360px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
            {"Tracking goes in before we launch. Most accounts go live in one to two weeks."}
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
              d="M 73.8 110 C 121.0 38, 174.1 38, 221.2 110 C 268.4 182, 321.6 182, 368.8 110 C 415.9 38, 469.1 38, 516.2 110 C 563.5 182, 616.5 182, 663.8 110 C 711.0 38, 764.0 38, 811.2 110 C 858.5 182, 911.5 182, 958.8 110 C 1006.0 38, 1059.0 38, 1106.2 110"
              fill="none"
              stroke="#C9D5FF"
              strokeWidth="3"
              strokeDasharray="2 10"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />{" "}
            <path
              className="hw-fill"
              d="M 73.8 110 C 121.0 38, 174.1 38, 221.2 110 C 268.4 182, 321.6 182, 368.8 110 C 415.9 38, 469.1 38, 516.2 110 C 563.5 182, 616.5 182, 663.8 110 C 711.0 38, 764.0 38, 811.2 110 C 858.5 182, 911.5 182, 958.8 110 C 1006.0 38, 1059.0 38, 1106.2 110"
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
          <span className="hw-node on done" style={{ left: "6.250%" }}>
            <b>{"01"}</b>
          </span>
          <span className="hw-node" style={{ left: "18.750%" }}>
            <b>{"02"}</b>
          </span>
          <span className="hw-node" style={{ left: "31.250%" }}>
            <b>{"03"}</b>
          </span>
          <span className="hw-node" style={{ left: "43.750%" }}>
            <b>{"04"}</b>
          </span>
          <span className="hw-node" style={{ left: "56.250%" }}>
            <b>{"05"}</b>
          </span>
          <span className="hw-node" style={{ left: "68.750%" }}>
            <b>{"06"}</b>
          </span>
          <span className="hw-node" style={{ left: "81.250%" }}>
            <b>{"07"}</b>
          </span>
          <span className="hw-node" style={{ left: "93.750%" }}>
            <b>{"08"}</b>
          </span>{" "}
        </div>{" "}
        <div className="hw-grid" style={{ display: "grid", gridTemplateColumns: "repeat(8, minmax(0, 1fr))", gap: "12px" }}>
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
              {"Goals"}
            </span>{" "}
            <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>{"What a lead is worth to you."}</span>{" "}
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
              {"Keywords"}
            </span>{" "}
            <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>{"Searches that buy, and ones to block."}</span>{" "}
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
              {"Ads"}
            </span>{" "}
            <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>{"Copy and images for each group."}</span>{" "}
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
              {"Landing page"}
            </span>{" "}
            <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>{"A fast page with one action."}</span>{" "}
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
              {"Set-up"}
            </span>{" "}
            <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>{"Tracking, budgets and schedule."}</span>{" "}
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
              {"Watch"}
            </span>{" "}
            <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>{"Weekly bids and search terms."}</span>{" "}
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
              {"Report"}
            </span>{" "}
            <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>{"Plain numbers, every month."}</span>{" "}
          </div>
          <div className="hw-card" role="button" tabIndex={0} aria-current="false">
            {" "}
            <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "11px", letterSpacing: "0.12em", color: "#1F4FE0" }}>
              {"STEP 08"}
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
              {"Improve"}
            </span>{" "}
            <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>{"Test, keep winners, repeat."}</span>{" "}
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
              {"A management fee. Ad spend goes to Google."}
            </h2>
          </div>{" "}
          <p style={{ margin: "0", maxWidth: "360px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
            {"You pay Google directly for clicks. Our fee is fixed and quoted upfront, with a one-time set-up."}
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
                  src="/design/f7debd0f93e5.svg"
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
                {"Search and Maps campaigns"}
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
                {"Call and form tracking"}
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
                {"Weekly search term checks"}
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
                  src="/design/230b3c102cae.svg"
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
                {"Search, Shopping, YouTube and PMax"}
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
                {"Landing page included"}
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
                {"Microsoft Ads on request"}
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
              {"WANT LASTING TRAFFIC?"}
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
              {"Pair ads with SEO."}
            </span>{" "}
            <span style={{ fontSize: "15px", lineHeight: "1.6", color: "#5A6178" }}>
              {"Ads bring calls now. SEO keeps them coming when you pause the budget."}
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
                    {"Can you guarantee leads?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"Nobody honest can. We guarantee the set-up, the tracking, weekly checks and a clear report."}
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
                    {"You do."}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "24px",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {"Who pays Google?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"You pay Google directly for clicks, on your own card. Our fee is separate."}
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
                    {"Is the ad account mine?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"Yes. The account and all its data stay in your name."}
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
                    {"How much should I spend?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"It depends on your city, competition and the value of a lead. We suggest a starting budget on the first call."}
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
                    {"Quality."}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "24px",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {"What affects my cost per click?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"Keyword competition, ad quality, your bid and how relevant your landing page is."}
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
                    {"Leads."}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "24px",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {"How do you measure success?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"Calls, forms and sales, and what each one cost. Clicks alone don’t count."}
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
              {"Tell us what you sell and where. We’ll check your market and suggest a starting budget."}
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
              <select name="service" defaultValue={"Google Ads (SEM & PPC)"}>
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
