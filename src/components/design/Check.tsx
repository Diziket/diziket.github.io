"use client";
// Generated from the design export (Check). Edit the copy here; layout and styles come from the design.
import Link from "next/link";
import type { ReactNode } from "react";
import { useDC } from "./dc";
import { Component } from "./Check.logic";
import "./Check.css";

export function CheckPage({ children }: { children?: ReactNode }) {
  useDC(Component);
  return (
    <div
      className="dz dz-check"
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
          paddingTop: "clamp(50px, 8.75vw, 112px)",
          paddingBottom: "clamp(54px, 9.38vw, 120px)",
          display: "flex",
          flexWrap: "wrap",
          gap: "56px",
          alignItems: "flex-start",
        }}
      >
        {" "}
        <div style={{ flex: "1 1 460px", minWidth: "0", display: "flex", flexDirection: "column", gap: "24px" }}>
          {" "}
          <span className="up">
            <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "13px", letterSpacing: "0.14em", color: "#1F4FE0" }}>
              {"FREE VISIBILITY CHECK"}
            </span>
          </span>{" "}
          <h1
            className="up d1"
            style={{
              margin: "0",
              fontFamily: "var(--font-inter-tight), sans-serif",
              fontWeight: "600",
              fontSize: "clamp(44px, 6vw, 88px)",
              lineHeight: "0.98",
              letterSpacing: "-0.045em",
            }}
          >
            {"Can people find you online?"}
          </h1>{" "}
          <p className="up d2" style={{ margin: "0", maxWidth: "520px", fontSize: "20px", lineHeight: "1.6", color: "#5A6178" }}>
            {"See if Google, Maps and AI assistants show your business when customers search. Free, about a minute."}
          </p>{" "}
        </div>{" "}
        <div
          className="up d2 dk"
          style={{
            flex: "1 1 480px",
            minWidth: 0,
            background: "#0A0F24",
            border: "1px solid #222B52",
            borderRadius: "28px",
            padding: "28px",
            boxShadow: "0 30px 60px rgba(10,13,26,0.18)",
            color: "#FFFFFF",
          }}
        >
          {children}
        </div>{" "}
      </section>{" "}
      <section
        style={{
          maxWidth: "1240px",
          margin: "0 auto",
          paddingLeft: "24px",
          paddingRight: "24px",
          boxSizing: "border-box",
          paddingBottom: "clamp(54px, 9.38vw, 120px)",
        }}
      >
        {" "}
        <div
          className="dk reveal"
          style={{
            backgroundColor: "#0A0F24",
            backgroundImage: "radial-gradient(rgba(143,169,255,0.12) 1px, transparent 1.4px)",
            backgroundSize: "28px 28px",
            borderRadius: "32px",
            color: "#EEF1FF",
            padding: "clamp(40px, 7vw, 96px)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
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
              width: "640px",
              height: "640px",
              left: "50%",
              top: "30%",
              marginLeft: "-320px",
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(31,79,224,0.45), transparent 65%)",
            }}
          />{" "}
          <h2
            style={{
              position: "relative",
              margin: "0",
              fontFamily: "var(--font-inter-tight), sans-serif",
              fontWeight: "600",
              fontSize: "clamp(38px, 5.6vw, 76px)",
              lineHeight: "0.98",
              letterSpacing: "-0.04em",
              color: "#FFFFFF",
            }}
          >
            {"Not showing up? We fix that."}
          </h2>{" "}
          <p style={{ position: "relative", margin: "0", maxWidth: "540px", fontSize: "18px", lineHeight: "1.6", color: "#A3ABCF" }}>
            {"SEO, Google Business Profile and AI SEO, so you appear where customers look."}
          </p>{" "}
          <div style={{ position: "relative" }}>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "12px" }}>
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
                {"Book a call "}
                <span aria-hidden="true">{"→"}</span>
              </Link>
            </div>
          </div>{" "}
        </div>{" "}
      </section>{" "}
    </div>
  );
}
