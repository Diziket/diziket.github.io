"use client";
// Generated from the design export (Email). Edit the copy here; layout and styles come from the design.
/* eslint-disable @typescript-eslint/no-explicit-any, @next/next/no-img-element */
import { type CSSProperties } from "react";
import Link from "next/link";
import { useDC } from "./dc";
import { Component } from "./Email.logic";
import "./Email.css";

export function EmailPage() {
  const { prRef, hwRef, ...v }: any = useDC(Component);
  return (
    <div
      className="dz dz-email"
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
            {"EMAIL MARKETING · NEW DELHI"}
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
            {"Emails people "}
            <span style={{ color: "#1F4FE0" }}>{"open."}</span>
            {" Flows that sell while you sleep."}
          </h1>{" "}
          <p className="up d2" style={{ margin: "0", maxWidth: "520px", fontSize: "19px", lineHeight: "1.6", color: "#5A6178" }}>
            {
              "Newsletters, offers and automatic emails for welcomes, abandoned carts and win-backs, written, designed and sent from your own list."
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
                  src="/design/d07f916ce8db.svg"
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
                  src="/design/a8cf3dc2dd81.svg"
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
                  src="/design/cab61fe0d02a.svg"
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
                  src="/design/180232cba288.svg"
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
                  src="/design/04a52067f4a9.svg"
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
            </span>
            <span style={{ fontSize: "14px", color: "#5A6178" }}>{"Built on the platform that suits you"}</span>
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
                  src="/design/d07f916ce8db.svg"
                  alt=""
                  width="18"
                  height="18"
                  style={{ width: "18px", height: "18px", display: "block", flex: "none" }}
                />
                <span style={{ fontSize: "13px", fontWeight: "600" }}>{"Halfmoon · Campaigns"}</span>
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
            <div
              style={{ padding: "14px 18px 12px", display: "flex", gap: "12px", alignItems: "center", borderBottom: "1px solid #E4E8F1" }}
            >
              <span
                style={{
                  width: "34px",
                  height: "34px",
                  borderRadius: "17px",
                  background: "#1C1F1B",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flex: "none",
                }}
              >
                <svg viewBox="0 0 100 100" width="19" height="19" aria-hidden="true" style={{ display: "block", flex: "none" }}>
                  <circle cx="50" cy="50" r="44" fill="none" stroke="#F2ECE1" strokeWidth="7" />
                  <path d="M50 6 A44 44 0 0 1 50 94 Z" fill="#F2ECE1" />
                </svg>
              </span>
              <span style={{ position: "relative", flex: "1", height: "40px" }}>
                <span
                  style={{
                    position: "absolute",
                    inset: "0",
                    display: "flex",
                    flexDirection: "column",
                    gap: "3px",
                    opacity: v.eng.o0,
                    transform: `translateY(${v.eng.t0}px)`,
                    transition: "opacity .45s, transform .45s",
                  }}
                >
                  <strong style={{ fontSize: "15px", letterSpacing: "-0.01em" }}>{"Welcome to Halfmoon ☕"}</strong>
                  <span style={{ fontSize: "12px", color: "#5A6178" }}>{"Here’s ₹[XXX] off your first bag."}</span>
                </span>
                <span
                  style={{
                    position: "absolute",
                    inset: "0",
                    display: "flex",
                    flexDirection: "column",
                    gap: "3px",
                    opacity: v.eng.o1,
                    transform: `translateY(${v.eng.t1}px)`,
                    transition: "opacity .45s, transform .45s",
                  }}
                >
                  <strong style={{ fontSize: "15px", letterSpacing: "-0.01em" }}>{"The Friday roast: Coorg, washed"}</strong>
                  <span style={{ fontSize: "12px", color: "#5A6178" }}>{"This week’s beans, and how to brew them."}</span>
                </span>
                <span
                  style={{
                    position: "absolute",
                    inset: "0",
                    display: "flex",
                    flexDirection: "column",
                    gap: "3px",
                    opacity: v.eng.o2,
                    transform: `translateY(${v.eng.t2}px)`,
                    transition: "opacity .45s, transform .45s",
                  }}
                >
                  <strong style={{ fontSize: "15px", letterSpacing: "-0.01em" }}>{"48 hours: 15% off every bag"}</strong>
                  <span style={{ fontSize: "12px", color: "#5A6178" }}>{"Ends Sunday midnight."}</span>
                </span>
                <span
                  style={{
                    position: "absolute",
                    inset: "0",
                    display: "flex",
                    flexDirection: "column",
                    gap: "3px",
                    opacity: v.eng.o3,
                    transform: `translateY(${v.eng.t3}px)`,
                    transition: "opacity .45s, transform .45s",
                  }}
                >
                  <strong style={{ fontSize: "15px", letterSpacing: "-0.01em" }}>{"You left something behind"}</strong>
                  <span style={{ fontSize: "12px", color: "#5A6178" }}>{"Your Coorg Washed is still in the cart."}</span>
                </span>
                <span
                  style={{
                    position: "absolute",
                    inset: "0",
                    display: "flex",
                    flexDirection: "column",
                    gap: "3px",
                    opacity: v.eng.o4,
                    transform: `translateY(${v.eng.t4}px)`,
                    transition: "opacity .45s, transform .45s",
                  }}
                >
                  <strong style={{ fontSize: "15px", letterSpacing: "-0.01em" }}>{"We miss you, Aman"}</strong>
                  <span style={{ fontSize: "12px", color: "#5A6178" }}>{"A fresh roast is waiting."}</span>
                </span>
                <span
                  style={{
                    position: "absolute",
                    inset: "0",
                    display: "flex",
                    flexDirection: "column",
                    gap: "3px",
                    opacity: v.eng.o5,
                    transform: `translateY(${v.eng.t5}px)`,
                    transition: "opacity .45s, transform .45s",
                  }}
                >
                  <strong style={{ fontSize: "15px", letterSpacing: "-0.01em" }}>{"Cupping session · Sat 4 PM"}</strong>
                  <span style={{ fontSize: "12px", color: "#5A6178" }}>{"Taste five coffees with our roaster."}</span>
                </span>
                <span
                  style={{
                    position: "absolute",
                    inset: "0",
                    display: "flex",
                    flexDirection: "column",
                    gap: "3px",
                    opacity: v.eng.o6,
                    transform: `translateY(${v.eng.t6}px)`,
                    transition: "opacity .45s, transform .45s",
                  }}
                >
                  <strong style={{ fontSize: "15px", letterSpacing: "-0.01em" }}>{"How was your last bag?"}</strong>
                  <span style={{ fontSize: "12px", color: "#5A6178" }}>{"One tap, that’s all."}</span>
                </span>
                <span
                  style={{
                    position: "absolute",
                    inset: "0",
                    display: "flex",
                    flexDirection: "column",
                    gap: "3px",
                    opacity: v.eng.o7,
                    transform: `translateY(${v.eng.t7}px)`,
                    transition: "opacity .45s, transform .45s",
                  }}
                >
                  <strong style={{ fontSize: "15px", letterSpacing: "-0.01em" }}>{"Your beans ship today"}</strong>
                  <span style={{ fontSize: "12px", color: "#5A6178" }}>{"Roasted Friday, at your door Monday."}</span>
                </span>
              </span>
            </div>{" "}
            <div style={{ position: "relative", height: "270px", background: "#F4F2EE" }}>
              <div
                style={{
                  position: "absolute",
                  inset: "0",
                  display: "flex",
                  flexDirection: "column",
                  opacity: v.eng.o0,
                  transition: "opacity .5s",
                }}
              >
                {" "}
                <div
                  style={{
                    height: "130px",
                    background: "#1C1F1B",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "0 22px",
                    overflow: "hidden",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "700",
                      fontSize: "26px",
                      lineHeight: "0.95",
                      letterSpacing: "-0.04em",
                      color: "#F2ECE1",
                      maxWidth: "70%",
                    }}
                  >
                    {"Welcome to Halfmoon ☕"}
                  </span>
                  <span style={{ marginRight: "-50px", flex: "none" }}>
                    <svg viewBox="0 0 100 100" width="140" height="140" aria-hidden="true" style={{ display: "block", flex: "none" }}>
                      <circle cx="50" cy="50" r="44" fill="none" stroke="#B5502B" strokeWidth="7" />
                      <path d="M50 6 A44 44 0 0 1 50 94 Z" fill="#B5502B" />
                    </svg>
                  </span>
                </div>{" "}
                <div style={{ padding: "16px 22px", display: "flex", flexDirection: "column", gap: "9px" }}>
                  <span style={{ fontSize: "13px", color: "#0A0D1A" }}>{"Here’s ₹[XXX] off your first bag."}</span>
                  <span style={{ height: "5px", width: "92%", background: "#EEF1F6", borderRadius: "3px" }} />
                  <span style={{ height: "5px", width: "70%", background: "#EEF1F6", borderRadius: "3px" }} />
                  <span
                    style={{
                      alignSelf: "flex-start",
                      marginTop: "6px",
                      fontSize: "12px",
                      fontWeight: "600",
                      color: "#F2ECE1",
                      background: "#B5502B",
                      padding: "9px 16px",
                    }}
                  >
                    {"Claim offer"}
                  </span>
                </div>{" "}
              </div>
              <div
                style={{
                  position: "absolute",
                  inset: "0",
                  display: "flex",
                  flexDirection: "column",
                  opacity: v.eng.o1,
                  transition: "opacity .5s",
                }}
              >
                {" "}
                <div
                  style={{
                    height: "130px",
                    background: "#1C1F1B",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "0 22px",
                    overflow: "hidden",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "700",
                      fontSize: "26px",
                      lineHeight: "0.95",
                      letterSpacing: "-0.04em",
                      color: "#F2ECE1",
                      maxWidth: "70%",
                    }}
                  >
                    {"The Friday roast: Coorg, washed"}
                  </span>
                  <span style={{ marginRight: "-50px", flex: "none" }}>
                    <svg viewBox="0 0 100 100" width="140" height="140" aria-hidden="true" style={{ display: "block", flex: "none" }}>
                      <circle cx="50" cy="50" r="44" fill="none" stroke="#B5502B" strokeWidth="7" />
                      <path d="M50 6 A44 44 0 0 1 50 94 Z" fill="#B5502B" />
                    </svg>
                  </span>
                </div>{" "}
                <div style={{ padding: "16px 22px", display: "flex", flexDirection: "column", gap: "9px" }}>
                  <span style={{ fontSize: "13px", color: "#0A0D1A" }}>{"This week’s beans, and how to brew them."}</span>
                  <span style={{ height: "5px", width: "92%", background: "#EEF1F6", borderRadius: "3px" }} />
                  <span style={{ height: "5px", width: "70%", background: "#EEF1F6", borderRadius: "3px" }} />
                  <span
                    style={{
                      alignSelf: "flex-start",
                      marginTop: "6px",
                      fontSize: "12px",
                      fontWeight: "600",
                      color: "#F2ECE1",
                      background: "#B5502B",
                      padding: "9px 16px",
                    }}
                  >
                    {"Read more"}
                  </span>
                </div>{" "}
              </div>
              <div
                style={{
                  position: "absolute",
                  inset: "0",
                  display: "flex",
                  flexDirection: "column",
                  opacity: v.eng.o2,
                  transition: "opacity .5s",
                }}
              >
                {" "}
                <div
                  style={{
                    height: "130px",
                    background: "#B5502B",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "0 22px",
                    overflow: "hidden",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "700",
                      fontSize: "26px",
                      lineHeight: "0.95",
                      letterSpacing: "-0.04em",
                      color: "#F2ECE1",
                      maxWidth: "70%",
                    }}
                  >
                    {"48 hours: 15% off every bag"}
                  </span>
                  <span style={{ marginRight: "-50px", flex: "none" }}>
                    <svg viewBox="0 0 100 100" width="140" height="140" aria-hidden="true" style={{ display: "block", flex: "none" }}>
                      <circle cx="50" cy="50" r="44" fill="none" stroke="#F2ECE1" strokeWidth="7" />
                      <path d="M50 6 A44 44 0 0 1 50 94 Z" fill="#F2ECE1" />
                    </svg>
                  </span>
                </div>{" "}
                <div style={{ padding: "16px 22px", display: "flex", flexDirection: "column", gap: "9px" }}>
                  <span style={{ fontSize: "13px", color: "#0A0D1A" }}>{"Ends Sunday midnight."}</span>
                  <span style={{ height: "5px", width: "92%", background: "#EEF1F6", borderRadius: "3px" }} />
                  <span style={{ height: "5px", width: "70%", background: "#EEF1F6", borderRadius: "3px" }} />
                  <span
                    style={{
                      alignSelf: "flex-start",
                      marginTop: "6px",
                      fontSize: "12px",
                      fontWeight: "600",
                      color: "#F2ECE1",
                      background: "#B5502B",
                      padding: "9px 16px",
                    }}
                  >
                    {"Shop now"}
                  </span>
                </div>{" "}
              </div>
              <div
                style={{
                  position: "absolute",
                  inset: "0",
                  display: "flex",
                  flexDirection: "column",
                  opacity: v.eng.o3,
                  transition: "opacity .5s",
                }}
              >
                {" "}
                <div
                  style={{
                    height: "130px",
                    background: "#2E4636",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "0 22px",
                    overflow: "hidden",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "700",
                      fontSize: "26px",
                      lineHeight: "0.95",
                      letterSpacing: "-0.04em",
                      color: "#F2ECE1",
                      maxWidth: "70%",
                    }}
                  >
                    {"You left something behind"}
                  </span>
                  <span style={{ marginRight: "-50px", flex: "none" }}>
                    <svg viewBox="0 0 100 100" width="140" height="140" aria-hidden="true" style={{ display: "block", flex: "none" }}>
                      <circle cx="50" cy="50" r="44" fill="none" stroke="#C99A4E" strokeWidth="7" />
                      <path d="M50 6 A44 44 0 0 1 50 94 Z" fill="#C99A4E" />
                    </svg>
                  </span>
                </div>{" "}
                <div style={{ padding: "16px 22px", display: "flex", flexDirection: "column", gap: "9px" }}>
                  <span style={{ fontSize: "13px", color: "#0A0D1A" }}>{"Your Coorg Washed is still in the cart."}</span>
                  <span style={{ height: "5px", width: "92%", background: "#EEF1F6", borderRadius: "3px" }} />
                  <span style={{ height: "5px", width: "70%", background: "#EEF1F6", borderRadius: "3px" }} />
                  <span
                    style={{
                      alignSelf: "flex-start",
                      marginTop: "6px",
                      fontSize: "12px",
                      fontWeight: "600",
                      color: "#F2ECE1",
                      background: "#B5502B",
                      padding: "9px 16px",
                    }}
                  >
                    {"Finish order"}
                  </span>
                </div>{" "}
              </div>
              <div
                style={{
                  position: "absolute",
                  inset: "0",
                  display: "flex",
                  flexDirection: "column",
                  opacity: v.eng.o4,
                  transition: "opacity .5s",
                }}
              >
                {" "}
                <div
                  style={{
                    height: "130px",
                    background: "#C99A4E",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "0 22px",
                    overflow: "hidden",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "700",
                      fontSize: "26px",
                      lineHeight: "0.95",
                      letterSpacing: "-0.04em",
                      color: "#1C1F1B",
                      maxWidth: "70%",
                    }}
                  >
                    {"We miss you, Aman"}
                  </span>
                  <span style={{ marginRight: "-50px", flex: "none" }}>
                    <svg viewBox="0 0 100 100" width="140" height="140" aria-hidden="true" style={{ display: "block", flex: "none" }}>
                      <circle cx="50" cy="50" r="44" fill="none" stroke="#B5502B" strokeWidth="7" />
                      <path d="M50 6 A44 44 0 0 1 50 94 Z" fill="#B5502B" />
                    </svg>
                  </span>
                </div>{" "}
                <div style={{ padding: "16px 22px", display: "flex", flexDirection: "column", gap: "9px" }}>
                  <span style={{ fontSize: "13px", color: "#0A0D1A" }}>{"A fresh roast is waiting."}</span>
                  <span style={{ height: "5px", width: "92%", background: "#EEF1F6", borderRadius: "3px" }} />
                  <span style={{ height: "5px", width: "70%", background: "#EEF1F6", borderRadius: "3px" }} />
                  <span
                    style={{
                      alignSelf: "flex-start",
                      marginTop: "6px",
                      fontSize: "12px",
                      fontWeight: "600",
                      color: "#F2ECE1",
                      background: "#B5502B",
                      padding: "9px 16px",
                    }}
                  >
                    {"Come back"}
                  </span>
                </div>{" "}
              </div>
              <div
                style={{
                  position: "absolute",
                  inset: "0",
                  display: "flex",
                  flexDirection: "column",
                  opacity: v.eng.o5,
                  transition: "opacity .5s",
                }}
              >
                {" "}
                <div
                  style={{
                    height: "130px",
                    background: "#F2ECE1",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "0 22px",
                    overflow: "hidden",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "700",
                      fontSize: "26px",
                      lineHeight: "0.95",
                      letterSpacing: "-0.04em",
                      color: "#1C1F1B",
                      maxWidth: "70%",
                    }}
                  >
                    {"Cupping session · Sat 4 PM"}
                  </span>
                  <span style={{ marginRight: "-50px", flex: "none" }}>
                    <svg viewBox="0 0 100 100" width="140" height="140" aria-hidden="true" style={{ display: "block", flex: "none" }}>
                      <circle cx="50" cy="50" r="44" fill="none" stroke="#B5502B" strokeWidth="7" />
                      <path d="M50 6 A44 44 0 0 1 50 94 Z" fill="#B5502B" />
                    </svg>
                  </span>
                </div>{" "}
                <div style={{ padding: "16px 22px", display: "flex", flexDirection: "column", gap: "9px" }}>
                  <span style={{ fontSize: "13px", color: "#0A0D1A" }}>{"Taste five coffees with our roaster."}</span>
                  <span style={{ height: "5px", width: "92%", background: "#EEF1F6", borderRadius: "3px" }} />
                  <span style={{ height: "5px", width: "70%", background: "#EEF1F6", borderRadius: "3px" }} />
                  <span
                    style={{
                      alignSelf: "flex-start",
                      marginTop: "6px",
                      fontSize: "12px",
                      fontWeight: "600",
                      color: "#F2ECE1",
                      background: "#B5502B",
                      padding: "9px 16px",
                    }}
                  >
                    {"Save my seat"}
                  </span>
                </div>{" "}
              </div>
              <div
                style={{
                  position: "absolute",
                  inset: "0",
                  display: "flex",
                  flexDirection: "column",
                  opacity: v.eng.o6,
                  transition: "opacity .5s",
                }}
              >
                {" "}
                <div
                  style={{
                    height: "130px",
                    background: "#FBF8F2",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "0 22px",
                    overflow: "hidden",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "700",
                      fontSize: "26px",
                      lineHeight: "0.95",
                      letterSpacing: "-0.04em",
                      color: "#1C1F1B",
                      maxWidth: "70%",
                    }}
                  >
                    {"How was your last bag?"}
                  </span>
                  <span style={{ marginRight: "-50px", flex: "none" }}>
                    <svg viewBox="0 0 100 100" width="140" height="140" aria-hidden="true" style={{ display: "block", flex: "none" }}>
                      <circle cx="50" cy="50" r="44" fill="none" stroke="#B5502B" strokeWidth="7" />
                      <path d="M50 6 A44 44 0 0 1 50 94 Z" fill="#B5502B" />
                    </svg>
                  </span>
                </div>{" "}
                <div style={{ padding: "16px 22px", display: "flex", flexDirection: "column", gap: "9px" }}>
                  <span style={{ fontSize: "13px", color: "#0A0D1A" }}>{"One tap, that’s all."}</span>
                  <span style={{ height: "5px", width: "92%", background: "#EEF1F6", borderRadius: "3px" }} />
                  <span style={{ height: "5px", width: "70%", background: "#EEF1F6", borderRadius: "3px" }} />
                  <span
                    style={{
                      alignSelf: "flex-start",
                      marginTop: "6px",
                      fontSize: "12px",
                      fontWeight: "600",
                      color: "#F2ECE1",
                      background: "#B5502B",
                      padding: "9px 16px",
                    }}
                  >
                    {"Rate it"}
                  </span>
                </div>{" "}
              </div>
              <div
                style={{
                  position: "absolute",
                  inset: "0",
                  display: "flex",
                  flexDirection: "column",
                  opacity: v.eng.o7,
                  transition: "opacity .5s",
                }}
              >
                {" "}
                <div
                  style={{
                    height: "130px",
                    background: "#2E4636",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "0 22px",
                    overflow: "hidden",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "700",
                      fontSize: "26px",
                      lineHeight: "0.95",
                      letterSpacing: "-0.04em",
                      color: "#F2ECE1",
                      maxWidth: "70%",
                    }}
                  >
                    {"Your beans ship today"}
                  </span>
                  <span style={{ marginRight: "-50px", flex: "none" }}>
                    <svg viewBox="0 0 100 100" width="140" height="140" aria-hidden="true" style={{ display: "block", flex: "none" }}>
                      <circle cx="50" cy="50" r="44" fill="none" stroke="#C99A4E" strokeWidth="7" />
                      <path d="M50 6 A44 44 0 0 1 50 94 Z" fill="#C99A4E" />
                    </svg>
                  </span>
                </div>{" "}
                <div style={{ padding: "16px 22px", display: "flex", flexDirection: "column", gap: "9px" }}>
                  <span style={{ fontSize: "13px", color: "#0A0D1A" }}>{"Roasted Friday, at your door Monday."}</span>
                  <span style={{ height: "5px", width: "92%", background: "#EEF1F6", borderRadius: "3px" }} />
                  <span style={{ height: "5px", width: "70%", background: "#EEF1F6", borderRadius: "3px" }} />
                  <span
                    style={{
                      alignSelf: "flex-start",
                      marginTop: "6px",
                      fontSize: "12px",
                      fontWeight: "600",
                      color: "#F2ECE1",
                      background: "#B5502B",
                      padding: "9px 16px",
                    }}
                  >
                    {"Track order"}
                  </span>
                </div>{" "}
              </div>
            </div>{" "}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", borderTop: "1px solid #E4E8F1" }}>
              <span
                style={{ display: "flex", flexDirection: "column", gap: "2px", padding: "10px 12px", borderRight: "1px solid #E4E8F1" }}
              >
                <span style={{ fontSize: "10px", color: "#5A6178" }}>{"Opened"}</span>
                <strong style={{ fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "600", fontSize: "17px" }}>
                  {"[XX]%"}
                </strong>
              </span>
              <span
                style={{ display: "flex", flexDirection: "column", gap: "2px", padding: "10px 12px", borderRight: "1px solid #E4E8F1" }}
              >
                <span style={{ fontSize: "10px", color: "#5A6178" }}>{"Clicked"}</span>
                <strong style={{ fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "600", fontSize: "17px" }}>
                  {"[X.X]%"}
                </strong>
              </span>
              <span
                style={{ display: "flex", flexDirection: "column", gap: "2px", padding: "10px 12px", borderRight: "1px solid #E4E8F1" }}
              >
                <span style={{ fontSize: "10px", color: "#5A6178" }}>{"Orders"}</span>
                <strong style={{ fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "600", fontSize: "17px" }}>{"[XX]"}</strong>
              </span>
            </div>{" "}
            <div
              role="group"
              aria-label="Choose an email type"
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
                {"Welcome"}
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
                {"Newsletter"}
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
                {"Offer"}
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
                {"Abandoned cart"}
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
                {"Win-back"}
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
                {"Event invite"}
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
                {"Feedback"}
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
                {"Order update"}
              </button>
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <section aria-label="Platforms we work with" style={{ paddingTop: "56px" }}>
        {" "}
        <p style={{ margin: "0 0 18px", textAlign: "center", fontSize: "14px", color: "#5A6178" }}>{"Platforms we work with"}</p>{" "}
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
                  src="/design/d07f916ce8db.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Mailchimp"}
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
                  src="/design/a8cf3dc2dd81.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Brevo"}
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
                <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#C9D5FF", flex: "none" }} />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"GetResponse"}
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
                <img
                  src="/design/04a52067f4a9.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Shopify"}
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
                  src="/design/d07f916ce8db.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Mailchimp"}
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
                  src="/design/a8cf3dc2dd81.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Brevo"}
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
                <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#C9D5FF", flex: "none" }} />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"GetResponse"}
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
                <img
                  src="/design/04a52067f4a9.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Shopify"}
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
                  src="/design/d07f916ce8db.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Mailchimp"}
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
                  src="/design/a8cf3dc2dd81.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Brevo"}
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
                <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#C9D5FF", flex: "none" }} />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"GetResponse"}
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
                <img
                  src="/design/04a52067f4a9.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Shopify"}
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
                  src="/design/d07f916ce8db.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Mailchimp"}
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
                  src="/design/a8cf3dc2dd81.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Brevo"}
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
                <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#C9D5FF", flex: "none" }} />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"GetResponse"}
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
                <img
                  src="/design/04a52067f4a9.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Shopify"}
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
            {"Every email your business needs."}
          </h2>
          <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.6", color: "#5A6178" }}>
            {"One-off campaigns, automatic flows and the set-up that keeps them out of spam."}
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
              <div style={{ width: "100%", display: "flex", alignItems: "center", gap: "8px" }}>
                <span
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "2px",
                    padding: "8px 10px",
                    borderRadius: "10px",
                    background: "#E8F7F2",
                    border: "1px solid #0F7A6333",
                    minWidth: "0",
                  }}
                >
                  <strong style={{ fontSize: "12px", color: "#0F7A63", whiteSpace: "nowrap" }}>{"Signs up"}</strong>
                  <span style={{ fontSize: "10.5px", color: "#5A6178", whiteSpace: "nowrap" }}>{"Trigger"}</span>
                </span>
                <span style={{ color: "#8A90A6", flex: "none" }}>{"→"}</span>
                <span
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "2px",
                    padding: "8px 10px",
                    borderRadius: "10px",
                    background: "#EEF2FE",
                    border: "1px solid #1F4FE033",
                    minWidth: "0",
                  }}
                >
                  <strong style={{ fontSize: "12px", color: "#1F4FE0", whiteSpace: "nowrap" }}>{"Welcome"}</strong>
                  <span style={{ fontSize: "10.5px", color: "#5A6178", whiteSpace: "nowrap" }}>{"Day 0"}</span>
                </span>
                <span style={{ color: "#8A90A6", flex: "none" }}>{"→"}</span>
                <span
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "2px",
                    padding: "8px 10px",
                    borderRadius: "10px",
                    background: "#EEF2FE",
                    border: "1px solid #1F4FE033",
                    minWidth: "0",
                  }}
                >
                  <strong style={{ fontSize: "12px", color: "#1F4FE0", whiteSpace: "nowrap" }}>{"Brew guide"}</strong>
                  <span style={{ fontSize: "10.5px", color: "#5A6178", whiteSpace: "nowrap" }}>{"Day 2"}</span>
                </span>
                <span style={{ color: "#8A90A6", flex: "none" }}>{"→"}</span>
                <span
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "2px",
                    padding: "8px 10px",
                    borderRadius: "10px",
                    background: "#FBEFE9",
                    border: "1px solid #B5502B33",
                    minWidth: "0",
                  }}
                >
                  <strong style={{ fontSize: "12px", color: "#B5502B", whiteSpace: "nowrap" }}>{"First-bag offer"}</strong>
                  <span style={{ fontSize: "10.5px", color: "#5A6178", whiteSpace: "nowrap" }}>{"Day 5"}</span>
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
                {"Welcome series"}
              </h3>
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A6178" }}>
                {"New subscribers get a warm hello, a useful tip and a reason to buy, on autopilot."}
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
              <div style={{ width: "100%", border: "1px solid #E4E8F1", overflow: "hidden" }}>
                <div
                  style={{
                    height: "70px",
                    background: "#1C1F1B",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "0 14px",
                    overflow: "hidden",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "700",
                      fontSize: "16px",
                      color: "#F2ECE1",
                      letterSpacing: "-0.03em",
                    }}
                  >
                    {"The Friday roast."}
                  </span>
                  <span style={{ marginRight: "-30px" }}>
                    <svg viewBox="0 0 100 100" width="80" height="80" aria-hidden="true" style={{ display: "block", flex: "none" }}>
                      <circle cx="50" cy="50" r="44" fill="none" stroke="#B5502B" strokeWidth="7" />
                      <path d="M50 6 A44 44 0 0 1 50 94 Z" fill="#B5502B" />
                    </svg>
                  </span>
                </div>
                <div style={{ padding: "10px 14px", display: "flex", flexDirection: "column", gap: "6px" }}>
                  <span style={{ height: "4px", width: "90%", background: "#EEF1F6" }} />
                  <span style={{ height: "4px", width: "70%", background: "#EEF1F6" }} />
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
                {"Newsletters"}
              </h3>
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A6178" }}>
                {"Designed in your brand, written to be read on a phone."}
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
                  gap: "12px",
                  alignItems: "center",
                  border: "1px solid #E4E8F1",
                  borderRadius: "14px",
                  padding: "12px",
                }}
              >
                <span
                  style={{
                    width: "56px",
                    height: "66px",
                    flex: "none",
                    background: "#C8AE87",
                    clipPath: "polygon(0 6%, 12% 0, 88% 0, 100% 6%, 100% 100%, 0 100%)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg viewBox="0 0 100 100" width="18" height="18" aria-hidden="true" style={{ display: "block", flex: "none" }}>
                    <circle cx="50" cy="50" r="44" fill="none" stroke="#1C1F1B" strokeWidth="7" />
                    <path d="M50 6 A44 44 0 0 1 50 94 Z" fill="#1C1F1B" />
                  </svg>
                </span>
                <span style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  <strong style={{ fontSize: "13px" }}>{"You left something behind"}</strong>
                  <span style={{ fontSize: "11px", color: "#5A6178" }}>{"Coorg Washed · 250 g"}</span>
                  <span
                    style={{
                      alignSelf: "flex-start",
                      fontSize: "11px",
                      fontWeight: "600",
                      color: "#F2ECE1",
                      background: "#B5502B",
                      padding: "5px 10px",
                    }}
                  >
                    {"Finish order"}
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
                {"Abandoned cart"}
              </h3>
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A6178" }}>
                {"A friendly nudge for people who nearly bought."}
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
              <div style={{ width: "100%", display: "flex", flexWrap: "wrap", gap: "6px" }}>
                <span
                  style={{
                    display: "inline-flex",
                    gap: "6px",
                    fontSize: "12px",
                    padding: "6px 10px",
                    borderRadius: "999px",
                    background: "#F4F6FB",
                    color: "#0A0D1A",
                    border: "1px solid #E4E8F1",
                  }}
                >
                  {"New subscribers"}
                  <span style={{ opacity: "0.7", fontFamily: "var(--font-jetbrains), monospace", fontSize: "11px" }}>{"[X,XXX]"}</span>
                </span>
                <span
                  style={{
                    display: "inline-flex",
                    gap: "6px",
                    fontSize: "12px",
                    padding: "6px 10px",
                    borderRadius: "999px",
                    background: "#F4F6FB",
                    color: "#0A0D1A",
                    border: "1px solid #E4E8F1",
                  }}
                >
                  {"Bought once"}
                  <span style={{ opacity: "0.7", fontFamily: "var(--font-jetbrains), monospace", fontSize: "11px" }}>{"[XXX]"}</span>
                </span>
                <span
                  style={{
                    display: "inline-flex",
                    gap: "6px",
                    fontSize: "12px",
                    padding: "6px 10px",
                    borderRadius: "999px",
                    background: "#1F4FE0",
                    color: "#FFFFFF",
                    border: "1px solid #1F4FE0",
                  }}
                >
                  {"Regulars"}
                  <span style={{ opacity: "0.7", fontFamily: "var(--font-jetbrains), monospace", fontSize: "11px" }}>{"[XXX]"}</span>
                </span>
                <span
                  style={{
                    display: "inline-flex",
                    gap: "6px",
                    fontSize: "12px",
                    padding: "6px 10px",
                    borderRadius: "999px",
                    background: "#F4F6FB",
                    color: "#0A0D1A",
                    border: "1px solid #E4E8F1",
                  }}
                >
                  {"Cafés"}
                  <span style={{ opacity: "0.7", fontFamily: "var(--font-jetbrains), monospace", fontSize: "11px" }}>{"[XX]"}</span>
                </span>
                <span
                  style={{
                    display: "inline-flex",
                    gap: "6px",
                    fontSize: "12px",
                    padding: "6px 10px",
                    borderRadius: "999px",
                    background: "#F4F6FB",
                    color: "#0A0D1A",
                    border: "1px solid #E4E8F1",
                  }}
                >
                  {"Not opened in 90 days"}
                  <span style={{ opacity: "0.7", fontFamily: "var(--font-jetbrains), monospace", fontSize: "11px" }}>{"[XXX]"}</span>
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
                {"Segments"}
              </h3>
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A6178" }}>
                {"The right email to the right people, not everyone at once."}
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
              <div style={{ width: "100%", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px" }}>
                <span
                  className="fx-m"
                  style={
                    {
                      "--i": "0",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "8px",
                      padding: "9px 12px",
                      borderRadius: "10px",
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid #26305A",
                      fontSize: "13px",
                      gridColumn: "span 2",
                    } as CSSProperties
                  }
                >
                  <span style={{ color: "#EEF1FF" }}>{"Your own sending domain"}</span>
                  <span style={{ color: "#22D3EE" }}>{"✓ Verified"}</span>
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
                      padding: "9px 12px",
                      borderRadius: "10px",
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid #26305A",
                      fontSize: "13px",
                    } as CSSProperties
                  }
                >
                  <span style={{ color: "#EEF1FF" }}>{"SPF"}</span>
                  <span style={{ color: "#22D3EE" }}>{"✓ Pass"}</span>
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
                      padding: "9px 12px",
                      borderRadius: "10px",
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid #26305A",
                      fontSize: "13px",
                    } as CSSProperties
                  }
                >
                  <span style={{ color: "#EEF1FF" }}>{"DKIM"}</span>
                  <span style={{ color: "#22D3EE" }}>{"✓ Pass"}</span>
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
                      padding: "9px 12px",
                      borderRadius: "10px",
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid #26305A",
                      fontSize: "13px",
                    } as CSSProperties
                  }
                >
                  <span style={{ color: "#EEF1FF" }}>{"DMARC"}</span>
                  <span style={{ color: "#22D3EE" }}>{"✓ Pass"}</span>
                </span>
                <span
                  className="fx-m"
                  style={
                    {
                      "--i": "4",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "8px",
                      padding: "9px 12px",
                      borderRadius: "10px",
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid #26305A",
                      fontSize: "13px",
                    } as CSSProperties
                  }
                >
                  <span style={{ color: "#EEF1FF" }}>{"List cleaned"}</span>
                  <span style={{ color: "#22D3EE" }}>{"✓ This month"}</span>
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
                {"Inbox, not spam"}
              </h3>
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#A3ABCF" }}>
                {"Your domain set up and checked, and your list kept clean."}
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
                <span
                  style={{
                    display: "grid",
                    gridTemplateColumns: "20px 1fr 44px",
                    gap: "8px",
                    alignItems: "center",
                    padding: "8px 10px",
                    borderRadius: "10px",
                    border: "1px solid #E4E8F1",
                    background: "#FFFFFF",
                  }}
                >
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "11px", color: "#5A6178" }}>{"A"}</span>
                  <span style={{ fontSize: "12.5px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                    {"Our new roast is here"}
                  </span>
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "11px", textAlign: "right", color: "#5A6178" }}>
                    {"[XX]%"}
                  </span>
                </span>
                <span
                  style={{
                    display: "grid",
                    gridTemplateColumns: "20px 1fr 44px",
                    gap: "8px",
                    alignItems: "center",
                    padding: "8px 10px",
                    borderRadius: "10px",
                    border: "1px solid #1F4FE0",
                    background: "#EEF2FE",
                  }}
                >
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "11px", color: "#5A6178" }}>{"B"}</span>
                  <span style={{ fontSize: "12.5px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                    {"Coorg, washed. Out Friday."}
                  </span>
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "11px", textAlign: "right", color: "#1F4FE0" }}>
                    {"[XX]%"}
                  </span>
                </span>
                <span style={{ fontSize: "11px", color: "#5A6178" }}>{"Winner sent to the rest of the list."}</span>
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
                {"A/B tests"}
              </h3>
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A6178" }}>{"Two subject lines, the better one wins."}</span>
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
                {"HOW WE SEND"}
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
                  <span className="strike pr-s">{"spam"}</span>
                </span>
                {"."}
                <br />
                {"Emails people want."}
              </h2>{" "}
            </div>{" "}
            <p className="pr-d" style={{ margin: "0", maxWidth: "360px", fontSize: "17px", lineHeight: "1.6" }}>
              {"We only email people who asked to hear from you, and every email gives them a reason to open the next one."}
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
                gap: "12px",
              }}
            >
              <span style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span
                  style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.12em", color: "#8FA9FF" }}
                >
                  {"A WELCOME FLOW"}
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
              <div className="cc" style={{ "--i": "0", display: "flex", alignItems: "center", gap: "14px" } as CSSProperties}>
                <span
                  style={{
                    width: "40px",
                    height: "40px",
                    flex: "none",
                    borderRadius: "12px",
                    background: "#16204D",
                    border: "1px solid #22D3EE",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "var(--font-jetbrains), monospace",
                    fontSize: "12px",
                    color: "#22D3EE",
                  }}
                >
                  {"01"}
                </span>
                <span
                  style={{
                    flex: "1",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "14px 16px",
                    borderRadius: "14px",
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid #222B52",
                  }}
                >
                  <strong style={{ fontSize: "16px", fontWeight: "600", color: "#FFFFFF" }}>{"Signs up"}</strong>
                  <span style={{ fontSize: "13px", color: "#A3ABCF" }}>{"Day 0"}</span>
                </span>
              </div>
              <div className="cc" style={{ "--i": "1", display: "flex", alignItems: "center", gap: "14px" } as CSSProperties}>
                <span
                  style={{
                    width: "40px",
                    height: "40px",
                    flex: "none",
                    borderRadius: "12px",
                    background: "#16204D",
                    border: "1px solid #8FA9FF",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "var(--font-jetbrains), monospace",
                    fontSize: "12px",
                    color: "#8FA9FF",
                  }}
                >
                  {"02"}
                </span>
                <span
                  style={{
                    flex: "1",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "14px 16px",
                    borderRadius: "14px",
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid #222B52",
                  }}
                >
                  <strong style={{ fontSize: "16px", fontWeight: "600", color: "#FFFFFF" }}>{"Welcome email"}</strong>
                  <span style={{ fontSize: "13px", color: "#A3ABCF" }}>{"Instant"}</span>
                </span>
              </div>
              <div className="cc" style={{ "--i": "2", display: "flex", alignItems: "center", gap: "14px" } as CSSProperties}>
                <span
                  style={{
                    width: "40px",
                    height: "40px",
                    flex: "none",
                    borderRadius: "12px",
                    background: "#16204D",
                    border: "1px solid #8FA9FF",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "var(--font-jetbrains), monospace",
                    fontSize: "12px",
                    color: "#8FA9FF",
                  }}
                >
                  {"03"}
                </span>
                <span
                  style={{
                    flex: "1",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "14px 16px",
                    borderRadius: "14px",
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid #222B52",
                  }}
                >
                  <strong style={{ fontSize: "16px", fontWeight: "600", color: "#FFFFFF" }}>{"Brew guide"}</strong>
                  <span style={{ fontSize: "13px", color: "#A3ABCF" }}>{"Day 2"}</span>
                </span>
              </div>
              <div className="cc" style={{ "--i": "3", display: "flex", alignItems: "center", gap: "14px" } as CSSProperties}>
                <span
                  style={{
                    width: "40px",
                    height: "40px",
                    flex: "none",
                    borderRadius: "12px",
                    background: "#16204D",
                    border: "1px solid #8FA9FF",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "var(--font-jetbrains), monospace",
                    fontSize: "12px",
                    color: "#8FA9FF",
                  }}
                >
                  {"04"}
                </span>
                <span
                  style={{
                    flex: "1",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "14px 16px",
                    borderRadius: "14px",
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid #222B52",
                  }}
                >
                  <strong style={{ fontSize: "16px", fontWeight: "600", color: "#FFFFFF" }}>{"First-bag offer"}</strong>
                  <span style={{ fontSize: "13px", color: "#A3ABCF" }}>{"Day 5"}</span>
                </span>
              </div>
              <div className="cc" style={{ "--i": "4", display: "flex", alignItems: "center", gap: "14px" } as CSSProperties}>
                <span
                  style={{
                    width: "40px",
                    height: "40px",
                    flex: "none",
                    borderRadius: "12px",
                    background: "#16204D",
                    border: "1px solid #22D3EE",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "var(--font-jetbrains), monospace",
                    fontSize: "12px",
                    color: "#22D3EE",
                  }}
                >
                  {"05"}
                </span>
                <span
                  style={{
                    flex: "1",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "14px 16px",
                    borderRadius: "14px",
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid #222B52",
                  }}
                >
                  <strong style={{ fontSize: "16px", fontWeight: "600", color: "#FFFFFF" }}>{"Buys"}</strong>
                  <span style={{ fontSize: "13px", color: "#A3ABCF" }}>{"Moves to Regulars"}</span>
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
                gap: "8px",
              }}
            >
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.12em", color: "#8FA9FF" }}>
                {"OUR RULES"}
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
                      fontSize: "18px",
                      lineHeight: "1.5",
                      padding: "16px 0",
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
                  {"Only people who said yes"}
                </li>
                <li
                  className="app"
                  style={
                    {
                      "--i": "1",
                      display: "flex",
                      gap: "12px",
                      alignItems: "flex-start",
                      fontSize: "18px",
                      lineHeight: "1.5",
                      padding: "16px 0",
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
                  {"An easy unsubscribe in every email"}
                </li>
                <li
                  className="app"
                  style={
                    {
                      "--i": "2",
                      display: "flex",
                      gap: "12px",
                      alignItems: "flex-start",
                      fontSize: "18px",
                      lineHeight: "1.5",
                      padding: "16px 0",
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
                  {"One to four emails a month, not daily"}
                </li>
                <li
                  className="app"
                  style={
                    {
                      "--i": "3",
                      display: "flex",
                      gap: "12px",
                      alignItems: "flex-start",
                      fontSize: "18px",
                      lineHeight: "1.5",
                      padding: "16px 0",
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
                  {"Inactive contacts cleaned out"}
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
              {"From list to results in five stages."}
            </h2>
          </div>{" "}
          <p style={{ margin: "0", maxWidth: "360px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
            {"Our ten-step process, grouped so it’s easy to follow. Every send teaches us something for the next."}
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
              {"Goals and segments"}
            </span>{" "}
            <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>
              {"What each email should do, and who gets it."}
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
              {"Subject lines and content"}
            </span>{" "}
            <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>{"Short, personal and worth opening."}</span>{" "}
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
              {"Design for phones"}
            </span>{" "}
            <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>
              {"Clear on a small screen, with one obvious button."}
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
            <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>{"A/B tests on subject lines and offers."}</span>{" "}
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
              {"Review and refine"}
            </span>{" "}
            <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>{"Opens, clicks and sales, every month."}</span>{" "}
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
              {"Set up once. Then monthly."}
            </h2>
          </div>{" "}
          <p style={{ margin: "0", maxWidth: "360px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
            {"You get a quote before work starts. Your list and your account always stay yours."}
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
                  src="/design/d07f916ce8db.svg"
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
                  src="/design/a8cf3dc2dd81.svg"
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
                {"Set-up"}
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
                {"Platform and domain set up"}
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
                {"Branded email template"}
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
                {"Sign-up form on your site"}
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
                {"Welcome flow written and built"}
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
                  src="/design/d07f916ce8db.svg"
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
                  src="/design/04a52067f4a9.svg"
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
                {"Monthly"}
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
                {"[X] campaigns a month"}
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
                {"Abandoned cart and win-back flows"}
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
                {"Segments and A/B tests"}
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
              {"NO LIST YET?"}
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
              {"Grow one first."}
            </span>{" "}
            <span style={{ fontSize: "15px", lineHeight: "1.6", color: "#5A6178" }}>
              {"Sign-up forms on your site and social posts that give people a reason to join."}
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
                  src="/design/0052e009aafc.svg"
                  alt=""
                  width="30"
                  height="30"
                  style={{ width: "30px", height: "30px", display: "block", flex: "none" }}
                />
                <img
                  src="/design/df8486cf344a.svg"
                  alt=""
                  width="30"
                  height="30"
                  style={{ width: "30px", height: "30px", display: "block", flex: "none" }}
                />
                <img
                  src="/design/180232cba288.svg"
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
                    {"1–4 a month."}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "24px",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {"How often should I email?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"Usually one to four times a month, plus automatic emails like welcomes and order updates."}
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
                    {"Set-up."}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "24px",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {"How do you keep emails out of spam?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"We verify your sending domain, avoid spammy wording and keep your list clean."}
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
                    {"Opt-in."}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "24px",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {"How do I build a list?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"Sign-up forms on your site, social posts, and a small reason to join, like a first-order discount."}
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
                    {"Your pick."}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "24px",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {"Which platform do you use?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"Mailchimp, Brevo, HubSpot or GetResponse. We’ll suggest one that fits your size and budget."}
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
                    {"Can I see what’s working?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"Yes. Opens, clicks and sales from every email, in a plain monthly report."}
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
                    {"Who owns the list?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"You do, always. It lives in your account."}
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
              {"Tell us about your customers and your list. We’ll send a free email audit and a plan."}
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
              <select name="service" defaultValue={"Email marketing"}>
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
