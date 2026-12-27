"use client";
// Generated from the design export (GMB). Edit the copy here; layout and styles come from the design.
/* eslint-disable @typescript-eslint/no-explicit-any */
import { type CSSProperties } from "react";
import Link from "next/link";
import { ServiceContact } from "./ServiceContact";
import { useDC } from "./dc";
import { Component } from "./GMB.logic";
import "./GMB.css";

export function GMBPage() {
  const { hwRef, ...v }: any = useDC(Component);
  return (
    <div
      className="dz dz-gmb"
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
          paddingBottom: "20px",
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
            {"GOOGLE BUSINESS PROFILE · GMB"}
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
            {"Be the shop Google shows "}
            <span style={{ color: "#1F4FE0" }}>{"on the map."}</span>
          </h1>{" "}
          <p className="up d2" style={{ margin: "0", maxWidth: "520px", fontSize: "19px", lineHeight: "1.6", color: "#5A6178" }}>
            {
              "We set up, verify and manage your Google Business Profile, so people nearby find you on Search and Maps with the right hours, photos and reviews."
            }
          </p>{" "}
          <div className="up d3 dz-btns" style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
            <a
              href="#contact"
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
            </a>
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
          <div className="up d3" style={{ display: "flex", alignItems: "center", gap: "12px", fontSize: "14px", color: "#5A6178" }}>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7z" fill="#EA4335" />
              <circle cx="12" cy="9" r="2.6" fill="#FFFFFF" />
            </svg>
            <span>{"Free profile check with every call"}</span>
          </div>{" "}
        </div>{" "}
        <div className="up d2" style={{ flex: "1 1 480px", minWidth: "0", position: "relative" }}>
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
          <div
            style={{
              position: "relative",
              background: "#FFFFFF",
              border: "1px solid #E4E8F1",
              borderRadius: "28px",
              overflow: "hidden",
              boxShadow: "0 30px 60px -30px rgba(10,13,26,0.25)",
              fontFamily: "var(--font-inter), sans-serif",
            }}
          >
            {" "}
            <div
              style={{
                position: "relative",
                height: "150px",
                backgroundColor: "#E8F0E3",
                backgroundImage:
                  "linear-gradient(90deg, rgba(255,255,255,0.9) 0 10px, transparent 10px), linear-gradient(0deg, rgba(255,255,255,0.9) 0 8px, transparent 8px), linear-gradient(35deg, transparent 46%, #FFFFFF 46% 52%, transparent 52%)",
                backgroundSize: "120px 100%, 100% 70px, 100% 100%",
                backgroundPosition: "40px 0, 0 30px, 0 0",
              }}
            >
              {" "}
              <div
                style={{
                  position: "absolute",
                  left: "16px",
                  right: "16px",
                  top: "14px",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  background: "#FFFFFF",
                  borderRadius: "999px",
                  padding: "10px 16px",
                  boxShadow: "0 4px 14px rgba(10,13,26,0.12)",
                  fontSize: "14px",
                  color: "#3C4043",
                }}
              >
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                  <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7z" fill="#EA4335" />
                  <circle cx="12" cy="9" r="2.6" fill="#FFFFFF" />
                </svg>
                {"coffee near Rohini"}
              </div>{" "}
              <span className="gpin" style={{ position: "absolute", left: "46%", top: "70px" }}>
                <svg viewBox="0 0 24 24" width="40" height="40" aria-hidden="true">
                  <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7z" fill="#EA4335" />
                  <circle cx="12" cy="9" r="2.6" fill="#FFFFFF" />
                </svg>
              </span>{" "}
              <span style={{ position: "absolute", left: "20%", top: "96px", opacity: "0.6" }}>
                <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                  <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7z" fill="#9AA0A6" />
                  <circle cx="12" cy="9" r="2.6" fill="#FFFFFF" />
                </svg>
              </span>
              <span style={{ position: "absolute", left: "74%", top: "84px", opacity: "0.6" }}>
                <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                  <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7z" fill="#9AA0A6" />
                  <circle cx="12" cy="9" r="2.6" fill="#FFFFFF" />
                </svg>
              </span>{" "}
            </div>{" "}
            <div style={{ padding: "18px 20px 20px", display: "flex", flexDirection: "column", gap: "12px" }}>
              {" "}
              <div style={{ display: "flex", justifyContent: "space-between", gap: "10px", alignItems: "flex-start" }}>
                {" "}
                <span style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  <span
                    style={{
                      fontFamily: "var(--font-inter-tight), sans-serif",
                      fontSize: "24px",
                      fontWeight: "600",
                      letterSpacing: "-0.02em",
                      color: "#202124",
                    }}
                  >
                    {"Halfmoon Coffee"}
                  </span>{" "}
                  <span style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "14px", color: "#3C4043" }}>
                    <strong style={{ fontWeight: "600" }}>{"4.8"}</strong>
                    <span style={{ display: "flex" }}>
                      <svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true">
                        <path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z" fill="#FBBC04" />
                      </svg>
                      <svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true">
                        <path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z" fill="#FBBC04" />
                      </svg>
                      <svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true">
                        <path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z" fill="#FBBC04" />
                      </svg>
                      <svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true">
                        <path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z" fill="#FBBC04" />
                      </svg>
                      <svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true">
                        <path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z" fill="#FBBC04" />
                      </svg>
                    </span>
                    <span style={{ color: "#70757A" }}>{"([XXX])"}</span>
                  </span>{" "}
                  <span style={{ fontSize: "14px", color: "#70757A" }}>{"Coffee shop · Rohini · ₹₹"}</span>
                </span>{" "}
                <span
                  style={{
                    fontSize: "11px",
                    fontWeight: "600",
                    color: "#1F4FE0",
                    background: "#EEF2FE",
                    borderRadius: "999px",
                    padding: "5px 10px",
                    whiteSpace: "nowrap",
                  }}
                >
                  {"Sample business"}
                </span>{" "}
              </div>{" "}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "8px" }}>
                <span className="gact">
                  <span className="gact-i">
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#1A73E8"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
                    </svg>
                  </span>
                  {"Call"}
                </span>
                <span className="gact">
                  <span className="gact-i">
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#1A73E8"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 2l9.5 9.5L12 21 2.5 11.5z" />
                      <path d="M9 13v-2a2 2 0 0 1 2-2h4M13 7l2 2-2 2" />
                    </svg>
                  </span>
                  {"Directions"}
                </span>
                <span className="gact">
                  <span className="gact-i">
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#1A73E8"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="9" />
                      <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
                    </svg>
                  </span>
                  {"Website"}
                </span>
                <span className="gact">
                  <span className="gact-i">
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="#1A73E8"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.2A8.5 8.5 0 1 1 21 12z" />
                    </svg>
                  </span>
                  {"WhatsApp"}
                </span>
              </div>{" "}
              <div role="tablist" aria-label="Listing sections" style={{ display: "flex", gap: "4px", borderBottom: "1px solid #E8EAED" }}>
                <button type="button" role="tab" className={v.gm.c0} aria-selected={v.gm.a0} onClick={v.gm.p0}>
                  {"Overview"}
                </button>
                <button type="button" role="tab" className={v.gm.c1} aria-selected={v.gm.a1} onClick={v.gm.p1}>
                  {"Reviews"}
                </button>
                <button type="button" role="tab" className={v.gm.c2} aria-selected={v.gm.a2} onClick={v.gm.p2}>
                  {"Photos"}
                </button>
                <button type="button" role="tab" className={v.gm.c3} aria-selected={v.gm.a3} onClick={v.gm.p3}>
                  {"Updates"}
                </button>
              </div>{" "}
              <div style={{ minHeight: "128px" }}>
                <div className="gp" style={{ display: v.gm.d0, flexDirection: "column", gap: "10px", fontSize: "14px", color: "#3C4043" }}>
                  {" "}
                  <span style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                      <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7z" fill="#1F4FE0" />
                      <circle cx="12" cy="9" r="2.6" fill="#FFFFFF" />
                    </svg>
                    {"Sector 7, Rohini, New Delhi 110085"}
                  </span>{" "}
                  <span style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                    <span style={{ width: "16px", textAlign: "center", color: "#1F4FE0" }}>{"◷"}</span>
                    <strong style={{ color: "#188038", fontWeight: "600" }}>{"Open"}</strong>
                    {"· Closes 10 PM"}
                  </span>{" "}
                  <span style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                    <span style={{ width: "16px", textAlign: "center", color: "#1F4FE0" }}>{"☏"}</span>
                    {"+91 98XXX XXXXX"}
                  </span>{" "}
                  <span style={{ display: "flex", flexWrap: "wrap", gap: "6px", paddingTop: "4px" }}>
                    <span style={{ fontSize: "12px", color: "#3C4043", background: "#F1F3F4", borderRadius: "999px", padding: "5px 10px" }}>
                      {"Dine-in"}
                    </span>
                    <span style={{ fontSize: "12px", color: "#3C4043", background: "#F1F3F4", borderRadius: "999px", padding: "5px 10px" }}>
                      {"Takeaway"}
                    </span>
                    <span style={{ fontSize: "12px", color: "#3C4043", background: "#F1F3F4", borderRadius: "999px", padding: "5px 10px" }}>
                      {"Free Wi-Fi"}
                    </span>
                    <span style={{ fontSize: "12px", color: "#3C4043", background: "#F1F3F4", borderRadius: "999px", padding: "5px 10px" }}>
                      {"UPI accepted"}
                    </span>
                  </span>{" "}
                </div>
                <div className="gp" style={{ display: v.gm.d1, flexDirection: "column", gap: "12px", fontSize: "14px", color: "#3C4043" }}>
                  {" "}
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <span
                        style={{
                          width: "26px",
                          height: "26px",
                          borderRadius: "50%",
                          background: "#C9D5FF",
                          color: "#1F4FE0",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "12px",
                          fontWeight: "600",
                        }}
                      >
                        {"A"}
                      </span>
                      <strong style={{ fontWeight: "600", color: "#202124" }}>{"Aman K."}</strong>
                      <span style={{ display: "flex" }}>
                        <svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true">
                          <path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z" fill="#FBBC04" />
                        </svg>
                        <svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true">
                          <path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z" fill="#FBBC04" />
                        </svg>
                        <svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true">
                          <path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z" fill="#FBBC04" />
                        </svg>
                        <svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true">
                          <path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z" fill="#FBBC04" />
                        </svg>
                        <svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true">
                          <path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z" fill="#FBBC04" />
                        </svg>
                      </span>
                    </span>
                    <span>{"Best cold brew in Rohini. Fresh beans every Friday."}</span>
                  </div>{" "}
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "4px",
                      marginLeft: "34px",
                      padding: "10px 12px",
                      borderRadius: "12px",
                      background: "#F1F3F4",
                    }}
                  >
                    <strong style={{ fontSize: "12px", fontWeight: "600", color: "#202124" }}>{"Response from the owner"}</strong>
                    <span style={{ fontSize: "13px" }}>{"Thank you, Aman! See you on Friday."}</span>
                  </div>{" "}
                </div>
                <div className="gp" style={{ display: v.gm.d2, gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "8px" }}>
                  <span style={{ aspectRatio: "1", borderRadius: "12px", background: "linear-gradient(135deg, #C48A4A, #6B3E1E)" }} />
                  <span style={{ aspectRatio: "1", borderRadius: "12px", background: "linear-gradient(135deg, #E8D5B5, #B9874F)" }} />
                  <span style={{ aspectRatio: "1", borderRadius: "12px", background: "linear-gradient(135deg, #2C2016, #7A4A26)" }} />
                  <span style={{ aspectRatio: "1", borderRadius: "12px", background: "linear-gradient(135deg, #F3E3C7, #D9A15C)" }} />
                  <span style={{ aspectRatio: "1", borderRadius: "12px", background: "linear-gradient(135deg, #8E5B32, #3B2414)" }} />
                  <span style={{ aspectRatio: "1", borderRadius: "12px", background: "linear-gradient(135deg, #D8C3A0, #7F5530)" }} />
                </div>
                <div className="gp" style={{ display: v.gm.d3, gap: "12px", alignItems: "flex-start", fontSize: "14px", color: "#3C4043" }}>
                  {" "}
                  <span
                    style={{
                      width: "84px",
                      height: "84px",
                      flex: "none",
                      borderRadius: "12px",
                      background: "linear-gradient(135deg, #C48A4A, #6B3E1E)",
                    }}
                  />{" "}
                  <span style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <strong style={{ fontWeight: "600", color: "#202124" }}>{"Coorg Washed is back"}</strong>
                    <span>{"Our Friday roast returns this week. Order ahead on WhatsApp."}</span>
                    <span style={{ alignSelf: "flex-start", fontSize: "13px", fontWeight: "600", color: "#1A73E8" }}>{"Order online"}</span>
                  </span>{" "}
                </div>
              </div>{" "}
            </div>{" "}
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
          paddingTop: "clamp(63px, 10.94vw, 140px)",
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
          <div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "760px" }}>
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
              {"Everything your listing needs to win the map."}
            </h2>
          </div>{" "}
          <p style={{ margin: "0", maxWidth: "380px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
            {"Set up once, then kept fresh every week, because Google favours profiles that stay active."}
          </p>{" "}
        </div>{" "}
        <div className="gm-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "20px" }}>
          {" "}
          <div
            className="card reveal"
            style={{
              gridColumn: "span 1",
              background: "linear-gradient(180deg, #FFFFFF, #F8F9FC)",
              border: "1px solid #E4E8F1",
              color: "#0A0D1A",
              borderRadius: "28px",
              padding: "28px",
              display: "flex",
              flexDirection: "column",
              gap: "14px",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {" "}
            <span
              style={{
                width: "46px",
                height: "46px",
                borderRadius: "14px",
                background: "#EEF2FE",
                color: "#1F4FE0",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg
                viewBox="0 0 24 24"
                width="22"
                height="22"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z" />
                <path d="M8.5 12l2.5 2.5 4.5-5" />
              </svg>
            </span>{" "}
            <span
              style={{
                fontFamily: "var(--font-inter-tight), sans-serif",
                fontWeight: "600",
                fontSize: "23px",
                letterSpacing: "-0.02em",
                color: "#0A0D1A",
              }}
            >
              {"Setup and verification"}
            </span>{" "}
            <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A6178" }}>
              {"New profile created, or your old one claimed. We handle Google’s verification steps with you."}
            </span>{" "}
          </div>{" "}
          <div
            className="card reveal"
            style={{
              gridColumn: "span 2",
              background: "linear-gradient(180deg, #FFFFFF, #F8F9FC)",
              border: "1px solid #E4E8F1",
              color: "#0A0D1A",
              borderRadius: "28px",
              padding: "28px",
              display: "flex",
              flexDirection: "column",
              gap: "14px",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {" "}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "8px",
                padding: "14px",
                borderRadius: "16px",
                background: "#FFFFFF",
                border: "1px solid #E4E8F1",
              }}
            >
              <span style={{ display: "flex", justifyContent: "space-between", fontSize: "13px" }}>
                <span style={{ color: "#5A6178" }}>{"Category"}</span>
                <span className="chk" style={{ "--i": "0", fontWeight: "600", color: "#0F8F74" } as CSSProperties}>
                  {"✓ Coffee shop"}
                </span>
              </span>
              <span style={{ display: "flex", justifyContent: "space-between", fontSize: "13px" }}>
                <span style={{ color: "#5A6178" }}>{"Hours"}</span>
                <span className="chk" style={{ "--i": "1", fontWeight: "600", color: "#0F8F74" } as CSSProperties}>
                  {"✓ 8 AM – 10 PM"}
                </span>
              </span>
              <span style={{ display: "flex", justifyContent: "space-between", fontSize: "13px" }}>
                <span style={{ color: "#5A6178" }}>{"Services"}</span>
                <span className="chk" style={{ "--i": "2", fontWeight: "600", color: "#0F8F74" } as CSSProperties}>
                  {"✓ 12 added"}
                </span>
              </span>
              <span style={{ display: "flex", justifyContent: "space-between", fontSize: "13px" }}>
                <span style={{ color: "#5A6178" }}>{"Area served"}</span>
                <span className="chk" style={{ "--i": "3", fontWeight: "600", color: "#0F8F74" } as CSSProperties}>
                  {"✓ Rohini, Pitampura"}
                </span>
              </span>
            </div>{" "}
            <span
              style={{
                width: "46px",
                height: "46px",
                borderRadius: "14px",
                background: "#EEF2FE",
                color: "#1F4FE0",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg
                viewBox="0 0 24 24"
                width="22"
                height="22"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="4" y="3" width="16" height="18" rx="3" />
                <path d="M8 8h8M8 12h8M8 16h5" />
              </svg>
            </span>{" "}
            <span
              style={{
                fontFamily: "var(--font-inter-tight), sans-serif",
                fontWeight: "600",
                fontSize: "23px",
                letterSpacing: "-0.02em",
                color: "#0A0D1A",
              }}
            >
              {"A complete profile"}
            </span>{" "}
            <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A6178" }}>
              {"The right categories, services, hours, area and attributes, written so Google and customers understand you."}
            </span>{" "}
          </div>{" "}
          <div
            className="card reveal"
            style={{
              gridColumn: "span 2",
              backgroundColor: "#0A0F24",
              backgroundImage: "radial-gradient(rgba(143,169,255,0.10) 1px, transparent 1.4px)",
              backgroundSize: "28px 28px",
              color: "#EEF1FF",
              border: "1px solid #1E2748",
              borderRadius: "28px",
              padding: "28px",
              display: "flex",
              flexDirection: "column",
              gap: "14px",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {" "}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "16px",
                padding: "14px 16px",
                borderRadius: "16px",
                background: "rgba(255,255,255,0.05)",
                border: "1px solid #222B52",
              }}
            >
              <span style={{ fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "600", fontSize: "40px", color: "#FFFFFF" }}>
                {"4.8"}
              </span>
              <span style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <span style={{ display: "flex" }}>
                  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                    <path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z" fill="#FBBC04" />
                  </svg>
                  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                    <path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z" fill="#FBBC04" />
                  </svg>
                  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                    <path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z" fill="#FBBC04" />
                  </svg>
                  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                    <path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z" fill="#FBBC04" />
                  </svg>
                  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                    <path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z" fill="#FBBC04" />
                  </svg>
                </span>
                <span style={{ fontSize: "12px", color: "#A3ABCF" }}>{"Every review answered within 48 hours"}</span>
              </span>
              <span
                style={{
                  marginLeft: "auto",
                  fontSize: "11px",
                  fontWeight: "600",
                  color: "#8FA9FF",
                  background: "rgba(143,169,255,0.12)",
                  borderRadius: "999px",
                  padding: "4px 9px",
                }}
              >
                {"Example"}
              </span>
            </div>{" "}
            <span
              style={{
                width: "46px",
                height: "46px",
                borderRadius: "14px",
                background: "#1F4FE0",
                color: "#FFFFFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg
                viewBox="0 0 24 24"
                width="22"
                height="22"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6L12 16.8 6.6 19.6l1.1-6L3.2 9.4l6.1-.8z" />
              </svg>
            </span>{" "}
            <span
              style={{
                fontFamily: "var(--font-inter-tight), sans-serif",
                fontWeight: "600",
                fontSize: "23px",
                letterSpacing: "-0.02em",
                color: "#FFFFFF",
              }}
            >
              {"Reviews that build trust"}
            </span>{" "}
            <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#A3ABCF" }}>
              {"A review link and QR code for your counter, and a polite reply to every review, good or bad."}
            </span>{" "}
          </div>{" "}
          <div
            className="card reveal"
            style={{
              gridColumn: "span 1",
              background: "linear-gradient(180deg, #FFFFFF, #F8F9FC)",
              border: "1px solid #E4E8F1",
              color: "#0A0D1A",
              borderRadius: "28px",
              padding: "28px",
              display: "flex",
              flexDirection: "column",
              gap: "14px",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {" "}
            <span
              style={{
                width: "46px",
                height: "46px",
                borderRadius: "14px",
                background: "#EEF2FE",
                color: "#1F4FE0",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg
                viewBox="0 0 24 24"
                width="22"
                height="22"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="6" width="18" height="14" rx="3" />
                <circle cx="12" cy="13" r="3.5" />
                <path d="M8 6l1.5-2h5L16 6" />
              </svg>
            </span>{" "}
            <span
              style={{
                fontFamily: "var(--font-inter-tight), sans-serif",
                fontWeight: "600",
                fontSize: "23px",
                letterSpacing: "-0.02em",
                color: "#0A0D1A",
              }}
            >
              {"Photos and weekly posts"}
            </span>{" "}
            <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A6178" }}>
              {"Fresh photos and Google posts for offers, events and new products, so your profile never looks closed."}
            </span>{" "}
          </div>{" "}
          <div
            className="card reveal"
            style={{
              gridColumn: "span 1",
              background: "linear-gradient(180deg, #FFFFFF, #F8F9FC)",
              border: "1px solid #E4E8F1",
              color: "#0A0D1A",
              borderRadius: "28px",
              padding: "28px",
              display: "flex",
              flexDirection: "column",
              gap: "14px",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {" "}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
              <span
                style={{
                  fontSize: "12px",
                  fontWeight: "600",
                  color: "#1F4FE0",
                  background: "#EEF2FE",
                  borderRadius: "999px",
                  padding: "6px 10px",
                }}
              >
                {"Google"}
              </span>
              <span
                style={{
                  fontSize: "12px",
                  fontWeight: "600",
                  color: "#1F4FE0",
                  background: "#EEF2FE",
                  borderRadius: "999px",
                  padding: "6px 10px",
                }}
              >
                {"Apple Maps"}
              </span>
              <span
                style={{
                  fontSize: "12px",
                  fontWeight: "600",
                  color: "#1F4FE0",
                  background: "#EEF2FE",
                  borderRadius: "999px",
                  padding: "6px 10px",
                }}
              >
                {"Bing"}
              </span>
              <span
                style={{
                  fontSize: "12px",
                  fontWeight: "600",
                  color: "#1F4FE0",
                  background: "#EEF2FE",
                  borderRadius: "999px",
                  padding: "6px 10px",
                }}
              >
                {"Justdial"}
              </span>
              <span
                style={{
                  fontSize: "12px",
                  fontWeight: "600",
                  color: "#1F4FE0",
                  background: "#EEF2FE",
                  borderRadius: "999px",
                  padding: "6px 10px",
                }}
              >
                {"Sulekha"}
              </span>
              <span
                style={{
                  fontSize: "12px",
                  fontWeight: "600",
                  color: "#1F4FE0",
                  background: "#EEF2FE",
                  borderRadius: "999px",
                  padding: "6px 10px",
                }}
              >
                {"IndiaMART"}
              </span>
            </div>{" "}
            <span
              style={{
                width: "46px",
                height: "46px",
                borderRadius: "14px",
                background: "#EEF2FE",
                color: "#1F4FE0",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg
                viewBox="0 0 24 24"
                width="22"
                height="22"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="7" height="7" rx="2" />
                <rect x="14" y="3" width="7" height="7" rx="2" />
                <rect x="3" y="14" width="7" height="7" rx="2" />
                <rect x="14" y="14" width="7" height="7" rx="2" />
              </svg>
            </span>{" "}
            <span
              style={{
                fontFamily: "var(--font-inter-tight), sans-serif",
                fontWeight: "600",
                fontSize: "23px",
                letterSpacing: "-0.02em",
                color: "#0A0D1A",
              }}
            >
              {"Same details everywhere"}
            </span>{" "}
            <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A6178" }}>
              {"Your name, address and phone matched on the directories people and Google check."}
            </span>{" "}
          </div>{" "}
          <div
            className="card reveal"
            style={{
              gridColumn: "span 1",
              background: "linear-gradient(180deg, #FFFFFF, #F8F9FC)",
              border: "1px solid #E4E8F1",
              color: "#0A0D1A",
              borderRadius: "28px",
              padding: "28px",
              display: "flex",
              flexDirection: "column",
              gap: "14px",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {" "}
            <span
              style={{
                width: "46px",
                height: "46px",
                borderRadius: "14px",
                background: "#EEF2FE",
                color: "#1F4FE0",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg
                viewBox="0 0 24 24"
                width="22"
                height="22"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
              </svg>
            </span>{" "}
            <span
              style={{
                fontFamily: "var(--font-inter-tight), sans-serif",
                fontWeight: "600",
                fontSize: "23px",
                letterSpacing: "-0.02em",
                color: "#0A0D1A",
              }}
            >
              {"A plain monthly report"}
            </span>{" "}
            <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A6178" }}>
              {"Calls, direction requests, website clicks and the searches that found you, in one page."}
            </span>{" "}
          </div>{" "}
          <div
            className="card reveal"
            style={{
              gridColumn: "span 1",
              background: "linear-gradient(180deg, #FFFFFF, #F8F9FC)",
              border: "1px solid #E4E8F1",
              color: "#0A0D1A",
              borderRadius: "28px",
              padding: "28px",
              display: "flex",
              flexDirection: "column",
              gap: "14px",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {" "}
            <span
              style={{
                width: "46px",
                height: "46px",
                borderRadius: "14px",
                background: "#EEF2FE",
                color: "#1F4FE0",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg
                viewBox="0 0 24 24"
                width="22"
                height="22"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z" />
                <path d="M8.5 12l2.5 2.5 4.5-5" />
              </svg>
            </span>{" "}
            <span
              style={{
                fontFamily: "var(--font-inter-tight), sans-serif",
                fontWeight: "600",
                fontSize: "23px",
                letterSpacing: "-0.02em",
                color: "#0A0D1A",
              }}
            >
              {"Fixes and protection"}
            </span>{" "}
            <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A6178" }}>
              {"Duplicate, suspended or edited listings sorted out, and unwanted edits from others caught early."}
            </span>{" "}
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
          paddingTop: "clamp(63px, 10.94vw, 140px)",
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
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "13px", letterSpacing: "0.14em", color: "#1F4FE0" }}>
              {"THE MAP PACK"}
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
              {"Not "}
              <span className="strike">{"page two"}</span>
              {"."}
              <br />
              {"The top three."}
            </h2>
          </div>{" "}
          <p style={{ margin: "0", maxWidth: "380px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
            {
              "When someone searches “near me”, Google shows three businesses on a map before any website. That’s where the calls come from."
            }
          </p>{" "}
        </div>{" "}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: "16px" }}>
          {" "}
          <div
            className="reveal"
            style={{ borderRadius: "28px", padding: "28px", background: "#1B2240", display: "flex", flexDirection: "column", gap: "10px" }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontFamily: "var(--font-jetbrains), monospace",
                fontSize: "12px",
                letterSpacing: "0.14em",
                color: "#8A93B8",
                paddingBottom: "6px",
              }}
            >
              <span>{"BEFORE · “COFFEE NEAR ROHINI”"}</span>
              <span>{"Half-filled profile"}</span>
            </div>
            <span
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: "12px 14px",
                borderRadius: "14px",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid #222B52",
                fontSize: "14px",
                color: "#A3ABCF",
              }}
            >
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", width: "22px" }}>{"01"}</span>
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7z" fill="#4A5784" />
                <circle cx="12" cy="9" r="2.6" fill="#FFFFFF" />
              </svg>
              <span style={{ flex: "1" }}>{"Bean There Café"}</span>
            </span>
            <span
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: "12px 14px",
                borderRadius: "14px",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid #222B52",
                fontSize: "14px",
                color: "#A3ABCF",
              }}
            >
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", width: "22px" }}>{"02"}</span>
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7z" fill="#4A5784" />
                <circle cx="12" cy="9" r="2.6" fill="#FFFFFF" />
              </svg>
              <span style={{ flex: "1" }}>{"Rohini Brew House"}</span>
            </span>
            <span
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: "12px 14px",
                borderRadius: "14px",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid #222B52",
                fontSize: "14px",
                color: "#A3ABCF",
              }}
            >
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", width: "22px" }}>{"03"}</span>
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7z" fill="#4A5784" />
                <circle cx="12" cy="9" r="2.6" fill="#FFFFFF" />
              </svg>
              <span style={{ flex: "1" }}>{"The Daily Grind"}</span>
            </span>
            <span
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: "12px 14px",
                borderRadius: "14px",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid #222B52",
                fontSize: "14px",
                color: "#A3ABCF",
              }}
            >
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", width: "22px" }}>{"04"}</span>
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7z" fill="#4A5784" />
                <circle cx="12" cy="9" r="2.6" fill="#FFFFFF" />
              </svg>
              <span style={{ flex: "1" }}>{"Cup & Co."}</span>
            </span>
            <span style={{ textAlign: "center", fontSize: "13px", color: "#4A5784" }}>{"· · ·"}</span>
            <span
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: "12px 14px",
                borderRadius: "14px",
                background: "#1F4FE0",
                border: "1px solid #3B6BFF",
                fontSize: "14px",
                color: "#FFFFFF",
              }}
            >
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", width: "22px" }}>{"09"}</span>
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7z" fill="#22D3EE" />
                <circle cx="12" cy="9" r="2.6" fill="#FFFFFF" />
              </svg>
              <span style={{ flex: "1" }}>{"Halfmoon Coffee"}</span>
              <strong style={{ fontSize: "12px", fontWeight: "600" }}>{"You"}</strong>
            </span>
          </div>{" "}
          <div
            className="reveal"
            style={{
              borderRadius: "28px",
              padding: "28px",
              backgroundColor: "#0A0F24",
              backgroundImage: "radial-gradient(rgba(143,169,255,0.10) 1px, transparent 1.4px)",
              backgroundSize: "28px 28px",
              boxShadow: "0 30px 60px -30px rgba(31,79,224,0.5)",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                fontFamily: "var(--font-jetbrains), monospace",
                fontSize: "12px",
                letterSpacing: "0.14em",
                color: "#8FA9FF",
                paddingBottom: "6px",
              }}
            >
              <span>{"AFTER · SAME SEARCH"}</span>
              <span
                style={{
                  fontFamily: "var(--font-inter), sans-serif",
                  letterSpacing: "0",
                  fontSize: "11px",
                  fontWeight: "600",
                  color: "#FFFFFF",
                  background: "#1F4FE0",
                  borderRadius: "999px",
                  padding: "4px 9px",
                }}
              >
                {"Example"}
              </span>
            </div>
            <span
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: "12px 14px",
                borderRadius: "14px",
                background: "#1F4FE0",
                border: "1px solid #3B6BFF",
                fontSize: "14px",
                color: "#FFFFFF",
              }}
            >
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", width: "22px" }}>{"01"}</span>
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7z" fill="#22D3EE" />
                <circle cx="12" cy="9" r="2.6" fill="#FFFFFF" />
              </svg>
              <span style={{ flex: "1" }}>{"Halfmoon Coffee"}</span>
              <strong style={{ fontSize: "12px", fontWeight: "600" }}>{"You"}</strong>
            </span>
            <span
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: "12px 14px",
                borderRadius: "14px",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid #222B52",
                fontSize: "14px",
                color: "#A3ABCF",
              }}
            >
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", width: "22px" }}>{"02"}</span>
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7z" fill="#4A5784" />
                <circle cx="12" cy="9" r="2.6" fill="#FFFFFF" />
              </svg>
              <span style={{ flex: "1" }}>{"Bean There Café"}</span>
            </span>
            <span
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: "12px 14px",
                borderRadius: "14px",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid #222B52",
                fontSize: "14px",
                color: "#A3ABCF",
              }}
            >
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", width: "22px" }}>{"03"}</span>
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7z" fill="#4A5784" />
                <circle cx="12" cy="9" r="2.6" fill="#FFFFFF" />
              </svg>
              <span style={{ flex: "1" }}>{"Rohini Brew House"}</span>
            </span>
            <span
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: "12px 14px",
                borderRadius: "14px",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid #222B52",
                fontSize: "14px",
                color: "#A3ABCF",
              }}
            >
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", width: "22px" }}>{"04"}</span>
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7z" fill="#4A5784" />
                <circle cx="12" cy="9" r="2.6" fill="#FFFFFF" />
              </svg>
              <span style={{ flex: "1" }}>{"The Daily Grind"}</span>
            </span>
            <span style={{ fontSize: "13px", color: "#A3ABCF", paddingTop: "6px" }}>
              {"Rankings depend on distance, relevance and reviews. We work on the parts you control."}
            </span>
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
              {"From hidden to found, step by step."}
            </h2>
          </div>{" "}
          <p style={{ margin: "0", maxWidth: "360px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
            {"Most profiles are set up in the first week. Then we keep them active every month."}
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
              {"Audit"}
            </span>{" "}
            <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>
              {"We check your listing, rivals and the searches you should show up for."}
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
              {"Claim & verify"}
            </span>{" "}
            <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>
              {"We create or claim the profile and help you through Google’s check."}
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
              {"Optimise"}
            </span>{" "}
            <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>
              {"Categories, services, hours, photos and description, done properly."}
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
              {"Post & reply"}
            </span>{" "}
            <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>
              {"Weekly posts, new photos and replies to every review."}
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
              {"Report"}
            </span>{" "}
            <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>
              {"A monthly page of calls, directions and searches."}
            </span>{" "}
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
          gap: "44px",
        }}
      >
        {" "}
        <div
          className="reveal"
          style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "20px" }}
        >
          {" "}
          <div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "760px" }}>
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
              {"One set-up fee. Then a small monthly plan."}
            </h2>
          </div>{" "}
          <p style={{ margin: "0", maxWidth: "380px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
            {"Google doesn’t charge for the profile. You pay us for the work, quoted upfront, GST included."}
          </p>{" "}
        </div>{" "}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "20px" }}>
          {" "}
          <div
            className="card reveal"
            style={{
              background: "#FFFFFF",
              border: "1px solid #E4E8F1",
              borderRadius: "28px",
              padding: "30px",
              display: "flex",
              flexDirection: "column",
              gap: "18px",
            }}
          >
            {" "}
            <span
              style={{ fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "600", fontSize: "24px", letterSpacing: "-0.02em" }}
            >
              {"Set-up"}
            </span>{" "}
            <span style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              <span style={{ fontSize: "13px", color: "#8A90A6" }}>{"Starting from"}</span>
              <span
                style={{
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: "600",
                  fontSize: "44px",
                  letterSpacing: "-0.035em",
                }}
              >
                {"₹[X,XXX]"}
              </span>
              <span style={{ fontSize: "13px", color: "#8A90A6" }}>{"One-time · GST included"}</span>
            </span>{" "}
            <ul style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "10px" }}>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5", color: "#0A0D1A" }}>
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
                {"Profile created or claimed"}
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5", color: "#0A0D1A" }}>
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
                {"Help with verification"}
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5", color: "#0A0D1A" }}>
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
                {"Full profile with photos"}
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5", color: "#0A0D1A" }}>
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
                {"Review link and QR code"}
              </li>
            </ul>{" "}
            <a
              href="#contact"
              style={{
                marginTop: "auto",
                alignSelf: "flex-start",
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
              {"Get my quote "}
              <span aria-hidden="true">{"→"}</span>
            </a>{" "}
          </div>{" "}
          <div
            className="card reveal dk"
            style={{
              background: "#0A0F24",
              border: "1px solid #1E2748",
              borderRadius: "28px",
              padding: "30px",
              display: "flex",
              flexDirection: "column",
              gap: "18px",
              color: "#EEF1FF",
            }}
          >
            {" "}
            <span
              style={{
                fontFamily: "var(--font-inter-tight), sans-serif",
                fontWeight: "600",
                fontSize: "24px",
                letterSpacing: "-0.02em",
                color: "#FFFFFF",
              }}
            >
              {"Monthly management"}
            </span>{" "}
            <span style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              <span style={{ fontSize: "13px", color: "#8FA9FF" }}>{"Starting from"}</span>
              <span
                style={{
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: "600",
                  fontSize: "44px",
                  letterSpacing: "-0.035em",
                  color: "#FFFFFF",
                }}
              >
                {"₹[X,XXX]/mo"}
              </span>
              <span style={{ fontSize: "13px", color: "#8FA9FF" }}>{"GST included · cancel any month"}</span>
            </span>{" "}
            <ul style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "10px" }}>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5", color: "#C9D0EC" }}>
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
                {"Weekly Google posts"}
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5", color: "#C9D0EC" }}>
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
                {"Replies to every review"}
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5", color: "#C9D0EC" }}>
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
                {"New photos each month"}
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5", color: "#C9D0EC" }}>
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
                {"Directory listings kept matched"}
              </li>
              <li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5", color: "#C9D0EC" }}>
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
            <a
              href="#contact"
              style={{
                marginTop: "auto",
                alignSelf: "flex-start",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                background: "#1F4FE0",
                color: "#FFFFFF",
                textDecoration: "none",
                fontWeight: "600",
                fontSize: "15px",
                padding: "12px 20px",
                borderRadius: "999px",
              }}
            >
              {"Get my quote "}
              <span aria-hidden="true">{"→"}</span>
            </a>{" "}
          </div>{" "}
          <div
            className="card reveal"
            style={{
              background: "linear-gradient(160deg, #EEF2FE, #F4F6FB)",
              border: "1px solid #DCE4FB",
              borderRadius: "28px",
              padding: "30px",
              display: "flex",
              flexDirection: "column",
              gap: "14px",
            }}
          >
            {" "}
            <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#1F4FE0" }}>
              {"WANT MORE THAN THE MAP?"}
            </span>{" "}
            <span
              style={{ fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "600", fontSize: "26px", letterSpacing: "-0.025em" }}
            >
              {"Add SEO for your website."}
            </span>{" "}
            <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A6178" }}>
              {"Your profile wins “near me” searches. SEO wins the rest, including AI answers."}
            </span>{" "}
            <Link
              href="/services/search-engine-optimization"
              style={{
                marginTop: "auto",
                alignSelf: "flex-start",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                background: "#FFFFFF",
                color: "#1F4FE0",
                textDecoration: "none",
                fontWeight: "600",
                fontSize: "15px",
                padding: "12px 20px",
                borderRadius: "999px",
                border: "1px solid #DCE4FB",
              }}
            >
              {"SEO & AI SEO "}
              <span aria-hidden="true">{"→"}</span>
            </Link>{" "}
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
          paddingTop: "clamp(59px, 10.16vw, 130px)",
          paddingBottom: "clamp(40px, 6.25vw, 80px)",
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
                  {"Free."}
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "24px",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {"Does Google charge for the profile?"}
                </span>
              </span>
              <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                {"+"}
              </span>
            </summary>{" "}
            <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
              {"No. The profile itself is free from Google. Our fee covers the set-up and ongoing work."}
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
                  {"Usually days."}
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "24px",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {"How long does verification take?"}
                </span>
              </span>
              <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                {"+"}
              </span>
            </summary>{" "}
            <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
              {
                "Often a few days, sometimes longer. Google chooses the method, such as a video, phone or postcard check, and we guide you through it."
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
                  {"Can you guarantee the top spot?"}
                </span>
              </span>
              <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                {"+"}
              </span>
            </summary>{" "}
            <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
              {
                "Nobody honestly can. Google ranks by distance, relevance and reputation. We improve everything you control and show you the results each month."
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
                  {"Who owns the profile?"}
                </span>
              </span>
              <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                {"+"}
              </span>
            </summary>{" "}
            <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
              {"Always you. You stay the owner, and we’re added as a manager you can remove any time."}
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
                  {"Often, yes."}
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "24px",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {"Can you fix a suspended or duplicate listing?"}
                </span>
              </span>
              <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                {"+"}
              </span>
            </summary>{" "}
            <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
              {"We find what caused it, fix the details and request reinstatement or a merge through Google’s support."}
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
                  {"Not always."}
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "24px",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {"Do you need my shop’s address?"}
                </span>
              </span>
              <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                {"+"}
              </span>
            </summary>{" "}
            <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
              {"Only if customers visit you. Service businesses can hide the address and show the areas they serve instead."}
            </p>{" "}
          </details>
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
        <ServiceContact service="Google Business Profile" topic="your Google Business Profile" path="/services/google-business-profile" />{" "}
      </section>{" "}
    </div>
  );
}
