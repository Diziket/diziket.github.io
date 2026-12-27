"use client";
// Generated from the design export (Websites). Edit the copy here; layout and styles come from the design.
/* eslint-disable @typescript-eslint/no-explicit-any, @next/next/no-img-element */
import { Fragment, type CSSProperties } from "react";
import Link from "next/link";
import { ServiceContact } from "./ServiceContact";
import { useDC } from "./dc";
import { Component } from "./Websites.logic";
import "./Websites.css";

export function WebsitesPage() {
  const v: any = useDC(Component);
  return (
    <div
      className="dz dz-websites"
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
      <section style={{ position: "relative" }}>
        {" "}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            width: "760px",
            height: "760px",
            left: "50%",
            top: "-260px",
            marginLeft: "-380px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(31,79,224,0.14), rgba(14,165,196,0.05) 45%, transparent 70%)",
          }}
        />{" "}
        <div
          style={{
            position: "relative",
            maxWidth: "1240px",
            margin: "0 auto",
            paddingLeft: "24px",
            paddingRight: "24px",
            boxSizing: "border-box",
            paddingTop: "clamp(50px, 8.75vw, 112px)",
            paddingBottom: "40px",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "clamp(40px, 5vw, 64px)",
          }}
        >
          {" "}
          <div
            style={{ flex: "1 1 520px", minWidth: "0", display: "flex", flexDirection: "column", gap: "28px", alignItems: "flex-start" }}
          >
            {" "}
            <span
              className="up"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                fontFamily: "var(--font-jetbrains), monospace",
                fontSize: "13px",
                letterSpacing: "0.12em",
                color: "#1F4FE0",
                background: "#EEF2FE",
                borderRadius: "999px",
                padding: "8px 14px",
              }}
            >
              <span className="node" style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#1F4FE0" }} />
              {"WEBSITE DESIGN & DEVELOPMENT · NEW DELHI"}
            </span>{" "}
            <h1
              className="up d1"
              style={{
                margin: "0",
                fontFamily: "var(--font-inter-tight), sans-serif",
                fontWeight: "600",
                fontSize: "clamp(44px, 6.6vw, 96px)",
                lineHeight: "0.98",
                letterSpacing: "-0.045em",
              }}
            >
              {"Websites built for your business. "}
              <span style={{ color: "#1F4FE0" }}>{"Not from a template."}</span>
            </h1>{" "}
            <p className="up d2" style={{ margin: "0", maxWidth: "560px", fontSize: "20px", lineHeight: "1.6", color: "#5A6178" }}>
              {
                "Custom design that puts user experience, mobile speed and clean visuals first. We learn how your business works, then design and build the site it needs, on WordPress, Shopify or fully custom."
              }
            </p>{" "}
            <div className="up d3">
              <div className="dz-btns" style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                <Link
                  className="pill"
                  href="/contact"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    fontWeight: "500",
                    fontSize: "18px",
                    color: "#FFFFFF",
                    background: "#0A0D1A",
                    borderRadius: "999px",
                    padding: "17px 28px",
                  }}
                >
                  {"Book a call "}
                  <span aria-hidden="true">{"→"}</span>
                </Link>
                <a
                  className="pill"
                  href="#contact"
                  style={{
                    fontWeight: "500",
                    fontSize: "18px",
                    color: "#0A0D1A",
                    background: "#FFFFFF",
                    border: "1px solid #DDE2EC",
                    borderRadius: "999px",
                    padding: "17px 28px",
                  }}
                >
                  {"Free website audit"}
                </a>
              </div>
            </div>{" "}
            <div className="up d3 dz-chips" style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              <span
                style={{
                  fontSize: "13px",
                  fontWeight: "600",
                  color: "#1F4FE0",
                  background: "#EEF2FE",
                  borderRadius: "999px",
                  padding: "6px 12px",
                  whiteSpace: "nowrap",
                }}
              >
                {"WordPress"}
              </span>
              <span
                style={{
                  fontSize: "13px",
                  fontWeight: "600",
                  color: "#1F4FE0",
                  background: "#EEF2FE",
                  borderRadius: "999px",
                  padding: "6px 12px",
                  whiteSpace: "nowrap",
                }}
              >
                {"Shopify"}
              </span>
              <span
                style={{
                  fontSize: "13px",
                  fontWeight: "600",
                  color: "#1F4FE0",
                  background: "#EEF2FE",
                  borderRadius: "999px",
                  padding: "6px 12px",
                  whiteSpace: "nowrap",
                }}
              >
                {"Next.js"}
              </span>
              <span
                style={{
                  fontSize: "13px",
                  fontWeight: "600",
                  color: "#1F4FE0",
                  background: "#EEF2FE",
                  borderRadius: "999px",
                  padding: "6px 12px",
                  whiteSpace: "nowrap",
                }}
              >
                {"Mobile-first"}
              </span>
              <span
                style={{
                  fontSize: "13px",
                  fontWeight: "600",
                  color: "#1F4FE0",
                  background: "#EEF2FE",
                  borderRadius: "999px",
                  padding: "6px 12px",
                  whiteSpace: "nowrap",
                }}
              >
                {"SEO-ready"}
              </span>
            </div>{" "}
          </div>{" "}
          <div className="up d2" style={{ flex: "1 1 460px", minWidth: "0", padding: "20px" }}>
            <div style={{ position: "relative" }}>
              {" "}
              <div
                style={{
                  border: "1px solid #E4E8F1",
                  borderRadius: "22px",
                  background: "#FFFFFF",
                  padding: "12px",
                  boxShadow: "0 40px 80px rgba(10,13,26,0.12)",
                }}
              >
                {" "}
                <div style={{ display: "flex", alignItems: "center", gap: "8px", padding: "2px 6px 12px" }}>
                  {" "}
                  <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#FF5F57" }} />
                  <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#FEBC2E" }} />
                  <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#28C840" }} />{" "}
                  <span
                    style={{
                      flex: "1",
                      marginLeft: "8px",
                      fontSize: "12px",
                      color: "#5A6178",
                      background: "#F5F7FB",
                      borderRadius: "8px",
                      padding: "6px 10px",
                    }}
                  >
                    {"yourbusiness.in"}
                  </span>{" "}
                </div>{" "}
                <div
                  aria-hidden="true"
                  style={{
                    borderRadius: "12px",
                    background: "#F5F7FB",
                    padding: "18px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "12px",
                    height: "330px",
                    boxSizing: "border-box",
                    overflow: "hidden",
                  }}
                >
                  {" "}
                  <div
                    className="blk"
                    style={{ animationDelay: "0.00s", display: "flex", justifyContent: "space-between", alignItems: "center" }}
                  >
                    <span style={{ width: "90px", height: "14px", borderRadius: "7px", background: "#0A0D1A" }} />
                    <span style={{ display: "flex", gap: "8px" }}>
                      <span style={{ width: "40px", height: "8px", borderRadius: "4px", background: "#C9D0DE" }} />
                      <span style={{ width: "40px", height: "8px", borderRadius: "4px", background: "#C9D0DE" }} />
                      <span style={{ width: "56px", height: "20px", borderRadius: "999px", background: "#0A0D1A" }} />
                    </span>
                  </div>{" "}
                  <div
                    className="blk"
                    style={{
                      animationDelay: "0.35s",
                      height: "22px",
                      width: "78%",
                      borderRadius: "8px",
                      background: "#0A0D1A",
                      marginTop: "18px",
                    }}
                  />{" "}
                  <div
                    className="blk"
                    style={{ animationDelay: "0.70s", height: "22px", width: "56%", borderRadius: "8px", background: "#1F4FE0" }}
                  />{" "}
                  <div
                    className="blk"
                    style={{ animationDelay: "1.05s", height: "9px", width: "64%", borderRadius: "5px", background: "#C9D0DE" }}
                  />{" "}
                  <div className="blk" style={{ animationDelay: "1.40s", display: "flex", gap: "8px" }}>
                    <span style={{ width: "92px", height: "26px", borderRadius: "999px", background: "#0A0D1A" }} />
                    <span style={{ width: "92px", height: "26px", borderRadius: "999px", border: "1px solid #C9D0DE" }} />
                  </div>{" "}
                  <div
                    className="blk"
                    style={{
                      animationDelay: "1.75s",
                      marginTop: "auto",
                      display: "grid",
                      gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                      gap: "8px",
                    }}
                  >
                    <span style={{ height: "70px", borderRadius: "10px", background: "#FFFFFF", border: "1px solid #E4E8F1" }} />
                    <span style={{ height: "70px", borderRadius: "10px", background: "#FFFFFF", border: "1px solid #E4E8F1" }} />
                    <span style={{ height: "70px", borderRadius: "10px", background: "#E8EEFE" }} />
                  </div>{" "}
                </div>{" "}
              </div>{" "}
              <div
                className="tile"
                style={{
                  position: "absolute",
                  left: "-26px",
                  top: "64px",
                  width: "auto",
                  height: "auto",
                  fontSize: "16px",
                  borderRadius: "14px",
                  padding: "10px 14px",
                  gap: "8px",
                  animationDuration: "6s",
                }}
              >
                <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#28C840" }} />
                <strong style={{ fontSize: "14px" }}>{"Mobile-first"}</strong>
              </div>{" "}
              <div
                className="tile"
                style={{
                  position: "absolute",
                  right: "-18px",
                  bottom: "54px",
                  width: "auto",
                  height: "auto",
                  fontSize: "16px",
                  borderRadius: "14px",
                  padding: "10px 14px",
                  gap: "8px",
                  animationDelay: "1.5s",
                }}
              >
                <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#1F4FE0" }} />
                <strong style={{ fontSize: "14px" }}>{"SEO-ready"}</strong>
              </div>{" "}
            </div>
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <section className="dz-built" aria-label="Built with, and launched on" style={{ paddingTop: "56px", paddingBottom: "clamp(40px, 5.63vw, 72px)" }}>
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
                  src="/design/709bcf238999.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"WooCommerce"}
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
                  src="/design/bc656c5d7355.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Elementor"}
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
                  src="/design/79b7316818bc.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Next.js"}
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
                  {"React"}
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
                  src="/design/479b5a84cf38.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Tailwind CSS"}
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
                  src="/design/9e4b4c54ddd4.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"JavaScript"}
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
                  src="/design/f8a0d065f62a.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"PHP"}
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
                  src="/design/8180ce029e58.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Vercel"}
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
                  src="/design/d37220f98f65.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Cloudflare"}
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
                  src="/design/ff569e78786a.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Hostinger"}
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
                  src="/design/709bcf238999.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"WooCommerce"}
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
                  src="/design/bc656c5d7355.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Elementor"}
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
                  src="/design/79b7316818bc.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Next.js"}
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
                  {"React"}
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
                  src="/design/479b5a84cf38.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Tailwind CSS"}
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
                  src="/design/9e4b4c54ddd4.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"JavaScript"}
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
                  src="/design/f8a0d065f62a.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"PHP"}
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
                  src="/design/8180ce029e58.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Vercel"}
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
                  src="/design/d37220f98f65.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Cloudflare"}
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
                  src="/design/ff569e78786a.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Hostinger"}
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
                  src="/design/709bcf238999.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"WooCommerce"}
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
                  src="/design/bc656c5d7355.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Elementor"}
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
                  src="/design/79b7316818bc.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Next.js"}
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
                  {"React"}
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
                  src="/design/479b5a84cf38.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Tailwind CSS"}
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
                  src="/design/9e4b4c54ddd4.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"JavaScript"}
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
                  src="/design/f8a0d065f62a.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"PHP"}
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
                  src="/design/8180ce029e58.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Vercel"}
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
                  src="/design/d37220f98f65.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Cloudflare"}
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
                  src="/design/ff569e78786a.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Hostinger"}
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
                  src="/design/709bcf238999.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"WooCommerce"}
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
                  src="/design/bc656c5d7355.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Elementor"}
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
                  src="/design/79b7316818bc.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Next.js"}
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
                  {"React"}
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
                  src="/design/479b5a84cf38.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Tailwind CSS"}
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
                  src="/design/9e4b4c54ddd4.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"JavaScript"}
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
                  src="/design/f8a0d065f62a.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"PHP"}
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
                  src="/design/8180ce029e58.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Vercel"}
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
                  src="/design/d37220f98f65.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Cloudflare"}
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
                  src="/design/ff569e78786a.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Hostinger"}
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
            </div>
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <section className="pr pr-strike" style={{ position: "relative", marginTop: "40px" }}>
        {" "}
        <div
          style={{
            position: "relative",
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
                {"OUR PROMISE"}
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
                  <span className="strike pr-s">{"templates"}</span>
                </span>
                {". No "}
                <span className="pr-m">
                  <span className="strike pr-s">{"presets"}</span>
                </span>
                {"."}
                <br />
                {"Only what your business needs."}
              </h2>{" "}
            </div>{" "}
            <p className="pr-d" style={{ margin: "0", maxWidth: "360px", fontSize: "17px", lineHeight: "1.6" }}>
              {
                "A bought theme looks like everyone else’s and loads like it too. We design every page from a blank Figma file, around how your customers decide."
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
                gap: "10px",
              }}
            >
              <span style={{ display: "flex", justifyContent: "space-between" }}>
                <span
                  style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.12em", color: "#6E79AA" }}
                >
                  {"A BOUGHT TEMPLATE"}
                </span>
                <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", color: "#6E79AA" }}>
                  {"Typical result"}
                </span>
              </span>
              <div style={{ display: "flex", flexDirection: "column" }}>
                <span
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: "10px",
                    padding: "9px 0",
                    borderTop: "1px solid #1E2748",
                    fontSize: "14px",
                    color: "#A3ABCF",
                  }}
                >
                  <span className="fk" style={{ "--d": "0.5s", position: "relative" } as CSSProperties}>
                    {"“Your Headline Here”"}
                  </span>
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", color: "#6E79AA" }}>
                    {"Placeholder text"}
                  </span>
                </span>
                <span
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: "10px",
                    padding: "9px 0",
                    borderTop: "1px solid #1E2748",
                    fontSize: "14px",
                    color: "#A3ABCF",
                  }}
                >
                  <span className="fk" style={{ "--d": "0.7s", position: "relative" } as CSSProperties}>
                    {"Stock photo of a handshake"}
                  </span>
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", color: "#6E79AA" }}>{"Generic"}</span>
                </span>
                <span
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: "10px",
                    padding: "9px 0",
                    borderTop: "1px solid #1E2748",
                    fontSize: "14px",
                    color: "#A3ABCF",
                  }}
                >
                  <span className="fk" style={{ "--d": "0.9s", position: "relative" } as CSSProperties}>
                    {"Same layout as 10,000 sites"}
                  </span>
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", color: "#6E79AA" }}>{"Theme"}</span>
                </span>
                <span
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: "10px",
                    padding: "9px 0",
                    borderTop: "1px solid #1E2748",
                    fontSize: "14px",
                    color: "#A3ABCF",
                  }}
                >
                  <span className="fk" style={{ "--d": "1.1s", position: "relative" } as CSSProperties}>
                    {"38 plugins, 6 s to load"}
                  </span>
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", color: "#6E79AA" }}>{"Slow"}</span>
                </span>
                <span
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: "10px",
                    padding: "9px 0",
                    borderTop: "1px solid #1E2748",
                    fontSize: "14px",
                    color: "#A3ABCF",
                  }}
                >
                  <span className="fk" style={{ "--d": "1.3s", position: "relative" } as CSSProperties}>
                    {"Contact form nobody checks"}
                  </span>
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", color: "#6E79AA" }}>{"Leads lost"}</span>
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
                  {"DESIGNED BY DIZIKET"}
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
              <div style={{ borderRadius: "14px", overflow: "hidden", border: "1px solid #2A3570", background: "#FFFFFF" }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    padding: "8px 10px",
                    background: "#F4F6FB",
                    borderBottom: "1px solid #E4E8F1",
                  }}
                >
                  <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#E5484D" }} />
                  <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#F59E0B" }} />
                  <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#22C55E" }} />
                  <span style={{ marginLeft: "8px", fontSize: "10px", color: "#8A90A6" }}>{"yourbusiness.in"}</span>
                </div>
                <div style={{ padding: "14px", display: "flex", flexDirection: "column", gap: "8px", color: "#0A0D1A" }}>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "18px",
                      letterSpacing: "-0.02em",
                      lineHeight: "1.15",
                    }}
                  >
                    {"Same-day teeth whitening in Rohini."}
                  </span>
                  <span style={{ fontSize: "11px", color: "#5A6178" }}>{"Open Sundays · ★ 4.8 from 212 patients"}</span>
                  <span style={{ display: "flex", gap: "6px" }}>
                    <span
                      style={{
                        fontSize: "10.5px",
                        fontWeight: "700",
                        color: "#FFFFFF",
                        background: "#25D366",
                        borderRadius: "999px",
                        padding: "6px 10px",
                      }}
                    >
                      {"Book on WhatsApp"}
                    </span>
                    <span
                      style={{
                        fontSize: "10.5px",
                        fontWeight: "600",
                        border: "1px solid #DDE2EC",
                        borderRadius: "999px",
                        padding: "6px 10px",
                      }}
                    >
                      {"See prices"}
                    </span>
                  </span>
                </div>
              </div>{" "}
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
                  <span style={{ fontSize: "11px", color: "#8F98C2" }}>{"Mobile speed"}</span>
                  <span
                    style={{ fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "600", fontSize: "18px", color: "#FFFFFF" }}
                  >
                    {"38 → 94"}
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
                  <span style={{ fontSize: "11px", color: "#8F98C2" }}>{"Load time"}</span>
                  <span
                    style={{ fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "600", fontSize: "18px", color: "#FFFFFF" }}
                  >
                    {"6 s → 1.4 s"}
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
                  <span style={{ fontSize: "11px", color: "#8F98C2" }}>{"Leads"}</span>
                  <span
                    style={{ fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "600", fontSize: "18px", color: "#FFFFFF" }}
                  >
                    {"Tracked"}
                  </span>
                </span>
              </div>
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <section style={{ background: "rgba(245,247,251,0.6)", borderTop: "1px solid #EEF1F6", borderBottom: "1px solid #EEF1F6" }}>
        {" "}
        <div
          style={{
            maxWidth: "1240px",
            margin: "0 auto",
            paddingLeft: "24px",
            paddingRight: "24px",
            boxSizing: "border-box",
            paddingTop: "clamp(50px, 8.75vw, 112px)",
            paddingBottom: "clamp(50px, 8.75vw, 112px)",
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
            <div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "640px" }}>
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "13px", letterSpacing: "0.14em", color: "#1F4FE0" }}>
                {"HOW WE WORK"}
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
                {"Four steps, from first call to your site going live."}
              </h2>
            </div>{" "}
            <div className="dz-btns" style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
              <Link
                className="pill"
                href="/contact"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  fontWeight: "500",
                  fontSize: "18px",
                  color: "#FFFFFF",
                  background: "#0A0D1A",
                  borderRadius: "999px",
                  padding: "17px 28px",
                }}
              >
                {"Book a call "}
                <span aria-hidden="true">{"→"}</span>
              </Link>
              <a
                className="pill"
                href="#quote"
                style={{
                  fontWeight: "500",
                  fontSize: "18px",
                  color: "#0A0D1A",
                  background: "#FFFFFF",
                  border: "1px solid #DDE2EC",
                  borderRadius: "999px",
                  padding: "17px 28px",
                }}
              >
                {"Get a quote"}
              </a>
            </div>{" "}
          </div>{" "}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "16px" }}>
            <div
              className="card reveal"
              style={{
                background: "#FFFFFF",
                border: "1px solid #E4E8F1",
                borderRadius: "24px",
                padding: "22px",
                display: "flex",
                flexDirection: "column",
                gap: "18px",
              }}
            >
              {" "}
              <div
                style={{
                  minHeight: "170px",
                  background: "#F5F7FB",
                  border: "1px solid #E4E8F1",
                  borderRadius: "16px",
                  padding: "16px",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                }}
              >
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span
                    className="q"
                    style={{
                      animationDelay: "0.0s",
                      alignSelf: "flex-start",
                      fontSize: "13px",
                      background: "#FFFFFF",
                      color: "#0A0D1A",
                      border: "1px solid #E4E8F1",
                      borderRadius: "14px",
                      padding: "8px 12px",
                    }}
                  >
                    {"Who are your customers?"}
                  </span>
                  <span
                    className="q"
                    style={{
                      animationDelay: "0.6s",
                      alignSelf: "flex-end",
                      fontSize: "13px",
                      background: "#0A0D1A",
                      color: "#FFFFFF",
                      border: "1px solid #E4E8F1",
                      borderRadius: "14px",
                      padding: "8px 12px",
                    }}
                  >
                    {"What do they search for?"}
                  </span>
                  <span
                    className="q"
                    style={{
                      animationDelay: "1.2s",
                      alignSelf: "flex-start",
                      fontSize: "13px",
                      background: "#FFFFFF",
                      color: "#0A0D1A",
                      border: "1px solid #E4E8F1",
                      borderRadius: "14px",
                      padding: "8px 12px",
                    }}
                  >
                    {"What should they do next?"}
                  </span>
                </div>
              </div>{" "}
              <div style={{ display: "flex", alignItems: "baseline", gap: "12px" }}>
                <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "13px", color: "#1F4FE0" }}>{"01"}</span>
                <h3
                  style={{
                    margin: "0",
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "28px",
                    letterSpacing: "-0.03em",
                  }}
                >
                  {"Discover"}
                </h3>
              </div>{" "}
              <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#5A6178" }}>
                {"We learn your business, your customers and what your current site is missing."}
              </p>{" "}
            </div>
            <div
              className="card reveal"
              style={{
                background: "#FFFFFF",
                border: "1px solid #E4E8F1",
                borderRadius: "24px",
                padding: "22px",
                display: "flex",
                flexDirection: "column",
                gap: "18px",
              }}
            >
              {" "}
              <div
                style={{
                  minHeight: "170px",
                  background: "#F5F7FB",
                  border: "1px solid #E4E8F1",
                  borderRadius: "16px",
                  padding: "16px",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "56px",
                      letterSpacing: "-0.04em",
                      lineHeight: "1",
                    }}
                  >
                    {"Aa"}
                  </span>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px", flex: "1" }}>
                    <span style={{ height: "10px", width: "80%", borderRadius: "5px", background: "#0A0D1A" }} />
                    <span style={{ height: "8px", width: "60%", borderRadius: "4px", background: "#C9D0DE" }} />
                    <span style={{ height: "18px", width: "50%", borderRadius: "999px", background: "#1F4FE0" }} />
                  </div>
                </div>
                <div style={{ display: "flex", gap: "6px", marginTop: "12px" }}>
                  <span style={{ width: "26px", height: "26px", borderRadius: "8px", background: "#0A0D1A" }} />
                  <span style={{ width: "26px", height: "26px", borderRadius: "8px", background: "#1F4FE0" }} />
                  <span style={{ width: "26px", height: "26px", borderRadius: "8px", background: "#8FA9FF" }} />
                  <span
                    style={{ width: "26px", height: "26px", borderRadius: "8px", background: "#EEF2FE", border: "1px solid #E4E8F1" }}
                  />
                </div>
              </div>{" "}
              <div style={{ display: "flex", alignItems: "baseline", gap: "12px" }}>
                <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "13px", color: "#1F4FE0" }}>{"02"}</span>
                <h3
                  style={{
                    margin: "0",
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "28px",
                    letterSpacing: "-0.03em",
                  }}
                >
                  {"Design"}
                </h3>
              </div>{" "}
              <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#5A6178" }}>
                {"Your colours, type and every page, designed in Figma as one system. Two rounds of feedback."}
              </p>{" "}
            </div>
            <div
              className="card reveal"
              style={{
                background: "#FFFFFF",
                border: "1px solid #E4E8F1",
                borderRadius: "24px",
                padding: "22px",
                display: "flex",
                flexDirection: "column",
                gap: "18px",
              }}
            >
              {" "}
              <div
                style={{
                  minHeight: "170px",
                  background: "#F5F7FB",
                  border: "1px solid #E4E8F1",
                  borderRadius: "16px",
                  padding: "16px",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                }}
              >
                <div style={{ height: "150px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <div
                    className="dev"
                    style={{
                      border: "6px solid #0A0D1A",
                      borderRadius: "14px",
                      background: "linear-gradient(#1F4FE0 0 22%, #FFFFFF 22%)",
                      boxSizing: "border-box",
                    }}
                  />
                </div>
              </div>{" "}
              <div style={{ display: "flex", alignItems: "baseline", gap: "12px" }}>
                <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "13px", color: "#1F4FE0" }}>{"03"}</span>
                <h3
                  style={{
                    margin: "0",
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "28px",
                    letterSpacing: "-0.03em",
                  }}
                >
                  {"Build"}
                </h3>
              </div>{" "}
              <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#5A6178" }}>
                {"Fast and readable on every phone, tablet and laptop, and usable for everyone."}
              </p>{" "}
            </div>
            <div
              className="card reveal"
              style={{
                background: "#FFFFFF",
                border: "1px solid #E4E8F1",
                borderRadius: "24px",
                padding: "22px",
                display: "flex",
                flexDirection: "column",
                gap: "18px",
              }}
            >
              {" "}
              <div
                style={{
                  minHeight: "170px",
                  background: "#F5F7FB",
                  border: "1px solid #E4E8F1",
                  borderRadius: "16px",
                  padding: "16px",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                }}
              >
                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      background: "#FFFFFF",
                      border: "1px solid #E4E8F1",
                      borderRadius: "10px",
                      padding: "8px 10px",
                      fontSize: "13px",
                    }}
                  >
                    <span className="node" style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#28C840" }} />
                    {"yourbusiness.in"}
                    <span
                      style={{
                        marginLeft: "auto",
                        fontSize: "11px",
                        fontWeight: "600",
                        color: "#0E7A4F",
                        background: "#E6F6EE",
                        borderRadius: "999px",
                        padding: "3px 8px",
                      }}
                    >
                      {"Live"}
                    </span>
                  </div>
                  <div style={{ height: "6px", borderRadius: "3px", background: "#E4E8F1", overflow: "hidden" }}>
                    <div className="fill" style={{ height: "100%", background: "#1F4FE0", borderRadius: "3px" }} />
                  </div>
                  <span style={{ fontSize: "12px", color: "#5A6178" }}>{"Domain, SSL, analytics and Search Console connected"}</span>
                </div>
              </div>{" "}
              <div style={{ display: "flex", alignItems: "baseline", gap: "12px" }}>
                <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "13px", color: "#1F4FE0" }}>{"04"}</span>
                <h3
                  style={{
                    margin: "0",
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "28px",
                    letterSpacing: "-0.03em",
                  }}
                >
                  {"Launch"}
                </h3>
              </div>{" "}
              <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#5A6178" }}>
                {"We put it live, check everything works, and show you how to run it."}
              </p>{" "}
            </div>
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <section style={{ padding: "clamp(54px, 9.38vw, 120px) 24px 0" }}>
        {" "}
        <div
          style={{
            maxWidth: "1392px",
            margin: "0 auto",
            borderRadius: "40px",
            background: "linear-gradient(180deg, #EEF2FE 0%, #F5F7FB 100%)",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {" "}
          <div
            style={{
              position: "relative",
              maxWidth: "1240px",
              margin: "0 auto",
              padding: "clamp(56px, 7vw, 88px) clamp(20px, 4vw, 48px)",
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
              gap: "44px",
            }}
          >
            {" "}
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "24px" }}>
              {" "}
              <div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "700px" }}>
                {" "}
                <span
                  style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "13px", letterSpacing: "0.14em", color: "#1F4FE0" }}
                >
                  {"WORDPRESS · SHOPIFY · CUSTOM"}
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
                  {"The right platform for how you sell."}
                </h2>{" "}
              </div>{" "}
              <p style={{ margin: "0", maxWidth: "340px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"We’ll recommend one on our first call. Here’s how they compare side by side."}
              </p>{" "}
            </div>{" "}
            <div className="plat-scroll" style={{ overflowX: "auto", margin: "-12px", padding: "12px" }}>
              {" "}
              <div className="plat-row" style={{ display: "flex", gap: "12px", minWidth: "940px", alignItems: "flex-start" }}>
                {" "}
                <div className="plat-labels" style={{ flex: "0 0 150px" }}>
                  <div style={{ height: "92px", boxSizing: "border-box", display: "flex", alignItems: "center" }}>
                    <span style={{ fontSize: "14px", fontWeight: "500", color: "#5A6178" }} />
                  </div>
                  <div
                    style={{
                      height: "96px",
                      boxSizing: "border-box",
                      display: "flex",
                      alignItems: "center",
                      borderTop: "1px solid #E4E8F1",
                    }}
                  >
                    <span style={{ fontSize: "14px", fontWeight: "500", color: "#5A6178" }}>{"Best for"}</span>
                  </div>
                  <div
                    style={{
                      height: "52px",
                      boxSizing: "border-box",
                      display: "flex",
                      alignItems: "center",
                      borderTop: "1px solid #E4E8F1",
                    }}
                  >
                    <span style={{ fontSize: "14px", fontWeight: "500", color: "#5A6178" }}>{"Edit it yourself"}</span>
                  </div>
                  <div
                    style={{
                      height: "52px",
                      boxSizing: "border-box",
                      display: "flex",
                      alignItems: "center",
                      borderTop: "1px solid #E4E8F1",
                    }}
                  >
                    <span style={{ fontSize: "14px", fontWeight: "500", color: "#5A6178" }}>{"Sell online"}</span>
                  </div>
                  <div
                    style={{
                      height: "52px",
                      boxSizing: "border-box",
                      display: "flex",
                      alignItems: "center",
                      borderTop: "1px solid #E4E8F1",
                    }}
                  >
                    <span style={{ fontSize: "14px", fontWeight: "500", color: "#5A6178" }}>{"Custom features"}</span>
                  </div>
                  <div
                    style={{
                      height: "168px",
                      boxSizing: "border-box",
                      display: "flex",
                      alignItems: "center",
                      borderTop: "1px solid #E4E8F1",
                    }}
                  >
                    <span style={{ fontSize: "14px", fontWeight: "500", color: "#5A6178" }}>{"What you get"}</span>
                  </div>
                  <div
                    style={{
                      height: "60px",
                      boxSizing: "border-box",
                      display: "flex",
                      alignItems: "center",
                      borderTop: "1px solid #E4E8F1",
                    }}
                  >
                    <span style={{ fontSize: "14px", fontWeight: "500", color: "#5A6178" }}>{"Popular with"}</span>
                  </div>
                  <div style={{ height: "72px", boxSizing: "border-box", display: "flex", alignItems: "center" }}>
                    <span style={{ fontSize: "14px", fontWeight: "500", color: "#5A6178" }} />
                  </div>
                </div>{" "}
                <button
                  className="plat-c"
                  type="button"
                  onClick={v.plat0}
                  onMouseEnter={v.plat0}
                  aria-pressed={v.pOn0}
                  style={{
                    flex: "1 1 0",
                    minWidth: "0",
                    textAlign: "left",
                    font: "inherit",
                    color: "inherit",
                    cursor: "pointer",
                    padding: "0",
                    borderRadius: "24px",
                    background: v.pcBg0,
                    border: `1px solid ${v.pcLine0}`,
                    boxShadow: v.pcSh0,
                    transform: `translateY(${v.pcY0}px)`,
                    transition: "transform .45s cubic-bezier(.2,.7,.2,1), background .3s, border-color .3s, box-shadow .45s",
                  }}
                >
                  <div style={{ height: "92px", boxSizing: "border-box", display: "flex", alignItems: "center", padding: "0 22px" }}>
                    <span style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      <span
                        style={{
                          width: "40px",
                          height: "40px",
                          borderRadius: "12px",
                          background: v.pcIb0,
                          color: v.pcIf0,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          transition: "background .3s, color .3s",
                        }}
                      >
                        <svg
                          viewBox="0 0 24 24"
                          width="20"
                          height="20"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M12 20h9" />
                          <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" />
                        </svg>
                      </span>
                      <span
                        style={{
                          fontFamily: "var(--font-inter-tight), sans-serif",
                          fontWeight: "600",
                          fontSize: "24px",
                          letterSpacing: "-0.025em",
                          color: "#0A0D1A",
                        }}
                      >
                        {"WordPress"}
                      </span>
                    </span>
                  </div>
                  <div
                    style={{
                      height: "96px",
                      boxSizing: "border-box",
                      display: "flex",
                      alignItems: "center",
                      padding: "0 22px",
                      borderTop: "1px solid #E4E8F1",
                    }}
                  >
                    <span style={{ fontSize: "14px", lineHeight: "1.5", color: "#5A6178" }}>
                      {"Best for service businesses, clinics, schools and firms that edit pages themselves."}
                    </span>
                  </div>
                  <div
                    style={{
                      height: "52px",
                      boxSizing: "border-box",
                      display: "flex",
                      alignItems: "center",
                      padding: "0 22px",
                      borderTop: "1px solid #E4E8F1",
                    }}
                  >
                    <span role="img" aria-label="3 out of 3" style={{ display: "flex", gap: "6px" }}>
                      <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#1F4FE0" }} />
                      <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#1F4FE0" }} />
                      <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#1F4FE0" }} />
                    </span>
                  </div>
                  <div
                    style={{
                      height: "52px",
                      boxSizing: "border-box",
                      display: "flex",
                      alignItems: "center",
                      padding: "0 22px",
                      borderTop: "1px solid #E4E8F1",
                    }}
                  >
                    <span role="img" aria-label="2 out of 3" style={{ display: "flex", gap: "6px" }}>
                      <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#1F4FE0" }} />
                      <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#1F4FE0" }} />
                      <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#D5DCEB" }} />
                    </span>
                  </div>
                  <div
                    style={{
                      height: "52px",
                      boxSizing: "border-box",
                      display: "flex",
                      alignItems: "center",
                      padding: "0 22px",
                      borderTop: "1px solid #E4E8F1",
                    }}
                  >
                    <span role="img" aria-label="2 out of 3" style={{ display: "flex", gap: "6px" }}>
                      <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#1F4FE0" }} />
                      <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#1F4FE0" }} />
                      <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#D5DCEB" }} />
                    </span>
                  </div>
                  <div
                    style={{
                      height: "168px",
                      boxSizing: "border-box",
                      display: "flex",
                      alignItems: "center",
                      padding: "0 22px",
                      borderTop: "1px solid #E4E8F1",
                    }}
                  >
                    <ul style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "8px" }}>
                      <li
                        style={{
                          display: "flex",
                          gap: "8px",
                          alignItems: "flex-start",
                          fontSize: "14px",
                          lineHeight: "1.45",
                          color: "#0A0D1A",
                        }}
                      >
                        <svg
                          viewBox="0 0 24 24"
                          width="16"
                          height="16"
                          fill="none"
                          stroke="#1F4FE0"
                          strokeWidth="2.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                          style={{ flex: "none", marginTop: "2px" }}
                        >
                          <path d="M5 12l5 5 9-10" />
                        </svg>
                        {"Easy editor your team can use"}
                      </li>
                      <li
                        style={{
                          display: "flex",
                          gap: "8px",
                          alignItems: "flex-start",
                          fontSize: "14px",
                          lineHeight: "1.45",
                          color: "#0A0D1A",
                        }}
                      >
                        <svg
                          viewBox="0 0 24 24"
                          width="16"
                          height="16"
                          fill="none"
                          stroke="#1F4FE0"
                          strokeWidth="2.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                          style={{ flex: "none", marginTop: "2px" }}
                        >
                          <path d="M5 12l5 5 9-10" />
                        </svg>
                        {"Blog and SEO plugins set up"}
                      </li>
                      <li
                        style={{
                          display: "flex",
                          gap: "8px",
                          alignItems: "flex-start",
                          fontSize: "14px",
                          lineHeight: "1.45",
                          color: "#0A0D1A",
                        }}
                      >
                        <svg
                          viewBox="0 0 24 24"
                          width="16"
                          height="16"
                          fill="none"
                          stroke="#1F4FE0"
                          strokeWidth="2.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                          style={{ flex: "none", marginTop: "2px" }}
                        >
                          <path d="M5 12l5 5 9-10" />
                        </svg>
                        {"Contact forms and WhatsApp"}
                      </li>
                      <li
                        style={{
                          display: "flex",
                          gap: "8px",
                          alignItems: "flex-start",
                          fontSize: "14px",
                          lineHeight: "1.45",
                          color: "#0A0D1A",
                        }}
                      >
                        <svg
                          viewBox="0 0 24 24"
                          width="16"
                          height="16"
                          fill="none"
                          stroke="#1F4FE0"
                          strokeWidth="2.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                          style={{ flex: "none", marginTop: "2px" }}
                        >
                          <path d="M5 12l5 5 9-10" />
                        </svg>
                        {"Fast, secure hosting"}
                      </li>
                    </ul>
                  </div>
                  <div
                    style={{
                      height: "60px",
                      boxSizing: "border-box",
                      display: "flex",
                      alignItems: "center",
                      padding: "0 22px",
                      borderTop: "1px solid #E4E8F1",
                    }}
                  >
                    <span style={{ fontSize: "14px", fontWeight: "500", color: "#0A0D1A" }}>{"Clinics · Schools · Real estate"}</span>
                  </div>
                  <div style={{ height: "72px", boxSizing: "border-box", display: "flex", alignItems: "center", padding: "0 22px" }}>
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "8px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: v.pcCf0,
                        background: v.pcCb0,
                        border: `1px solid ${v.pcCl0}`,
                        borderRadius: "999px",
                        padding: "9px 16px",
                        transition: "background .3s, color .3s",
                      }}
                    >
                      {v.pcCt0}
                    </span>
                  </div>
                </button>
                <button
                  className="plat-c"
                  type="button"
                  onClick={v.plat1}
                  onMouseEnter={v.plat1}
                  aria-pressed={v.pOn1}
                  style={{
                    flex: "1 1 0",
                    minWidth: "0",
                    textAlign: "left",
                    font: "inherit",
                    color: "inherit",
                    cursor: "pointer",
                    padding: "0",
                    borderRadius: "24px",
                    background: v.pcBg1,
                    border: `1px solid ${v.pcLine1}`,
                    boxShadow: v.pcSh1,
                    transform: `translateY(${v.pcY1}px)`,
                    transition: "transform .45s cubic-bezier(.2,.7,.2,1), background .3s, border-color .3s, box-shadow .45s",
                  }}
                >
                  <div style={{ height: "92px", boxSizing: "border-box", display: "flex", alignItems: "center", padding: "0 22px" }}>
                    <span style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      <span
                        style={{
                          width: "40px",
                          height: "40px",
                          borderRadius: "12px",
                          background: v.pcIb1,
                          color: v.pcIf1,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          transition: "background .3s, color .3s",
                        }}
                      >
                        <svg
                          viewBox="0 0 24 24"
                          width="20"
                          height="20"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M6 7h12l1 13H5z" />
                          <path d="M9 7V5a3 3 0 0 1 6 0v2" />
                        </svg>
                      </span>
                      <span
                        style={{
                          fontFamily: "var(--font-inter-tight), sans-serif",
                          fontWeight: "600",
                          fontSize: "24px",
                          letterSpacing: "-0.025em",
                          color: "#0A0D1A",
                        }}
                      >
                        {"Shopify"}
                      </span>
                    </span>
                  </div>
                  <div
                    style={{
                      height: "96px",
                      boxSizing: "border-box",
                      display: "flex",
                      alignItems: "center",
                      padding: "0 22px",
                      borderTop: "1px solid #E4E8F1",
                    }}
                  >
                    <span style={{ fontSize: "14px", lineHeight: "1.5", color: "#5A6178" }}>
                      {"Best for brands selling online, with payments, shipping and stock in one place."}
                    </span>
                  </div>
                  <div
                    style={{
                      height: "52px",
                      boxSizing: "border-box",
                      display: "flex",
                      alignItems: "center",
                      padding: "0 22px",
                      borderTop: "1px solid #E4E8F1",
                    }}
                  >
                    <span role="img" aria-label="3 out of 3" style={{ display: "flex", gap: "6px" }}>
                      <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#1F4FE0" }} />
                      <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#1F4FE0" }} />
                      <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#1F4FE0" }} />
                    </span>
                  </div>
                  <div
                    style={{
                      height: "52px",
                      boxSizing: "border-box",
                      display: "flex",
                      alignItems: "center",
                      padding: "0 22px",
                      borderTop: "1px solid #E4E8F1",
                    }}
                  >
                    <span role="img" aria-label="3 out of 3" style={{ display: "flex", gap: "6px" }}>
                      <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#1F4FE0" }} />
                      <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#1F4FE0" }} />
                      <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#1F4FE0" }} />
                    </span>
                  </div>
                  <div
                    style={{
                      height: "52px",
                      boxSizing: "border-box",
                      display: "flex",
                      alignItems: "center",
                      padding: "0 22px",
                      borderTop: "1px solid #E4E8F1",
                    }}
                  >
                    <span role="img" aria-label="1 out of 3" style={{ display: "flex", gap: "6px" }}>
                      <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#1F4FE0" }} />
                      <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#D5DCEB" }} />
                      <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#D5DCEB" }} />
                    </span>
                  </div>
                  <div
                    style={{
                      height: "168px",
                      boxSizing: "border-box",
                      display: "flex",
                      alignItems: "center",
                      padding: "0 22px",
                      borderTop: "1px solid #E4E8F1",
                    }}
                  >
                    <ul style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "8px" }}>
                      <li
                        style={{
                          display: "flex",
                          gap: "8px",
                          alignItems: "flex-start",
                          fontSize: "14px",
                          lineHeight: "1.45",
                          color: "#0A0D1A",
                        }}
                      >
                        <svg
                          viewBox="0 0 24 24"
                          width="16"
                          height="16"
                          fill="none"
                          stroke="#1F4FE0"
                          strokeWidth="2.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                          style={{ flex: "none", marginTop: "2px" }}
                        >
                          <path d="M5 12l5 5 9-10" />
                        </svg>
                        {"Custom storefront design"}
                      </li>
                      <li
                        style={{
                          display: "flex",
                          gap: "8px",
                          alignItems: "flex-start",
                          fontSize: "14px",
                          lineHeight: "1.45",
                          color: "#0A0D1A",
                        }}
                      >
                        <svg
                          viewBox="0 0 24 24"
                          width="16"
                          height="16"
                          fill="none"
                          stroke="#1F4FE0"
                          strokeWidth="2.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                          style={{ flex: "none", marginTop: "2px" }}
                        >
                          <path d="M5 12l5 5 9-10" />
                        </svg>
                        {"UPI, cards and COD"}
                      </li>
                      <li
                        style={{
                          display: "flex",
                          gap: "8px",
                          alignItems: "flex-start",
                          fontSize: "14px",
                          lineHeight: "1.45",
                          color: "#0A0D1A",
                        }}
                      >
                        <svg
                          viewBox="0 0 24 24"
                          width="16"
                          height="16"
                          fill="none"
                          stroke="#1F4FE0"
                          strokeWidth="2.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                          style={{ flex: "none", marginTop: "2px" }}
                        >
                          <path d="M5 12l5 5 9-10" />
                        </svg>
                        {"Shiprocket and courier setup"}
                      </li>
                      <li
                        style={{
                          display: "flex",
                          gap: "8px",
                          alignItems: "flex-start",
                          fontSize: "14px",
                          lineHeight: "1.45",
                          color: "#0A0D1A",
                        }}
                      >
                        <svg
                          viewBox="0 0 24 24"
                          width="16"
                          height="16"
                          fill="none"
                          stroke="#1F4FE0"
                          strokeWidth="2.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                          style={{ flex: "none", marginTop: "2px" }}
                        >
                          <path d="M5 12l5 5 9-10" />
                        </svg>
                        {"Product and offer pages"}
                      </li>
                    </ul>
                  </div>
                  <div
                    style={{
                      height: "60px",
                      boxSizing: "border-box",
                      display: "flex",
                      alignItems: "center",
                      padding: "0 22px",
                      borderTop: "1px solid #E4E8F1",
                    }}
                  >
                    <span style={{ fontSize: "14px", fontWeight: "500", color: "#0A0D1A" }}>{"Fashion · D2C · Food"}</span>
                  </div>
                  <div style={{ height: "72px", boxSizing: "border-box", display: "flex", alignItems: "center", padding: "0 22px" }}>
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "8px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: v.pcCf1,
                        background: v.pcCb1,
                        border: `1px solid ${v.pcCl1}`,
                        borderRadius: "999px",
                        padding: "9px 16px",
                        transition: "background .3s, color .3s",
                      }}
                    >
                      {v.pcCt1}
                    </span>
                  </div>
                </button>
                <button
                  className="plat-c"
                  type="button"
                  onClick={v.plat2}
                  onMouseEnter={v.plat2}
                  aria-pressed={v.pOn2}
                  style={{
                    flex: "1 1 0",
                    minWidth: "0",
                    textAlign: "left",
                    font: "inherit",
                    color: "inherit",
                    cursor: "pointer",
                    padding: "0",
                    borderRadius: "24px",
                    background: v.pcBg2,
                    border: `1px solid ${v.pcLine2}`,
                    boxShadow: v.pcSh2,
                    transform: `translateY(${v.pcY2}px)`,
                    transition: "transform .45s cubic-bezier(.2,.7,.2,1), background .3s, border-color .3s, box-shadow .45s",
                  }}
                >
                  <div style={{ height: "92px", boxSizing: "border-box", display: "flex", alignItems: "center", padding: "0 22px" }}>
                    <span style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      <span
                        style={{
                          width: "40px",
                          height: "40px",
                          borderRadius: "12px",
                          background: v.pcIb2,
                          color: v.pcIf2,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          transition: "background .3s, color .3s",
                        }}
                      >
                        <svg
                          viewBox="0 0 24 24"
                          width="20"
                          height="20"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M8 8l-4 4 4 4" />
                          <path d="M16 8l4 4-4 4" />
                          <path d="M13.5 5l-3 14" />
                        </svg>
                      </span>
                      <span
                        style={{
                          fontFamily: "var(--font-inter-tight), sans-serif",
                          fontWeight: "600",
                          fontSize: "24px",
                          letterSpacing: "-0.025em",
                          color: "#0A0D1A",
                        }}
                      >
                        {"Custom build"}
                      </span>
                    </span>
                  </div>
                  <div
                    style={{
                      height: "96px",
                      boxSizing: "border-box",
                      display: "flex",
                      alignItems: "center",
                      padding: "0 22px",
                      borderTop: "1px solid #E4E8F1",
                    }}
                  >
                    <span style={{ fontSize: "14px", lineHeight: "1.5", color: "#5A6178" }}>
                      {"Best for portals, dashboards and anything with logins, bookings or your own data."}
                    </span>
                  </div>
                  <div
                    style={{
                      height: "52px",
                      boxSizing: "border-box",
                      display: "flex",
                      alignItems: "center",
                      padding: "0 22px",
                      borderTop: "1px solid #E4E8F1",
                    }}
                  >
                    <span role="img" aria-label="2 out of 3" style={{ display: "flex", gap: "6px" }}>
                      <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#1F4FE0" }} />
                      <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#1F4FE0" }} />
                      <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#D5DCEB" }} />
                    </span>
                  </div>
                  <div
                    style={{
                      height: "52px",
                      boxSizing: "border-box",
                      display: "flex",
                      alignItems: "center",
                      padding: "0 22px",
                      borderTop: "1px solid #E4E8F1",
                    }}
                  >
                    <span role="img" aria-label="3 out of 3" style={{ display: "flex", gap: "6px" }}>
                      <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#1F4FE0" }} />
                      <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#1F4FE0" }} />
                      <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#1F4FE0" }} />
                    </span>
                  </div>
                  <div
                    style={{
                      height: "52px",
                      boxSizing: "border-box",
                      display: "flex",
                      alignItems: "center",
                      padding: "0 22px",
                      borderTop: "1px solid #E4E8F1",
                    }}
                  >
                    <span role="img" aria-label="3 out of 3" style={{ display: "flex", gap: "6px" }}>
                      <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#1F4FE0" }} />
                      <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#1F4FE0" }} />
                      <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#1F4FE0" }} />
                    </span>
                  </div>
                  <div
                    style={{
                      height: "168px",
                      boxSizing: "border-box",
                      display: "flex",
                      alignItems: "center",
                      padding: "0 22px",
                      borderTop: "1px solid #E4E8F1",
                    }}
                  >
                    <ul style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "8px" }}>
                      <li
                        style={{
                          display: "flex",
                          gap: "8px",
                          alignItems: "flex-start",
                          fontSize: "14px",
                          lineHeight: "1.45",
                          color: "#0A0D1A",
                        }}
                      >
                        <svg
                          viewBox="0 0 24 24"
                          width="16"
                          height="16"
                          fill="none"
                          stroke="#1F4FE0"
                          strokeWidth="2.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                          style={{ flex: "none", marginTop: "2px" }}
                        >
                          <path d="M5 12l5 5 9-10" />
                        </svg>
                        {"Next.js and React"}
                      </li>
                      <li
                        style={{
                          display: "flex",
                          gap: "8px",
                          alignItems: "flex-start",
                          fontSize: "14px",
                          lineHeight: "1.45",
                          color: "#0A0D1A",
                        }}
                      >
                        <svg
                          viewBox="0 0 24 24"
                          width="16"
                          height="16"
                          fill="none"
                          stroke="#1F4FE0"
                          strokeWidth="2.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                          style={{ flex: "none", marginTop: "2px" }}
                        >
                          <path d="M5 12l5 5 9-10" />
                        </svg>
                        {"Logins, bookings and payments"}
                      </li>
                      <li
                        style={{
                          display: "flex",
                          gap: "8px",
                          alignItems: "flex-start",
                          fontSize: "14px",
                          lineHeight: "1.45",
                          color: "#0A0D1A",
                        }}
                      >
                        <svg
                          viewBox="0 0 24 24"
                          width="16"
                          height="16"
                          fill="none"
                          stroke="#1F4FE0"
                          strokeWidth="2.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                          style={{ flex: "none", marginTop: "2px" }}
                        >
                          <path d="M5 12l5 5 9-10" />
                        </svg>
                        {"CRM and ERP connections"}
                      </li>
                      <li
                        style={{
                          display: "flex",
                          gap: "8px",
                          alignItems: "flex-start",
                          fontSize: "14px",
                          lineHeight: "1.45",
                          color: "#0A0D1A",
                        }}
                      >
                        <svg
                          viewBox="0 0 24 24"
                          width="16"
                          height="16"
                          fill="none"
                          stroke="#1F4FE0"
                          strokeWidth="2.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                          style={{ flex: "none", marginTop: "2px" }}
                        >
                          <path d="M5 12l5 5 9-10" />
                        </svg>
                        {"Scales with your business"}
                      </li>
                    </ul>
                  </div>
                  <div
                    style={{
                      height: "60px",
                      boxSizing: "border-box",
                      display: "flex",
                      alignItems: "center",
                      padding: "0 22px",
                      borderTop: "1px solid #E4E8F1",
                    }}
                  >
                    <span style={{ fontSize: "14px", fontWeight: "500", color: "#0A0D1A" }}>{"Startups · SaaS · Logistics"}</span>
                  </div>
                  <div style={{ height: "72px", boxSizing: "border-box", display: "flex", alignItems: "center", padding: "0 22px" }}>
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "8px",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: v.pcCf2,
                        background: v.pcCb2,
                        border: `1px solid ${v.pcCl2}`,
                        borderRadius: "999px",
                        padding: "9px 16px",
                        transition: "background .3s, color .3s",
                      }}
                    >
                      {v.pcCt2}
                    </span>
                  </div>
                </button>{" "}
              </div>{" "}
            </div>{" "}
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "14px" }}>
              {" "}
              <span style={{ fontSize: "15px", color: "#5A6178" }}>
                {"Not sure which fits? We’ll pick the right one with you on a free 30-minute call."}
              </span>{" "}
              <Link
                href="/contact"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  background: "#0A0D1A",
                  color: "#FFFFFF",
                  textDecoration: "none",
                  fontWeight: "600",
                  fontSize: "15px",
                  padding: "12px 20px",
                  borderRadius: "999px",
                }}
              >
                {"Book a call "}
                <span aria-hidden="true">{"→"}</span>
              </Link>{" "}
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
          display: "flex",
          flexDirection: "column",
          gap: "40px",
        }}
      >
        {" "}
        <div className="reveal" style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "760px" }}>
          <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "13px", letterSpacing: "0.14em", color: "#1F4FE0" }}>
            {"INCLUDED WITH EVERY SITE"}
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
            {"Every site comes with this, and more."}
          </h2>
          <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.6", color: "#5A6178" }}>
            {"You’re paying for the result, not the hours. We learn what your business needs, then quote the site to fit it."}
          </p>
        </div>{" "}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gridAutoFlow: "dense", gap: "16px" }}>
          <div
            className="card reveal"
            style={{
              gridColumn: "span 1",
              background: "#FFFFFF",
              border: "1px solid #E4E8F1",
              borderRadius: "24px",
              padding: "26px",
              display: "flex",
              flexDirection: "column",
              gap: "14px",
              minHeight: "240px",
              boxSizing: "border-box",
              color: "#0A0D1A",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-inter-tight), sans-serif",
                fontWeight: "600",
                fontSize: "96px",
                letterSpacing: "-0.05em",
                lineHeight: "0.9",
                background: "linear-gradient(120deg, #0A0D1A 30%, #1F4FE0)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              {"Aa"}
            </span>
            <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: "4px" }}>
              <h3
                style={{
                  margin: "0",
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: "600",
                  fontSize: "22px",
                  letterSpacing: "-0.02em",
                }}
              >
                {"Custom design"}
              </h3>
              <span style={{ fontSize: "15px", lineHeight: "1.5", color: "#5A6178" }}>{"Made for your business. No templates."}</span>
            </div>
          </div>
          <div
            className="card reveal"
            style={{
              gridColumn: "span 2",
              background: "#FFFFFF",
              border: "1px solid #E4E8F1",
              borderRadius: "24px",
              padding: "26px",
              display: "flex",
              flexDirection: "column",
              gap: "14px",
              minHeight: "240px",
              boxSizing: "border-box",
              color: "#0A0D1A",
            }}
          >
            <div
              style={{
                height: "1.15em",
                overflow: "hidden",
                fontFamily: "var(--font-inter-tight), sans-serif",
                fontWeight: "600",
                fontSize: "64px",
                letterSpacing: "-0.04em",
                lineHeight: "1.15",
              }}
            >
              <div className="words" style={{ display: "flex", flexDirection: "column" }}>
                <span>{"Hello."}</span>
                <span lang="hi">{"नमस्ते."}</span>
                <span>{"Welcome."}</span>
                <span>{"Hello."}</span>
              </div>
            </div>
            <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: "4px" }}>
              <h3
                style={{
                  margin: "0",
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: "600",
                  fontSize: "22px",
                  letterSpacing: "-0.02em",
                }}
              >
                {"Type that moves"}
              </h3>
              <span style={{ fontSize: "15px", lineHeight: "1.5", color: "#5A6178" }}>
                {"Headlines and sections that come alive as you scroll."}
              </span>
            </div>
          </div>
          <div
            className="card reveal"
            style={{
              gridColumn: "span 1",
              background: "#FFFFFF",
              border: "1px solid #E4E8F1",
              borderRadius: "24px",
              padding: "26px",
              display: "flex",
              flexDirection: "column",
              gap: "14px",
              minHeight: "240px",
              boxSizing: "border-box",
              color: "#0A0D1A",
            }}
          >
            <div style={{ flex: "1", display: "flex", alignItems: "flex-end", justifyContent: "center", gap: "10px", minHeight: "110px" }}>
              <span
                style={{
                  width: "120px",
                  height: "78px",
                  border: "5px solid #0A0D1A",
                  borderRadius: "10px",
                  background: "linear-gradient(#1F4FE0 0 24%, #FFFFFF 24%)",
                }}
              />
              <span
                style={{
                  width: "62px",
                  height: "84px",
                  border: "5px solid #0A0D1A",
                  borderRadius: "10px",
                  background: "linear-gradient(#1F4FE0 0 24%, #FFFFFF 24%)",
                }}
              />
              <span
                style={{
                  width: "36px",
                  height: "66px",
                  border: "4px solid #0A0D1A",
                  borderRadius: "9px",
                  background: "linear-gradient(#1F4FE0 0 24%, #FFFFFF 24%)",
                }}
              />
            </div>
            <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: "4px" }}>
              <h3
                style={{
                  margin: "0",
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: "600",
                  fontSize: "22px",
                  letterSpacing: "-0.02em",
                }}
              >
                {"Works on every screen"}
              </h3>
              <span style={{ fontSize: "15px", lineHeight: "1.5", color: "#5A6178" }}>{"Phone, tablet and laptop."}</span>
            </div>
          </div>
          <div
            className="card reveal"
            style={{
              gridColumn: "span 1",
              background: "#FFFFFF",
              border: "1px solid #E4E8F1",
              borderRadius: "24px",
              padding: "26px",
              display: "flex",
              flexDirection: "column",
              gap: "14px",
              minHeight: "240px",
              boxSizing: "border-box",
              color: "#0A0D1A",
            }}
          >
            <div aria-hidden="true" style={{ flex: "1", minHeight: "100px", display: "flex", alignItems: "flex-end", gap: "6px" }}>
              <span
                className="bar"
                style={{ flex: "1", height: "30%", borderRadius: "5px 5px 2px 2px", background: "#C9D5FF", animationDelay: "0.00s" }}
              />
              <span
                className="bar"
                style={{ flex: "1", height: "44%", borderRadius: "5px 5px 2px 2px", background: "#C9D5FF", animationDelay: "0.08s" }}
              />
              <span
                className="bar"
                style={{ flex: "1", height: "38%", borderRadius: "5px 5px 2px 2px", background: "#C9D5FF", animationDelay: "0.16s" }}
              />
              <span
                className="bar"
                style={{ flex: "1", height: "56%", borderRadius: "5px 5px 2px 2px", background: "#C9D5FF", animationDelay: "0.24s" }}
              />
              <span
                className="bar"
                style={{ flex: "1", height: "50%", borderRadius: "5px 5px 2px 2px", background: "#C9D5FF", animationDelay: "0.32s" }}
              />
              <span
                className="bar"
                style={{ flex: "1", height: "68%", borderRadius: "5px 5px 2px 2px", background: "#1F4FE0", animationDelay: "0.40s" }}
              />
              <span
                className="bar"
                style={{ flex: "1", height: "74%", borderRadius: "5px 5px 2px 2px", background: "#1F4FE0", animationDelay: "0.48s" }}
              />
              <span
                className="bar"
                style={{ flex: "1", height: "90%", borderRadius: "5px 5px 2px 2px", background: "#1F4FE0", animationDelay: "0.56s" }}
              />
            </div>
            <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: "4px" }}>
              <h3
                style={{
                  margin: "0",
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: "600",
                  fontSize: "22px",
                  letterSpacing: "-0.02em",
                }}
              >
                {"Analytics"}
              </h3>
              <span style={{ fontSize: "15px", lineHeight: "1.5", color: "#5A6178" }}>
                {"See who visits, from where, and what they do."}
              </span>
            </div>
          </div>
          <div
            className="card reveal"
            style={{
              gridColumn: "span 2",
              background: "#FFFFFF",
              border: "1px solid #E4E8F1",
              borderRadius: "24px",
              padding: "26px",
              display: "flex",
              flexDirection: "column",
              gap: "14px",
              minHeight: "240px",
              boxSizing: "border-box",
              color: "#0A0D1A",
            }}
          >
            <div style={{ position: "relative", flex: "1", minHeight: "120px" }}>
              {" "}
              <div
                style={{
                  background: "#F5F7FB",
                  border: "1px solid #E4E8F1",
                  borderRadius: "14px",
                  padding: "12px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "8px",
                  width: "62%",
                }}
              >
                <span style={{ height: "22px", borderRadius: "8px", background: "#FFFFFF", border: "1px solid #E4E8F1" }} />
                <span style={{ height: "22px", borderRadius: "8px", background: "#FFFFFF", border: "1px solid #E4E8F1" }} />
                <span style={{ height: "24px", borderRadius: "999px", background: "#1F4FE0" }} />
              </div>{" "}
              <div
                className="note"
                style={{
                  position: "absolute",
                  right: "0",
                  top: "8px",
                  width: "58%",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  borderRadius: "14px",
                  padding: "10px 12px",
                  boxShadow: "0 14px 30px rgba(10,13,26,0.12)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "3px",
                }}
              >
                <span style={{ display: "flex", justifyContent: "space-between", fontSize: "11px", color: "#5A6178" }}>
                  <strong style={{ color: "#0E7A4F" }}>{"WhatsApp"}</strong>
                  {"now"}
                </span>
                <strong style={{ fontSize: "13px" }}>{"New enquiry from your website"}</strong>
                <span style={{ fontSize: "12px", color: "#5A6178" }}>{"“Need a quote for 3 BHK interiors…”"}</span>
              </div>{" "}
              <div
                className="note"
                style={{
                  position: "absolute",
                  right: "0",
                  top: "74px",
                  width: "58%",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  borderRadius: "14px",
                  padding: "10px 12px",
                  boxShadow: "0 14px 30px rgba(10,13,26,0.12)",
                  animationDelay: ".6s",
                  display: "flex",
                  flexDirection: "column",
                  gap: "3px",
                }}
              >
                <span style={{ display: "flex", justifyContent: "space-between", fontSize: "11px", color: "#5A6178" }}>
                  <strong style={{ color: "#1F4FE0" }}>{"Inbox"}</strong>
                  {"now"}
                </span>
                <strong style={{ fontSize: "13px" }}>{"New lead: Sharma Dental"}</strong>
              </div>{" "}
            </div>
            <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: "4px" }}>
              <h3
                style={{
                  margin: "0",
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: "600",
                  fontSize: "22px",
                  letterSpacing: "-0.02em",
                }}
              >
                {"Leads to WhatsApp and inbox"}
              </h3>
              <span style={{ fontSize: "15px", lineHeight: "1.5", color: "#5A6178" }}>{"Every enquiry reaches you in seconds."}</span>
            </div>
          </div>
          <div
            className="card reveal"
            style={{
              gridColumn: "span 1",
              background: "#FFFFFF",
              border: "1px solid #E4E8F1",
              borderRadius: "24px",
              padding: "26px",
              display: "flex",
              flexDirection: "column",
              gap: "14px",
              minHeight: "240px",
              boxSizing: "border-box",
              color: "#0A0D1A",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <span
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  fontSize: "14px",
                  background: "#F5F7FB",
                  border: "1px solid #E4E8F1",
                  borderRadius: "10px",
                  padding: "9px 12px",
                }}
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#1F4FE0" strokeWidth="2" aria-hidden="true">
                  <path d="M6 3h9l3 3v15H6z" />
                </svg>
                {"Privacy policy"}
              </span>
              <span
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  fontSize: "14px",
                  background: "#F5F7FB",
                  border: "1px solid #E4E8F1",
                  borderRadius: "10px",
                  padding: "9px 12px",
                }}
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#1F4FE0" strokeWidth="2" aria-hidden="true">
                  <path d="M6 3h9l3 3v15H6z" />
                </svg>
                {"Terms of use"}
              </span>
              <span
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  fontSize: "14px",
                  background: "#F5F7FB",
                  border: "1px solid #E4E8F1",
                  borderRadius: "10px",
                  padding: "9px 12px",
                }}
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#1F4FE0" strokeWidth="2" aria-hidden="true">
                  <path d="M6 3h9l3 3v15H6z" />
                </svg>
                {"Refund policy"}
              </span>
            </div>
            <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: "4px" }}>
              <h3
                style={{
                  margin: "0",
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: "600",
                  fontSize: "22px",
                  letterSpacing: "-0.02em",
                }}
              >
                {"Legal pages"}
              </h3>
              <span style={{ fontSize: "15px", lineHeight: "1.5", color: "#5A6178" }}>
                {"Privacy, terms and refunds, ready for Razorpay checks."}
              </span>
            </div>
          </div>
          <div
            className="card reveal"
            style={{
              gridColumn: "span 2",
              background: "#0A0F24",
              border: "1px solid #1E2645",
              borderRadius: "24px",
              padding: "26px",
              display: "flex",
              flexDirection: "column",
              gap: "14px",
              minHeight: "240px",
              boxSizing: "border-box",
              color: "#FFFFFF",
            }}
          >
            <span
              className="glitch"
              style={{
                fontFamily: "var(--font-inter-tight), sans-serif",
                fontWeight: "600",
                fontSize: "96px",
                letterSpacing: "-0.05em",
                lineHeight: "0.9",
                color: "#FFFFFF",
                textShadow: "3px 0 #22D3EE, -3px 0 #1F4FE0",
              }}
            >
              {"404"}
            </span>
            <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: "4px" }}>
              <h3
                style={{
                  margin: "0",
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: "600",
                  fontSize: "22px",
                  letterSpacing: "-0.02em",
                }}
              >
                {"A designed 404 page"}
              </h3>
              <span style={{ fontSize: "15px", lineHeight: "1.5", color: "#A3ABCF" }}>{"Even a wrong turn looks right."}</span>
            </div>
          </div>
          <div
            className="card reveal"
            style={{
              gridColumn: "span 2",
              background: "#FFFFFF",
              border: "1px solid #E4E8F1",
              borderRadius: "24px",
              padding: "26px",
              display: "flex",
              flexDirection: "column",
              gap: "14px",
              minHeight: "240px",
              boxSizing: "border-box",
              color: "#0A0D1A",
            }}
          >
            <div style={{ display: "flex", gap: "10px", alignItems: "flex-end" }}>
              <span style={{ fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "600", fontSize: "32px" }}>{"Aa"}</span>
              <span style={{ fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "600", fontSize: "48px" }}>{"Aa"}</span>
              <span
                style={{
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: "600",
                  fontSize: "68px",
                  lineHeight: "0.9",
                  color: "#1F4FE0",
                }}
              >
                {"Aa"}
              </span>
            </div>
            <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: "4px" }}>
              <h3
                style={{
                  margin: "0",
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: "600",
                  fontSize: "22px",
                  letterSpacing: "-0.02em",
                }}
              >
                {"Accessible"}
              </h3>
              <span style={{ fontSize: "15px", lineHeight: "1.5", color: "#5A6178" }}>
                {"Readable contrast, keyboard friendly, screen-reader ready."}
              </span>
            </div>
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
          paddingTop: "clamp(54px, 9.38vw, 120px)",
          display: "flex",
          flexDirection: "column",
          gap: "40px",
        }}
      >
        {" "}
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "20px" }}>
          {" "}
          <div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "720px" }}>
            {" "}
            <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "13px", letterSpacing: "0.14em", color: "#1F4FE0" }}>
              {"INDUSTRIES"}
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
              {"Websites for every kind of business."}
            </h2>{" "}
          </div>{" "}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "360px" }}>
            {" "}
            <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
              {"From Delhi startups to clinics and real-estate firms across India and abroad. Don’t see yours? "}
              <Link href="/contact" style={{ fontWeight: "600" }}>
                {"We’ve probably built it →"}
              </Link>
            </p>{" "}
            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <button
                type="button"
                onClick={v.indPrev}
                aria-label="Previous industry"
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "50%",
                  border: "1px solid #DDE2EC",
                  background: "#FFFFFF",
                  color: "#0A0D1A",
                  fontSize: "18px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {"←"}
              </button>
              <button
                type="button"
                onClick={v.indNext}
                aria-label="Next industry"
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "50%",
                  border: "1px solid #DDE2EC",
                  background: "#FFFFFF",
                  color: "#0A0D1A",
                  fontSize: "18px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {"→"}
              </button>
              <div aria-hidden="true" style={{ display: "flex", gap: "6px" }}>
                {(v.inds || []).map((d: any, i_d: number) => (
                  <Fragment key={i_d}>
                    <span
                      style={{
                        width: `${d.bar}px`,
                        height: "4px",
                        borderRadius: "2px",
                        background: d.barc,
                        transition: "width .5s, background .5s",
                      }}
                    />
                  </Fragment>
                ))}
              </div>
            </div>{" "}
          </div>{" "}
        </div>{" "}
        <div style={{ overflow: "hidden", margin: "-16px -12px", padding: "16px 12px" }}>
          <div
            onMouseLeave={v.indOut}
            style={{
              display: "flex",
              gap: "18px",
              transform: `translateX(${v.indX}px)`,
              transition: v.indSnap ? "none" : "transform .8s cubic-bezier(.2,.7,.2,1)",
            }}
          >
            <Link
              className="icard"
              href="/contact"
              onMouseEnter={v.acc.p0}
              onFocus={v.acc.p0}
              style={{
                flex: "0 0 280px",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                padding: "14px 14px 20px",
                borderRadius: "24px",
                background: "#FFFFFF",
                border: `1px solid ${v.acc.b0}`,
                boxShadow: v.acc.s0,
                transform: `translateY(${v.acc.y0}px)`,
                color: "#0A0D1A",
                textDecoration: "none",
                transition: "transform .5s cubic-bezier(.2,.7,.2,1), box-shadow .5s, border-color .5s",
              }}
            >
              {" "}
              <div
                style={{ position: "relative", overflow: "hidden", borderRadius: "16px", aspectRatio: "408 / 300", background: "#EEF1F6" }}
              >
                {" "}
                <img
                  src="/design/643826cacebe.jpg"
                  alt="Real Estate website shown on a laptop"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                    transform: `scale(${v.acc.z0})`,
                    transition: "transform 1.2s cubic-bezier(.2,.7,.2,1)",
                  }}
                />{" "}
              </div>{" "}
              <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "0 6px" }}>
                {" "}
                <span
                  style={{
                    width: "40px",
                    height: "40px",
                    flex: "none",
                    borderRadius: "12px",
                    background: "#EEF2FE",
                    color: "#1F4FE0",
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
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M3 11l9-7 9 7" />
                    <path d="M5 10v10h14V10" />
                    <path d="M10 20v-6h4v6" />
                  </svg>
                </span>{" "}
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "21px",
                    letterSpacing: "-0.02em",
                    flex: "1",
                  }}
                >
                  {"Real Estate"}
                </span>{" "}
                <span
                  aria-hidden="true"
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "15px",
                    background: v.acc.ab0,
                    color: v.acc.af0,
                    transition: "background .4s, color .4s",
                  }}
                >
                  {"↗"}
                </span>{" "}
              </div>{" "}
              <p style={{ margin: "0", padding: "0 6px", fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>
                {"Property listings with filters, virtual tours and enquiry forms that go straight to your sales team."}
              </p>{" "}
            </Link>
            <Link
              className="icard"
              href="/contact"
              onMouseEnter={v.acc.p1}
              onFocus={v.acc.p1}
              style={{
                flex: "0 0 280px",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                padding: "14px 14px 20px",
                borderRadius: "24px",
                background: "#FFFFFF",
                border: `1px solid ${v.acc.b1}`,
                boxShadow: v.acc.s1,
                transform: `translateY(${v.acc.y1}px)`,
                color: "#0A0D1A",
                textDecoration: "none",
                transition: "transform .5s cubic-bezier(.2,.7,.2,1), box-shadow .5s, border-color .5s",
              }}
            >
              {" "}
              <div
                style={{ position: "relative", overflow: "hidden", borderRadius: "16px", aspectRatio: "408 / 300", background: "#EEF1F6" }}
              >
                {" "}
                <img
                  src="/design/aaf00e31bd16.jpg"
                  alt="Healthcare website shown on a laptop"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                    transform: `scale(${v.acc.z1})`,
                    transition: "transform 1.2s cubic-bezier(.2,.7,.2,1)",
                  }}
                />{" "}
              </div>{" "}
              <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "0 6px" }}>
                {" "}
                <span
                  style={{
                    width: "40px",
                    height: "40px",
                    flex: "none",
                    borderRadius: "12px",
                    background: "#E6F7F3",
                    color: "#0F8F74",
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
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.5-7 10-7 10z" />
                    <path d="M9 11h6M12 8v6" />
                  </svg>
                </span>{" "}
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "21px",
                    letterSpacing: "-0.02em",
                    flex: "1",
                  }}
                >
                  {"Healthcare"}
                </span>{" "}
                <span
                  aria-hidden="true"
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "15px",
                    background: v.acc.ab1,
                    color: v.acc.af1,
                    transition: "background .4s, color .4s",
                  }}
                >
                  {"↗"}
                </span>{" "}
              </div>{" "}
              <p style={{ margin: "0", padding: "0 6px", fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>
                {"Clinic and hospital sites with doctor profiles, treatment pages and one-tap appointment booking."}
              </p>{" "}
            </Link>
            <Link
              className="icard"
              href="/contact"
              onMouseEnter={v.acc.p2}
              onFocus={v.acc.p2}
              style={{
                flex: "0 0 280px",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                padding: "14px 14px 20px",
                borderRadius: "24px",
                background: "#FFFFFF",
                border: `1px solid ${v.acc.b2}`,
                boxShadow: v.acc.s2,
                transform: `translateY(${v.acc.y2}px)`,
                color: "#0A0D1A",
                textDecoration: "none",
                transition: "transform .5s cubic-bezier(.2,.7,.2,1), box-shadow .5s, border-color .5s",
              }}
            >
              {" "}
              <div
                style={{ position: "relative", overflow: "hidden", borderRadius: "16px", aspectRatio: "408 / 300", background: "#EEF1F6" }}
              >
                {" "}
                <img
                  src="/design/82f3e046384e.jpg"
                  alt="Education website shown on a laptop"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                    transform: `scale(${v.acc.z2})`,
                    transition: "transform 1.2s cubic-bezier(.2,.7,.2,1)",
                  }}
                />{" "}
              </div>{" "}
              <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "0 6px" }}>
                {" "}
                <span
                  style={{
                    width: "40px",
                    height: "40px",
                    flex: "none",
                    borderRadius: "12px",
                    background: "#F1ECFE",
                    color: "#6B46E5",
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
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M2 9l10-5 10 5-10 5z" />
                    <path d="M6 11v5c2 2 10 2 12 0v-5" />
                  </svg>
                </span>{" "}
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "21px",
                    letterSpacing: "-0.02em",
                    flex: "1",
                  }}
                >
                  {"Education"}
                </span>{" "}
                <span
                  aria-hidden="true"
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "15px",
                    background: v.acc.ab2,
                    color: v.acc.af2,
                    transition: "background .4s, color .4s",
                  }}
                >
                  {"↗"}
                </span>{" "}
              </div>{" "}
              <p style={{ margin: "0", padding: "0 6px", fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>
                {"Schools, coaching centres and course sites with admissions forms and online fee payments."}
              </p>{" "}
            </Link>
            <Link
              className="icard"
              href="/contact"
              onMouseEnter={v.acc.p3}
              onFocus={v.acc.p3}
              style={{
                flex: "0 0 280px",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                padding: "14px 14px 20px",
                borderRadius: "24px",
                background: "#FFFFFF",
                border: `1px solid ${v.acc.b3}`,
                boxShadow: v.acc.s3,
                transform: `translateY(${v.acc.y3}px)`,
                color: "#0A0D1A",
                textDecoration: "none",
                transition: "transform .5s cubic-bezier(.2,.7,.2,1), box-shadow .5s, border-color .5s",
              }}
            >
              {" "}
              <div
                style={{ position: "relative", overflow: "hidden", borderRadius: "16px", aspectRatio: "408 / 300", background: "#EEF1F6" }}
              >
                {" "}
                <img
                  src="/design/d134da9728b2.jpg"
                  alt="E-commerce website shown on a laptop"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                    transform: `scale(${v.acc.z3})`,
                    transition: "transform 1.2s cubic-bezier(.2,.7,.2,1)",
                  }}
                />{" "}
              </div>{" "}
              <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "0 6px" }}>
                {" "}
                <span
                  style={{
                    width: "40px",
                    height: "40px",
                    flex: "none",
                    borderRadius: "12px",
                    background: "#FDECEF",
                    color: "#D6336C",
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
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 1.9-1.4L21 8H6" />
                    <circle cx="10" cy="20" r="1.4" />
                    <circle cx="17" cy="20" r="1.4" />
                  </svg>
                </span>{" "}
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "21px",
                    letterSpacing: "-0.02em",
                    flex: "1",
                  }}
                >
                  {"E-commerce"}
                </span>{" "}
                <span
                  aria-hidden="true"
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "15px",
                    background: v.acc.ab3,
                    color: v.acc.af3,
                    transition: "background .4s, color .4s",
                  }}
                >
                  {"↗"}
                </span>{" "}
              </div>{" "}
              <p style={{ margin: "0", padding: "0 6px", fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>
                {"Shopify and custom stores with UPI, cards and COD, built to turn visitors into orders."}
              </p>{" "}
            </Link>
            <Link
              className="icard"
              href="/contact"
              onMouseEnter={v.acc.p4}
              onFocus={v.acc.p4}
              style={{
                flex: "0 0 280px",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                padding: "14px 14px 20px",
                borderRadius: "24px",
                background: "#FFFFFF",
                border: `1px solid ${v.acc.b4}`,
                boxShadow: v.acc.s4,
                transform: `translateY(${v.acc.y4}px)`,
                color: "#0A0D1A",
                textDecoration: "none",
                transition: "transform .5s cubic-bezier(.2,.7,.2,1), box-shadow .5s, border-color .5s",
              }}
            >
              {" "}
              <div
                style={{ position: "relative", overflow: "hidden", borderRadius: "16px", aspectRatio: "408 / 300", background: "#EEF1F6" }}
              >
                {" "}
                <img
                  src="/design/1fc6f29c6880.jpg"
                  alt="Finance website shown on a laptop"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                    transform: `scale(${v.acc.z4})`,
                    transition: "transform 1.2s cubic-bezier(.2,.7,.2,1)",
                  }}
                />{" "}
              </div>{" "}
              <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "0 6px" }}>
                {" "}
                <span
                  style={{
                    width: "40px",
                    height: "40px",
                    flex: "none",
                    borderRadius: "12px",
                    background: "#FEF6E7",
                    color: "#B7791F",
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
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M3 20h18" />
                    <path d="M5 20V10M10 20V10M14 20V10M19 20V10" />
                    <path d="M2 9l10-6 10 6z" />
                  </svg>
                </span>{" "}
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "21px",
                    letterSpacing: "-0.02em",
                    flex: "1",
                  }}
                >
                  {"Finance"}
                </span>{" "}
                <span
                  aria-hidden="true"
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "15px",
                    background: v.acc.ab4,
                    color: v.acc.af4,
                    transition: "background .4s, color .4s",
                  }}
                >
                  {"↗"}
                </span>{" "}
              </div>{" "}
              <p style={{ margin: "0", padding: "0 6px", fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>
                {"CA firms, advisors and fintechs: calculators, secure client portals and pages that build trust."}
              </p>{" "}
            </Link>
            <Link
              className="icard"
              href="/contact"
              onMouseEnter={v.acc.p5}
              onFocus={v.acc.p5}
              style={{
                flex: "0 0 280px",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                padding: "14px 14px 20px",
                borderRadius: "24px",
                background: "#FFFFFF",
                border: `1px solid ${v.acc.b5}`,
                boxShadow: v.acc.s5,
                transform: `translateY(${v.acc.y5}px)`,
                color: "#0A0D1A",
                textDecoration: "none",
                transition: "transform .5s cubic-bezier(.2,.7,.2,1), box-shadow .5s, border-color .5s",
              }}
            >
              {" "}
              <div
                style={{ position: "relative", overflow: "hidden", borderRadius: "16px", aspectRatio: "408 / 300", background: "#EEF1F6" }}
              >
                {" "}
                <img
                  src="/design/c841e02eebf3.jpg"
                  alt="Hospitality website shown on a laptop"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                    transform: `scale(${v.acc.z5})`,
                    transition: "transform 1.2s cubic-bezier(.2,.7,.2,1)",
                  }}
                />{" "}
              </div>{" "}
              <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "0 6px" }}>
                {" "}
                <span
                  style={{
                    width: "40px",
                    height: "40px",
                    flex: "none",
                    borderRadius: "12px",
                    background: "#FDEEEC",
                    color: "#C2410C",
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
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M3 18h18" />
                    <path d="M5 18a7 7 0 0 1 14 0" />
                    <path d="M12 8V6" />
                  </svg>
                </span>{" "}
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "21px",
                    letterSpacing: "-0.02em",
                    flex: "1",
                  }}
                >
                  {"Hospitality"}
                </span>{" "}
                <span
                  aria-hidden="true"
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "15px",
                    background: v.acc.ab5,
                    color: v.acc.af5,
                    transition: "background .4s, color .4s",
                  }}
                >
                  {"↗"}
                </span>{" "}
              </div>{" "}
              <p style={{ margin: "0", padding: "0 6px", fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>
                {"Hotels, cafés and restaurants with room and table booking, menus and guest reviews."}
              </p>{" "}
            </Link>
            <Link
              className="icard"
              href="/contact"
              onMouseEnter={v.acc.p6}
              onFocus={v.acc.p6}
              style={{
                flex: "0 0 280px",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                padding: "14px 14px 20px",
                borderRadius: "24px",
                background: "#FFFFFF",
                border: `1px solid ${v.acc.b6}`,
                boxShadow: v.acc.s6,
                transform: `translateY(${v.acc.y6}px)`,
                color: "#0A0D1A",
                textDecoration: "none",
                transition: "transform .5s cubic-bezier(.2,.7,.2,1), box-shadow .5s, border-color .5s",
              }}
            >
              {" "}
              <div
                style={{ position: "relative", overflow: "hidden", borderRadius: "16px", aspectRatio: "408 / 300", background: "#EEF1F6" }}
              >
                {" "}
                <img
                  src="/design/158f9ec11386.jpg"
                  alt="Technology website shown on a laptop"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                    transform: `scale(${v.acc.z6})`,
                    transition: "transform 1.2s cubic-bezier(.2,.7,.2,1)",
                  }}
                />{" "}
              </div>{" "}
              <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "0 6px" }}>
                {" "}
                <span
                  style={{
                    width: "40px",
                    height: "40px",
                    flex: "none",
                    borderRadius: "12px",
                    background: "#EAF1FE",
                    color: "#2563EB",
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
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="3" y="4" width="18" height="12" rx="2" />
                    <path d="M8 20h8M12 16v4" />
                    <path d="M9 9l-2 1.5L9 12M15 9l2 1.5-2 1.5" />
                  </svg>
                </span>{" "}
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "21px",
                    letterSpacing: "-0.02em",
                    flex: "1",
                  }}
                >
                  {"Technology"}
                </span>{" "}
                <span
                  aria-hidden="true"
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "15px",
                    background: v.acc.ab6,
                    color: v.acc.af6,
                    transition: "background .4s, color .4s",
                  }}
                >
                  {"↗"}
                </span>{" "}
              </div>{" "}
              <p style={{ margin: "0", padding: "0 6px", fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>
                {"SaaS and tech companies: product pages, docs, pricing and sign-ups that convert."}
              </p>{" "}
            </Link>
            <Link
              className="icard"
              href="/contact"
              onMouseEnter={v.acc.p7}
              onFocus={v.acc.p7}
              style={{
                flex: "0 0 280px",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                padding: "14px 14px 20px",
                borderRadius: "24px",
                background: "#FFFFFF",
                border: `1px solid ${v.acc.b7}`,
                boxShadow: v.acc.s7,
                transform: `translateY(${v.acc.y7}px)`,
                color: "#0A0D1A",
                textDecoration: "none",
                transition: "transform .5s cubic-bezier(.2,.7,.2,1), box-shadow .5s, border-color .5s",
              }}
            >
              {" "}
              <div
                style={{ position: "relative", overflow: "hidden", borderRadius: "16px", aspectRatio: "408 / 300", background: "#EEF1F6" }}
              >
                {" "}
                <img
                  src="/design/65a711231f49.jpg"
                  alt="Management website shown on a laptop"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                    transform: `scale(${v.acc.z7})`,
                    transition: "transform 1.2s cubic-bezier(.2,.7,.2,1)",
                  }}
                />{" "}
              </div>{" "}
              <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "0 6px" }}>
                {" "}
                <span
                  style={{
                    width: "40px",
                    height: "40px",
                    flex: "none",
                    borderRadius: "12px",
                    background: "#E6F6F1",
                    color: "#0F766E",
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
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="3" y="7" width="18" height="13" rx="2" />
                    <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                    <path d="M3 13h18" />
                  </svg>
                </span>{" "}
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "21px",
                    letterSpacing: "-0.02em",
                    flex: "1",
                  }}
                >
                  {"Management"}
                </span>{" "}
                <span
                  aria-hidden="true"
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "15px",
                    background: v.acc.ab7,
                    color: v.acc.af7,
                    transition: "background .4s, color .4s",
                  }}
                >
                  {"↗"}
                </span>{" "}
              </div>{" "}
              <p style={{ margin: "0", padding: "0 6px", fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>
                {"Consultancies and service firms: service pages, case studies and careers that win clients."}
              </p>{" "}
            </Link>
            {/* Copy of the cards so the loop wraps without a jump; hidden from assistive tech. */}
            <div aria-hidden="true" style={{ display: "contents" }}>
<Link
              className="icard" tabIndex={-1}
              href="/contact"
              onMouseEnter={v.acc.p0}
              onFocus={v.acc.p0}
              style={{
                flex: "0 0 280px",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                padding: "14px 14px 20px",
                borderRadius: "24px",
                background: "#FFFFFF",
                border: `1px solid ${v.acc.b0}`,
                boxShadow: v.acc.s0,
                transform: `translateY(${v.acc.y0}px)`,
                color: "#0A0D1A",
                textDecoration: "none",
                transition: "transform .5s cubic-bezier(.2,.7,.2,1), box-shadow .5s, border-color .5s",
              }}
            >
              {" "}
              <div
                style={{ position: "relative", overflow: "hidden", borderRadius: "16px", aspectRatio: "408 / 300", background: "#EEF1F6" }}
              >
                {" "}
                <img
                  src="/design/643826cacebe.jpg"
                  alt="Real Estate website shown on a laptop"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                    transform: `scale(${v.acc.z0})`,
                    transition: "transform 1.2s cubic-bezier(.2,.7,.2,1)",
                  }}
                />{" "}
              </div>{" "}
              <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "0 6px" }}>
                {" "}
                <span
                  style={{
                    width: "40px",
                    height: "40px",
                    flex: "none",
                    borderRadius: "12px",
                    background: "#EEF2FE",
                    color: "#1F4FE0",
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
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M3 11l9-7 9 7" />
                    <path d="M5 10v10h14V10" />
                    <path d="M10 20v-6h4v6" />
                  </svg>
                </span>{" "}
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "21px",
                    letterSpacing: "-0.02em",
                    flex: "1",
                  }}
                >
                  {"Real Estate"}
                </span>{" "}
                <span
                  aria-hidden="true"
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "15px",
                    background: v.acc.ab0,
                    color: v.acc.af0,
                    transition: "background .4s, color .4s",
                  }}
                >
                  {"↗"}
                </span>{" "}
              </div>{" "}
              <p style={{ margin: "0", padding: "0 6px", fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>
                {"Property listings with filters, virtual tours and enquiry forms that go straight to your sales team."}
              </p>{" "}
            </Link>
            <Link
              className="icard" tabIndex={-1}
              href="/contact"
              onMouseEnter={v.acc.p1}
              onFocus={v.acc.p1}
              style={{
                flex: "0 0 280px",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                padding: "14px 14px 20px",
                borderRadius: "24px",
                background: "#FFFFFF",
                border: `1px solid ${v.acc.b1}`,
                boxShadow: v.acc.s1,
                transform: `translateY(${v.acc.y1}px)`,
                color: "#0A0D1A",
                textDecoration: "none",
                transition: "transform .5s cubic-bezier(.2,.7,.2,1), box-shadow .5s, border-color .5s",
              }}
            >
              {" "}
              <div
                style={{ position: "relative", overflow: "hidden", borderRadius: "16px", aspectRatio: "408 / 300", background: "#EEF1F6" }}
              >
                {" "}
                <img
                  src="/design/aaf00e31bd16.jpg"
                  alt="Healthcare website shown on a laptop"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                    transform: `scale(${v.acc.z1})`,
                    transition: "transform 1.2s cubic-bezier(.2,.7,.2,1)",
                  }}
                />{" "}
              </div>{" "}
              <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "0 6px" }}>
                {" "}
                <span
                  style={{
                    width: "40px",
                    height: "40px",
                    flex: "none",
                    borderRadius: "12px",
                    background: "#E6F7F3",
                    color: "#0F8F74",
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
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.5-7 10-7 10z" />
                    <path d="M9 11h6M12 8v6" />
                  </svg>
                </span>{" "}
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "21px",
                    letterSpacing: "-0.02em",
                    flex: "1",
                  }}
                >
                  {"Healthcare"}
                </span>{" "}
                <span
                  aria-hidden="true"
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "15px",
                    background: v.acc.ab1,
                    color: v.acc.af1,
                    transition: "background .4s, color .4s",
                  }}
                >
                  {"↗"}
                </span>{" "}
              </div>{" "}
              <p style={{ margin: "0", padding: "0 6px", fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>
                {"Clinic and hospital sites with doctor profiles, treatment pages and one-tap appointment booking."}
              </p>{" "}
            </Link>
            <Link
              className="icard" tabIndex={-1}
              href="/contact"
              onMouseEnter={v.acc.p2}
              onFocus={v.acc.p2}
              style={{
                flex: "0 0 280px",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                padding: "14px 14px 20px",
                borderRadius: "24px",
                background: "#FFFFFF",
                border: `1px solid ${v.acc.b2}`,
                boxShadow: v.acc.s2,
                transform: `translateY(${v.acc.y2}px)`,
                color: "#0A0D1A",
                textDecoration: "none",
                transition: "transform .5s cubic-bezier(.2,.7,.2,1), box-shadow .5s, border-color .5s",
              }}
            >
              {" "}
              <div
                style={{ position: "relative", overflow: "hidden", borderRadius: "16px", aspectRatio: "408 / 300", background: "#EEF1F6" }}
              >
                {" "}
                <img
                  src="/design/82f3e046384e.jpg"
                  alt="Education website shown on a laptop"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                    transform: `scale(${v.acc.z2})`,
                    transition: "transform 1.2s cubic-bezier(.2,.7,.2,1)",
                  }}
                />{" "}
              </div>{" "}
              <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "0 6px" }}>
                {" "}
                <span
                  style={{
                    width: "40px",
                    height: "40px",
                    flex: "none",
                    borderRadius: "12px",
                    background: "#F1ECFE",
                    color: "#6B46E5",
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
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M2 9l10-5 10 5-10 5z" />
                    <path d="M6 11v5c2 2 10 2 12 0v-5" />
                  </svg>
                </span>{" "}
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "21px",
                    letterSpacing: "-0.02em",
                    flex: "1",
                  }}
                >
                  {"Education"}
                </span>{" "}
                <span
                  aria-hidden="true"
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "15px",
                    background: v.acc.ab2,
                    color: v.acc.af2,
                    transition: "background .4s, color .4s",
                  }}
                >
                  {"↗"}
                </span>{" "}
              </div>{" "}
              <p style={{ margin: "0", padding: "0 6px", fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>
                {"Schools, coaching centres and course sites with admissions forms and online fee payments."}
              </p>{" "}
            </Link>
            <Link
              className="icard" tabIndex={-1}
              href="/contact"
              onMouseEnter={v.acc.p3}
              onFocus={v.acc.p3}
              style={{
                flex: "0 0 280px",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                padding: "14px 14px 20px",
                borderRadius: "24px",
                background: "#FFFFFF",
                border: `1px solid ${v.acc.b3}`,
                boxShadow: v.acc.s3,
                transform: `translateY(${v.acc.y3}px)`,
                color: "#0A0D1A",
                textDecoration: "none",
                transition: "transform .5s cubic-bezier(.2,.7,.2,1), box-shadow .5s, border-color .5s",
              }}
            >
              {" "}
              <div
                style={{ position: "relative", overflow: "hidden", borderRadius: "16px", aspectRatio: "408 / 300", background: "#EEF1F6" }}
              >
                {" "}
                <img
                  src="/design/d134da9728b2.jpg"
                  alt="E-commerce website shown on a laptop"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                    transform: `scale(${v.acc.z3})`,
                    transition: "transform 1.2s cubic-bezier(.2,.7,.2,1)",
                  }}
                />{" "}
              </div>{" "}
              <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "0 6px" }}>
                {" "}
                <span
                  style={{
                    width: "40px",
                    height: "40px",
                    flex: "none",
                    borderRadius: "12px",
                    background: "#FDECEF",
                    color: "#D6336C",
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
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 1.9-1.4L21 8H6" />
                    <circle cx="10" cy="20" r="1.4" />
                    <circle cx="17" cy="20" r="1.4" />
                  </svg>
                </span>{" "}
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "21px",
                    letterSpacing: "-0.02em",
                    flex: "1",
                  }}
                >
                  {"E-commerce"}
                </span>{" "}
                <span
                  aria-hidden="true"
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "15px",
                    background: v.acc.ab3,
                    color: v.acc.af3,
                    transition: "background .4s, color .4s",
                  }}
                >
                  {"↗"}
                </span>{" "}
              </div>{" "}
              <p style={{ margin: "0", padding: "0 6px", fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>
                {"Shopify and custom stores with UPI, cards and COD, built to turn visitors into orders."}
              </p>{" "}
            </Link>
            <Link
              className="icard" tabIndex={-1}
              href="/contact"
              onMouseEnter={v.acc.p4}
              onFocus={v.acc.p4}
              style={{
                flex: "0 0 280px",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                padding: "14px 14px 20px",
                borderRadius: "24px",
                background: "#FFFFFF",
                border: `1px solid ${v.acc.b4}`,
                boxShadow: v.acc.s4,
                transform: `translateY(${v.acc.y4}px)`,
                color: "#0A0D1A",
                textDecoration: "none",
                transition: "transform .5s cubic-bezier(.2,.7,.2,1), box-shadow .5s, border-color .5s",
              }}
            >
              {" "}
              <div
                style={{ position: "relative", overflow: "hidden", borderRadius: "16px", aspectRatio: "408 / 300", background: "#EEF1F6" }}
              >
                {" "}
                <img
                  src="/design/1fc6f29c6880.jpg"
                  alt="Finance website shown on a laptop"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                    transform: `scale(${v.acc.z4})`,
                    transition: "transform 1.2s cubic-bezier(.2,.7,.2,1)",
                  }}
                />{" "}
              </div>{" "}
              <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "0 6px" }}>
                {" "}
                <span
                  style={{
                    width: "40px",
                    height: "40px",
                    flex: "none",
                    borderRadius: "12px",
                    background: "#FEF6E7",
                    color: "#B7791F",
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
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M3 20h18" />
                    <path d="M5 20V10M10 20V10M14 20V10M19 20V10" />
                    <path d="M2 9l10-6 10 6z" />
                  </svg>
                </span>{" "}
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "21px",
                    letterSpacing: "-0.02em",
                    flex: "1",
                  }}
                >
                  {"Finance"}
                </span>{" "}
                <span
                  aria-hidden="true"
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "15px",
                    background: v.acc.ab4,
                    color: v.acc.af4,
                    transition: "background .4s, color .4s",
                  }}
                >
                  {"↗"}
                </span>{" "}
              </div>{" "}
              <p style={{ margin: "0", padding: "0 6px", fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>
                {"CA firms, advisors and fintechs: calculators, secure client portals and pages that build trust."}
              </p>{" "}
            </Link>
            <Link
              className="icard" tabIndex={-1}
              href="/contact"
              onMouseEnter={v.acc.p5}
              onFocus={v.acc.p5}
              style={{
                flex: "0 0 280px",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                padding: "14px 14px 20px",
                borderRadius: "24px",
                background: "#FFFFFF",
                border: `1px solid ${v.acc.b5}`,
                boxShadow: v.acc.s5,
                transform: `translateY(${v.acc.y5}px)`,
                color: "#0A0D1A",
                textDecoration: "none",
                transition: "transform .5s cubic-bezier(.2,.7,.2,1), box-shadow .5s, border-color .5s",
              }}
            >
              {" "}
              <div
                style={{ position: "relative", overflow: "hidden", borderRadius: "16px", aspectRatio: "408 / 300", background: "#EEF1F6" }}
              >
                {" "}
                <img
                  src="/design/c841e02eebf3.jpg"
                  alt="Hospitality website shown on a laptop"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                    transform: `scale(${v.acc.z5})`,
                    transition: "transform 1.2s cubic-bezier(.2,.7,.2,1)",
                  }}
                />{" "}
              </div>{" "}
              <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "0 6px" }}>
                {" "}
                <span
                  style={{
                    width: "40px",
                    height: "40px",
                    flex: "none",
                    borderRadius: "12px",
                    background: "#FDEEEC",
                    color: "#C2410C",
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
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M3 18h18" />
                    <path d="M5 18a7 7 0 0 1 14 0" />
                    <path d="M12 8V6" />
                  </svg>
                </span>{" "}
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "21px",
                    letterSpacing: "-0.02em",
                    flex: "1",
                  }}
                >
                  {"Hospitality"}
                </span>{" "}
                <span
                  aria-hidden="true"
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "15px",
                    background: v.acc.ab5,
                    color: v.acc.af5,
                    transition: "background .4s, color .4s",
                  }}
                >
                  {"↗"}
                </span>{" "}
              </div>{" "}
              <p style={{ margin: "0", padding: "0 6px", fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>
                {"Hotels, cafés and restaurants with room and table booking, menus and guest reviews."}
              </p>{" "}
            </Link>
            <Link
              className="icard" tabIndex={-1}
              href="/contact"
              onMouseEnter={v.acc.p6}
              onFocus={v.acc.p6}
              style={{
                flex: "0 0 280px",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                padding: "14px 14px 20px",
                borderRadius: "24px",
                background: "#FFFFFF",
                border: `1px solid ${v.acc.b6}`,
                boxShadow: v.acc.s6,
                transform: `translateY(${v.acc.y6}px)`,
                color: "#0A0D1A",
                textDecoration: "none",
                transition: "transform .5s cubic-bezier(.2,.7,.2,1), box-shadow .5s, border-color .5s",
              }}
            >
              {" "}
              <div
                style={{ position: "relative", overflow: "hidden", borderRadius: "16px", aspectRatio: "408 / 300", background: "#EEF1F6" }}
              >
                {" "}
                <img
                  src="/design/158f9ec11386.jpg"
                  alt="Technology website shown on a laptop"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                    transform: `scale(${v.acc.z6})`,
                    transition: "transform 1.2s cubic-bezier(.2,.7,.2,1)",
                  }}
                />{" "}
              </div>{" "}
              <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "0 6px" }}>
                {" "}
                <span
                  style={{
                    width: "40px",
                    height: "40px",
                    flex: "none",
                    borderRadius: "12px",
                    background: "#EAF1FE",
                    color: "#2563EB",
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
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="3" y="4" width="18" height="12" rx="2" />
                    <path d="M8 20h8M12 16v4" />
                    <path d="M9 9l-2 1.5L9 12M15 9l2 1.5-2 1.5" />
                  </svg>
                </span>{" "}
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "21px",
                    letterSpacing: "-0.02em",
                    flex: "1",
                  }}
                >
                  {"Technology"}
                </span>{" "}
                <span
                  aria-hidden="true"
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "15px",
                    background: v.acc.ab6,
                    color: v.acc.af6,
                    transition: "background .4s, color .4s",
                  }}
                >
                  {"↗"}
                </span>{" "}
              </div>{" "}
              <p style={{ margin: "0", padding: "0 6px", fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>
                {"SaaS and tech companies: product pages, docs, pricing and sign-ups that convert."}
              </p>{" "}
            </Link>
            <Link
              className="icard" tabIndex={-1}
              href="/contact"
              onMouseEnter={v.acc.p7}
              onFocus={v.acc.p7}
              style={{
                flex: "0 0 280px",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                padding: "14px 14px 20px",
                borderRadius: "24px",
                background: "#FFFFFF",
                border: `1px solid ${v.acc.b7}`,
                boxShadow: v.acc.s7,
                transform: `translateY(${v.acc.y7}px)`,
                color: "#0A0D1A",
                textDecoration: "none",
                transition: "transform .5s cubic-bezier(.2,.7,.2,1), box-shadow .5s, border-color .5s",
              }}
            >
              {" "}
              <div
                style={{ position: "relative", overflow: "hidden", borderRadius: "16px", aspectRatio: "408 / 300", background: "#EEF1F6" }}
              >
                {" "}
                <img
                  src="/design/65a711231f49.jpg"
                  alt="Management website shown on a laptop"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                    transform: `scale(${v.acc.z7})`,
                    transition: "transform 1.2s cubic-bezier(.2,.7,.2,1)",
                  }}
                />{" "}
              </div>{" "}
              <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "0 6px" }}>
                {" "}
                <span
                  style={{
                    width: "40px",
                    height: "40px",
                    flex: "none",
                    borderRadius: "12px",
                    background: "#E6F6F1",
                    color: "#0F766E",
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
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="3" y="7" width="18" height="13" rx="2" />
                    <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                    <path d="M3 13h18" />
                  </svg>
                </span>{" "}
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "21px",
                    letterSpacing: "-0.02em",
                    flex: "1",
                  }}
                >
                  {"Management"}
                </span>{" "}
                <span
                  aria-hidden="true"
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "15px",
                    background: v.acc.ab7,
                    color: v.acc.af7,
                    transition: "background .4s, color .4s",
                  }}
                >
                  {"↗"}
                </span>{" "}
              </div>{" "}
              <p style={{ margin: "0", padding: "0 6px", fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>
                {"Consultancies and service firms: service pages, case studies and careers that win clients."}
              </p>{" "}
            </Link>
            </div>
          </div>
        </div>{" "}
      </section>{" "}
      <section
        id="quote"
        style={{
          maxWidth: "1240px",
          margin: "0 auto",
          paddingLeft: "24px",
          paddingRight: "24px",
          boxSizing: "border-box",
          paddingTop: "clamp(54px, 9.38vw, 120px)",
          display: "flex",
          flexWrap: "wrap",
          gap: "24px",
          alignItems: "stretch",
        }}
      >
        {" "}
        <div className="reveal" style={{ flex: "1 1 420px", minWidth: "0", display: "flex", flexDirection: "column", gap: "16px" }}>
          {" "}
          <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "13px", letterSpacing: "0.14em", color: "#1F4FE0" }}>
            {"YOUR QUOTE"}
          </span>{" "}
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
            {"Built from what your business needs."}
          </h2>{" "}
          <p style={{ margin: "0 0 8px", fontSize: "18px", lineHeight: "1.6", color: "#5A6178" }}>
            {"Pick what you’d like. We’ll scope it on a call and send one fixed price in rupees."}
          </p>{" "}
          <div role="group" aria-label="Website features" style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <button
              className="tog"
              type="button"
              onClick={v.opt0}
              aria-pressed={v.oOn0}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "16px",
                width: "100%",
                font: "500 17px var(--font-inter), sans-serif",
                textAlign: "left",
                color: "#0A0D1A",
                background: v.oBg0,
                border: `1px solid ${v.oLine0}`,
                borderRadius: "16px",
                padding: "16px 18px",
                cursor: "pointer",
              }}
            >
              {"A page for each service"}
              <span
                aria-hidden="true"
                style={{
                  flex: "none",
                  width: "44px",
                  height: "26px",
                  borderRadius: "999px",
                  background: v.oTrack0,
                  position: "relative",
                  transition: "background-color .25s",
                }}
              >
                <span
                  style={{
                    position: "absolute",
                    top: "3px",
                    left: `${v.oKnob0}px`,
                    width: "20px",
                    height: "20px",
                    borderRadius: "50%",
                    background: "#FFFFFF",
                    boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
                    transition: "left .25s",
                  }}
                />
              </span>
            </button>
            <button
              className="tog"
              type="button"
              onClick={v.opt1}
              aria-pressed={v.oOn1}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "16px",
                width: "100%",
                font: "500 17px var(--font-inter), sans-serif",
                textAlign: "left",
                color: "#0A0D1A",
                background: v.oBg1,
                border: `1px solid ${v.oLine1}`,
                borderRadius: "16px",
                padding: "16px 18px",
                cursor: "pointer",
              }}
            >
              {"Hindi and regional languages"}
              <span
                aria-hidden="true"
                style={{
                  flex: "none",
                  width: "44px",
                  height: "26px",
                  borderRadius: "999px",
                  background: v.oTrack1,
                  position: "relative",
                  transition: "background-color .25s",
                }}
              >
                <span
                  style={{
                    position: "absolute",
                    top: "3px",
                    left: `${v.oKnob1}px`,
                    width: "20px",
                    height: "20px",
                    borderRadius: "50%",
                    background: "#FFFFFF",
                    boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
                    transition: "left .25s",
                  }}
                />
              </span>
            </button>
            <button
              className="tog"
              type="button"
              onClick={v.opt2}
              aria-pressed={v.oOn2}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "16px",
                width: "100%",
                font: "500 17px var(--font-inter), sans-serif",
                textAlign: "left",
                color: "#0A0D1A",
                background: v.oBg2,
                border: `1px solid ${v.oLine2}`,
                borderRadius: "16px",
                padding: "16px 18px",
                cursor: "pointer",
              }}
            >
              {"Online bookings"}
              <span
                aria-hidden="true"
                style={{
                  flex: "none",
                  width: "44px",
                  height: "26px",
                  borderRadius: "999px",
                  background: v.oTrack2,
                  position: "relative",
                  transition: "background-color .25s",
                }}
              >
                <span
                  style={{
                    position: "absolute",
                    top: "3px",
                    left: `${v.oKnob2}px`,
                    width: "20px",
                    height: "20px",
                    borderRadius: "50%",
                    background: "#FFFFFF",
                    boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
                    transition: "left .25s",
                  }}
                />
              </span>
            </button>
            <button
              className="tog"
              type="button"
              onClick={v.opt3}
              aria-pressed={v.oOn3}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "16px",
                width: "100%",
                font: "500 17px var(--font-inter), sans-serif",
                textAlign: "left",
                color: "#0A0D1A",
                background: v.oBg3,
                border: `1px solid ${v.oLine3}`,
                borderRadius: "16px",
                padding: "16px 18px",
                cursor: "pointer",
              }}
            >
              {"Leads to WhatsApp"}
              <span
                aria-hidden="true"
                style={{
                  flex: "none",
                  width: "44px",
                  height: "26px",
                  borderRadius: "999px",
                  background: v.oTrack3,
                  position: "relative",
                  transition: "background-color .25s",
                }}
              >
                <span
                  style={{
                    position: "absolute",
                    top: "3px",
                    left: `${v.oKnob3}px`,
                    width: "20px",
                    height: "20px",
                    borderRadius: "50%",
                    background: "#FFFFFF",
                    boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
                    transition: "left .25s",
                  }}
                />
              </span>
            </button>
            <button
              className="tog"
              type="button"
              onClick={v.opt4}
              aria-pressed={v.oOn4}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "16px",
                width: "100%",
                font: "500 17px var(--font-inter), sans-serif",
                textAlign: "left",
                color: "#0A0D1A",
                background: v.oBg4,
                border: `1px solid ${v.oLine4}`,
                borderRadius: "16px",
                padding: "16px 18px",
                cursor: "pointer",
              }}
            >
              {"Online store"}
              <span
                aria-hidden="true"
                style={{
                  flex: "none",
                  width: "44px",
                  height: "26px",
                  borderRadius: "999px",
                  background: v.oTrack4,
                  position: "relative",
                  transition: "background-color .25s",
                }}
              >
                <span
                  style={{
                    position: "absolute",
                    top: "3px",
                    left: `${v.oKnob4}px`,
                    width: "20px",
                    height: "20px",
                    borderRadius: "50%",
                    background: "#FFFFFF",
                    boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
                    transition: "left .25s",
                  }}
                />
              </span>
            </button>
            <button
              className="tog"
              type="button"
              onClick={v.opt5}
              aria-pressed={v.oOn5}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "16px",
                width: "100%",
                font: "500 17px var(--font-inter), sans-serif",
                textAlign: "left",
                color: "#0A0D1A",
                background: v.oBg5,
                border: `1px solid ${v.oLine5}`,
                borderRadius: "16px",
                padding: "16px 18px",
                cursor: "pointer",
              }}
            >
              {"Blog and SEO setup"}
              <span
                aria-hidden="true"
                style={{
                  flex: "none",
                  width: "44px",
                  height: "26px",
                  borderRadius: "999px",
                  background: v.oTrack5,
                  position: "relative",
                  transition: "background-color .25s",
                }}
              >
                <span
                  style={{
                    position: "absolute",
                    top: "3px",
                    left: `${v.oKnob5}px`,
                    width: "20px",
                    height: "20px",
                    borderRadius: "50%",
                    background: "#FFFFFF",
                    boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
                    transition: "left .25s",
                  }}
                />
              </span>
            </button>
          </div>{" "}
        </div>{" "}
        <div
          className="reveal"
          style={{
            flex: "1 1 380px",
            minWidth: "0",
            backgroundColor: "#0A0F24",
            backgroundImage: "radial-gradient(rgba(143,169,255,0.12) 1px, transparent 1.4px)",
            backgroundSize: "28px 28px",
            borderRadius: "28px",
            color: "#EEF1FF",
            padding: "36px",
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {" "}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              width: "480px",
              height: "480px",
              right: "-180px",
              top: "-200px",
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(31,79,224,0.5), transparent 65%)",
            }}
          />{" "}
          <span
            style={{
              position: "relative",
              fontFamily: "var(--font-jetbrains), monospace",
              fontSize: "13px",
              letterSpacing: "0.14em",
              color: "#8FA9FF",
            }}
          >
            {"YOUR WEBSITE"}
          </span>{" "}
          <ul
            aria-live="polite"
            style={{
              position: "relative",
              listStyle: "none",
              margin: "0",
              padding: "0",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            {" "}
            <li style={{ display: "flex", gap: "10px", fontSize: "16px" }}>
              <span style={{ color: "#22D3EE" }}>{"●"}</span>
              {"Custom design, mobile-first"}
            </li>{" "}
            <li style={{ display: "flex", gap: "10px", fontSize: "16px" }}>
              <span style={{ color: "#22D3EE" }}>{"●"}</span>
              {"Contact form, analytics and legal pages"}
            </li>{" "}
            {(v.picked || []).map((x: any, i_x: number) => (
              <Fragment key={i_x}>
                <li className="swap" style={{ display: "flex", gap: "10px", fontSize: "16px" }}>
                  <span style={{ color: "#22D3EE" }}>{"●"}</span>
                  {x.t}
                </li>
              </Fragment>
            ))}{" "}
          </ul>{" "}
          <div
            style={{
              position: "relative",
              marginTop: "auto",
              display: "flex",
              flexDirection: "column",
              gap: "6px",
              borderTop: "1px solid #1E2645",
              paddingTop: "20px",
            }}
          >
            {" "}
            <span style={{ fontSize: "15px", color: "#A3ABCF" }}>{"Your price"}</span>{" "}
            <span
              style={{
                fontFamily: "var(--font-inter-tight), sans-serif",
                fontWeight: "600",
                fontSize: "56px",
                letterSpacing: "-0.045em",
                lineHeight: "1",
                color: "#FFFFFF",
              }}
            >
              {"From ₹[XX,000]"}
            </span>{" "}
            <span style={{ fontSize: "15px", color: "#A3ABCF" }}>
              {"Quoted to your site · GST included · "}
              {v.count}
              {" extras selected"}
            </span>{" "}
          </div>{" "}
          <div style={{ position: "relative" }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
              <Link
                className="pill"
                href="/contact"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  fontWeight: "500",
                  fontSize: "18px",
                  color: "#FFFFFF",
                  background: "#1F4FE0",
                  borderRadius: "999px",
                  padding: "17px 28px",
                }}
              >
                {"Get my quote "}
                <span aria-hidden="true">{"→"}</span>
              </Link>
            </div>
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
                    {"What will my website cost?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {
                  "It’s quoted to your site. Tell us what you do and what you need, and you’ll get one fixed price in rupees, GST included, before we start."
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
                    {"WordPress, Shopify or custom?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"All three. We recommend the one that fits how you sell, and explain why, on the first call."}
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
                    {"Can it be in Hindi or other languages?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"Your whole site, in as many languages as you need, with a switch at the top."}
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
                    {"Your inbox."}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "24px",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {"Where do the leads go?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"Every form sends the enquiry straight to your email and WhatsApp."}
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
                    {"No one can."}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontWeight: "600",
                      fontSize: "24px",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {"Can you get me to #1 on Google?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {
                  "No one honest can promise that. We build every page so Google can read it; ads bring calls now and SEO builds the free ones."
                }
              </p>{" "}
            </details>
          </div>{" "}
        </section>
        <ServiceContact service={"Website design & development"} path="/services/website-design-development" />{" "}
      </section>{" "}
    </div>
  );
}
