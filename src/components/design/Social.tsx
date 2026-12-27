"use client";
// Generated from the design export (Social). Edit the copy here; layout and styles come from the design.
/* eslint-disable @typescript-eslint/no-explicit-any, @next/next/no-img-element */
import { type CSSProperties } from "react";
import Link from "next/link";
import { useDC } from "./dc";
import { Component } from "./Social.logic";
import "./Social.css";

export function SocialPage() {
  const { prRef, hwRef, ...v }: any = useDC(Component);
  return (
    <div
      className="dz dz-social"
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
            {"SOCIAL MEDIA MANAGEMENT · NEW DELHI"}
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
            {"Your social media, "}
            <span style={{ color: "#1F4FE0" }}>{"handled."}</span>
            {" Every week."}
          </h1>{" "}
          <p className="up d2" style={{ margin: "0", maxWidth: "520px", fontSize: "19px", lineHeight: "1.6", color: "#5A6178" }}>
            {
              "We plan the month, design the posts, write the captions, schedule everything and reply to comments, so your pages stay active while you run the business."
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
              {"What we handle"}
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
                  src="/design/d2d12f5b7903.svg"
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
                  src="/design/19e69bbc2661.svg"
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
                  src="/design/059840289720.svg"
                  alt=""
                  width="18"
                  height="18"
                  style={{ width: "18px", height: "18px", display: "block", flex: "none" }}
                />
              </span>
            </span>
            <span style={{ fontSize: "14px", color: "#5A6178" }}>{"Instagram, Facebook, LinkedIn and more"}</span>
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
                padding: "14px",
                display: "flex",
                flexDirection: "column",
                gap: "6px",
              }}
            >
              {" "}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "2px 4px 8px" }}>
                <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <img
                    src="/design/059840289720.svg"
                    alt=""
                    width="16"
                    height="16"
                    style={{ width: "16px", height: "16px", display: "block", flex: "none" }}
                  />
                  <strong style={{ fontSize: "13px" }}>{"This week"}</strong>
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
                  {"Sample"}
                </span>
              </div>{" "}
              <div role="group" aria-label="Scheduled posts" style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <button
                  type="button"
                  className="eng-t"
                  onClick={v.eng.p0}
                  aria-pressed={v.eng.on0}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    width: "100%",
                    textAlign: "left",
                    borderRadius: "12px",
                    border: `1px solid ${v.eng.l0}`,
                    background: v.eng.b0,
                    padding: "8px 10px",
                    cursor: "pointer",
                    fontFamily: "var(--font-inter), sans-serif",
                    transition: "background .3s, border-color .3s",
                  }}
                >
                  {" "}
                  <span
                    style={{
                      width: "34px",
                      flex: "none",
                      display: "flex",
                      flexDirection: "column",
                      fontFamily: "var(--font-jetbrains), monospace",
                      fontSize: "10px",
                      color: "#5A6178",
                    }}
                  >
                    <strong style={{ fontSize: "11px", color: "#0A0D1A" }}>{"Mon"}</strong>
                    {"9:30"}
                  </span>{" "}
                  <span
                    style={{
                      width: "22px",
                      height: "22px",
                      flex: "none",
                      borderRadius: "6px",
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
                      width="13"
                      height="13"
                      style={{ width: "13px", height: "13px", display: "block", flex: "none" }}
                    />
                  </span>{" "}
                  <span
                    style={{
                      flex: "1",
                      minWidth: "0",
                      fontSize: "12.5px",
                      fontWeight: "600",
                      color: "#0A0D1A",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {"Roast drop"}
                  </span>{" "}
                  <span
                    style={{
                      fontSize: "10px",
                      fontWeight: "600",
                      color: "#0F7A63",
                      background: "#E8F7F2",
                      borderRadius: "999px",
                      padding: "3px 7px",
                    }}
                  >
                    {"Scheduled"}
                  </span>{" "}
                </button>
                <button
                  type="button"
                  className="eng-t"
                  onClick={v.eng.p1}
                  aria-pressed={v.eng.on1}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    width: "100%",
                    textAlign: "left",
                    borderRadius: "12px",
                    border: `1px solid ${v.eng.l1}`,
                    background: v.eng.b1,
                    padding: "8px 10px",
                    cursor: "pointer",
                    fontFamily: "var(--font-inter), sans-serif",
                    transition: "background .3s, border-color .3s",
                  }}
                >
                  {" "}
                  <span
                    style={{
                      width: "34px",
                      flex: "none",
                      display: "flex",
                      flexDirection: "column",
                      fontFamily: "var(--font-jetbrains), monospace",
                      fontSize: "10px",
                      color: "#5A6178",
                    }}
                  >
                    <strong style={{ fontSize: "11px", color: "#0A0D1A" }}>{"Tue"}</strong>
                    {"6:00"}
                  </span>{" "}
                  <span
                    style={{
                      width: "22px",
                      height: "22px",
                      flex: "none",
                      borderRadius: "6px",
                      background: "#FFFFFF",
                      border: "1px solid #E4E8F1",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <img
                      src="/design/3bac409d851a.svg"
                      alt=""
                      width="13"
                      height="13"
                      style={{ width: "13px", height: "13px", display: "block", flex: "none" }}
                    />
                  </span>{" "}
                  <span
                    style={{
                      flex: "1",
                      minWidth: "0",
                      fontSize: "12.5px",
                      fontWeight: "600",
                      color: "#0A0D1A",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {"Brew guide"}
                  </span>{" "}
                  <span
                    style={{
                      fontSize: "10px",
                      fontWeight: "600",
                      color: "#0F7A63",
                      background: "#E8F7F2",
                      borderRadius: "999px",
                      padding: "3px 7px",
                    }}
                  >
                    {"Scheduled"}
                  </span>{" "}
                </button>
                <button
                  type="button"
                  className="eng-t"
                  onClick={v.eng.p2}
                  aria-pressed={v.eng.on2}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    width: "100%",
                    textAlign: "left",
                    borderRadius: "12px",
                    border: `1px solid ${v.eng.l2}`,
                    background: v.eng.b2,
                    padding: "8px 10px",
                    cursor: "pointer",
                    fontFamily: "var(--font-inter), sans-serif",
                    transition: "background .3s, border-color .3s",
                  }}
                >
                  {" "}
                  <span
                    style={{
                      width: "34px",
                      flex: "none",
                      display: "flex",
                      flexDirection: "column",
                      fontFamily: "var(--font-jetbrains), monospace",
                      fontSize: "10px",
                      color: "#5A6178",
                    }}
                  >
                    <strong style={{ fontSize: "11px", color: "#0A0D1A" }}>{"Wed"}</strong>
                    {"1:00"}
                  </span>{" "}
                  <span
                    style={{
                      width: "22px",
                      height: "22px",
                      flex: "none",
                      borderRadius: "6px",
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
                      width="13"
                      height="13"
                      style={{ width: "13px", height: "13px", display: "block", flex: "none" }}
                    />
                  </span>{" "}
                  <span
                    style={{
                      flex: "1",
                      minWidth: "0",
                      fontSize: "12.5px",
                      fontWeight: "600",
                      color: "#0A0D1A",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {"Review"}
                  </span>{" "}
                  <span
                    style={{
                      fontSize: "10px",
                      fontWeight: "600",
                      color: "#0F7A63",
                      background: "#E8F7F2",
                      borderRadius: "999px",
                      padding: "3px 7px",
                    }}
                  >
                    {"Scheduled"}
                  </span>{" "}
                </button>
                <button
                  type="button"
                  className="eng-t"
                  onClick={v.eng.p3}
                  aria-pressed={v.eng.on3}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    width: "100%",
                    textAlign: "left",
                    borderRadius: "12px",
                    border: `1px solid ${v.eng.l3}`,
                    background: v.eng.b3,
                    padding: "8px 10px",
                    cursor: "pointer",
                    fontFamily: "var(--font-inter), sans-serif",
                    transition: "background .3s, border-color .3s",
                  }}
                >
                  {" "}
                  <span
                    style={{
                      width: "34px",
                      flex: "none",
                      display: "flex",
                      flexDirection: "column",
                      fontFamily: "var(--font-jetbrains), monospace",
                      fontSize: "10px",
                      color: "#5A6178",
                    }}
                  >
                    <strong style={{ fontSize: "11px", color: "#0A0D1A" }}>{"Thu"}</strong>
                    {"11:00"}
                  </span>{" "}
                  <span
                    style={{
                      width: "22px",
                      height: "22px",
                      flex: "none",
                      borderRadius: "6px",
                      background: "#FFFFFF",
                      border: "1px solid #E4E8F1",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <span style={{ fontSize: "9px", fontWeight: "800", color: "#0A66C2" }}>{"in"}</span>
                  </span>{" "}
                  <span
                    style={{
                      flex: "1",
                      minWidth: "0",
                      fontSize: "12.5px",
                      fontWeight: "600",
                      color: "#0A0D1A",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {"Wholesale"}
                  </span>{" "}
                  <span
                    style={{
                      fontSize: "10px",
                      fontWeight: "600",
                      color: "#0F7A63",
                      background: "#E8F7F2",
                      borderRadius: "999px",
                      padding: "3px 7px",
                    }}
                  >
                    {"Scheduled"}
                  </span>{" "}
                </button>
                <button
                  type="button"
                  className="eng-t"
                  onClick={v.eng.p4}
                  aria-pressed={v.eng.on4}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    width: "100%",
                    textAlign: "left",
                    borderRadius: "12px",
                    border: `1px solid ${v.eng.l4}`,
                    background: v.eng.b4,
                    padding: "8px 10px",
                    cursor: "pointer",
                    fontFamily: "var(--font-inter), sans-serif",
                    transition: "background .3s, border-color .3s",
                  }}
                >
                  {" "}
                  <span
                    style={{
                      width: "34px",
                      flex: "none",
                      display: "flex",
                      flexDirection: "column",
                      fontFamily: "var(--font-jetbrains), monospace",
                      fontSize: "10px",
                      color: "#5A6178",
                    }}
                  >
                    <strong style={{ fontSize: "11px", color: "#0A0D1A" }}>{"Fri"}</strong>
                    {"8:00"}
                  </span>{" "}
                  <span
                    style={{
                      width: "22px",
                      height: "22px",
                      flex: "none",
                      borderRadius: "6px",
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
                      width="13"
                      height="13"
                      style={{ width: "13px", height: "13px", display: "block", flex: "none" }}
                    />
                  </span>{" "}
                  <span
                    style={{
                      flex: "1",
                      minWidth: "0",
                      fontSize: "12.5px",
                      fontWeight: "600",
                      color: "#0A0D1A",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {"Reel"}
                  </span>{" "}
                  <span
                    style={{
                      fontSize: "10px",
                      fontWeight: "600",
                      color: "#0F7A63",
                      background: "#E8F7F2",
                      borderRadius: "999px",
                      padding: "3px 7px",
                    }}
                  >
                    {"Scheduled"}
                  </span>{" "}
                </button>
                <button
                  type="button"
                  className="eng-t"
                  onClick={v.eng.p5}
                  aria-pressed={v.eng.on5}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    width: "100%",
                    textAlign: "left",
                    borderRadius: "12px",
                    border: `1px solid ${v.eng.l5}`,
                    background: v.eng.b5,
                    padding: "8px 10px",
                    cursor: "pointer",
                    fontFamily: "var(--font-inter), sans-serif",
                    transition: "background .3s, border-color .3s",
                  }}
                >
                  {" "}
                  <span
                    style={{
                      width: "34px",
                      flex: "none",
                      display: "flex",
                      flexDirection: "column",
                      fontFamily: "var(--font-jetbrains), monospace",
                      fontSize: "10px",
                      color: "#5A6178",
                    }}
                  >
                    <strong style={{ fontSize: "11px", color: "#0A0D1A" }}>{"Sat"}</strong>
                    {"10:00"}
                  </span>{" "}
                  <span
                    style={{
                      width: "22px",
                      height: "22px",
                      flex: "none",
                      borderRadius: "6px",
                      background: "#FFFFFF",
                      border: "1px solid #E4E8F1",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <img
                      src="/design/3bac409d851a.svg"
                      alt=""
                      width="13"
                      height="13"
                      style={{ width: "13px", height: "13px", display: "block", flex: "none" }}
                    />
                  </span>{" "}
                  <span
                    style={{
                      flex: "1",
                      minWidth: "0",
                      fontSize: "12.5px",
                      fontWeight: "600",
                      color: "#0A0D1A",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {"Event"}
                  </span>{" "}
                  <span
                    style={{
                      fontSize: "10px",
                      fontWeight: "600",
                      color: "#0F7A63",
                      background: "#E8F7F2",
                      borderRadius: "999px",
                      padding: "3px 7px",
                    }}
                  >
                    {"Scheduled"}
                  </span>{" "}
                </button>
                <button
                  type="button"
                  className="eng-t"
                  onClick={v.eng.p6}
                  aria-pressed={v.eng.on6}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    width: "100%",
                    textAlign: "left",
                    borderRadius: "12px",
                    border: `1px solid ${v.eng.l6}`,
                    background: v.eng.b6,
                    padding: "8px 10px",
                    cursor: "pointer",
                    fontFamily: "var(--font-inter), sans-serif",
                    transition: "background .3s, border-color .3s",
                  }}
                >
                  {" "}
                  <span
                    style={{
                      width: "34px",
                      flex: "none",
                      display: "flex",
                      flexDirection: "column",
                      fontFamily: "var(--font-jetbrains), monospace",
                      fontSize: "10px",
                      color: "#5A6178",
                    }}
                  >
                    <strong style={{ fontSize: "11px", color: "#0A0D1A" }}>{"Sun"}</strong>
                    {"7:30"}
                  </span>{" "}
                  <span
                    style={{
                      width: "22px",
                      height: "22px",
                      flex: "none",
                      borderRadius: "6px",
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
                      width="13"
                      height="13"
                      style={{ width: "13px", height: "13px", display: "block", flex: "none" }}
                    />
                  </span>{" "}
                  <span
                    style={{
                      flex: "1",
                      minWidth: "0",
                      fontSize: "12.5px",
                      fontWeight: "600",
                      color: "#0A0D1A",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {"Team"}
                  </span>{" "}
                  <span
                    style={{
                      fontSize: "10px",
                      fontWeight: "600",
                      color: "#0F7A63",
                      background: "#E8F7F2",
                      borderRadius: "999px",
                      padding: "3px 7px",
                    }}
                  >
                    {"Scheduled"}
                  </span>{" "}
                </button>
                <button
                  type="button"
                  className="eng-t"
                  onClick={v.eng.p7}
                  aria-pressed={v.eng.on7}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    width: "100%",
                    textAlign: "left",
                    borderRadius: "12px",
                    border: `1px solid ${v.eng.l7}`,
                    background: v.eng.b7,
                    padding: "8px 10px",
                    cursor: "pointer",
                    fontFamily: "var(--font-inter), sans-serif",
                    transition: "background .3s, border-color .3s",
                  }}
                >
                  {" "}
                  <span
                    style={{
                      width: "34px",
                      flex: "none",
                      display: "flex",
                      flexDirection: "column",
                      fontFamily: "var(--font-jetbrains), monospace",
                      fontSize: "10px",
                      color: "#5A6178",
                    }}
                  >
                    <strong style={{ fontSize: "11px", color: "#0A0D1A" }}>{"Mon"}</strong>
                    {"9:30"}
                  </span>{" "}
                  <span
                    style={{
                      width: "22px",
                      height: "22px",
                      flex: "none",
                      borderRadius: "6px",
                      background: "#FFFFFF",
                      border: "1px solid #E4E8F1",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <img
                      src="/design/d2d12f5b7903.svg"
                      alt=""
                      width="13"
                      height="13"
                      style={{ width: "13px", height: "13px", display: "block", flex: "none" }}
                    />
                  </span>{" "}
                  <span
                    style={{
                      flex: "1",
                      minWidth: "0",
                      fontSize: "12.5px",
                      fontWeight: "600",
                      color: "#0A0D1A",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {"Poll"}
                  </span>{" "}
                  <span
                    style={{
                      fontSize: "10px",
                      fontWeight: "600",
                      color: "#0F7A63",
                      background: "#E8F7F2",
                      borderRadius: "999px",
                      padding: "3px 7px",
                    }}
                  >
                    {"Scheduled"}
                  </span>{" "}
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
                  <div style={{ position: "absolute", inset: "0", display: "flex", flexDirection: "column", background: "#FFFFFF" }}>
                    {" "}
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
                      <strong style={{ fontSize: "11px" }}>{"halfmooncoffee"}</strong>
                      <span style={{ marginLeft: "auto", fontSize: "14px", color: "#5A6178" }}>{"···"}</span>
                    </div>{" "}
                    <div style={{ aspectRatio: "1", width: "100%", flex: "none" }}>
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
                    </div>{" "}
                    <div style={{ padding: "9px 12px", display: "flex", flexDirection: "column", gap: "5px" }}>
                      <span style={{ display: "flex", gap: "10px", fontSize: "15px" }}>
                        {"♡ "}
                        <span>{"💬"}</span> <span>{"➤"}</span>
                      </span>
                      <strong style={{ fontSize: "11px" }}>{"[XXX] likes"}</strong>
                      <span style={{ fontSize: "10.5px", lineHeight: "1.4", color: "#0A0D1A" }}>
                        <strong>{"halfmooncoffee"}</strong>
                        {" Coorg Washed is back. Out Friday."}
                      </span>
                    </div>{" "}
                  </div>
                </div>
                <div style={{ position: "absolute", inset: "0", opacity: v.eng.o1, transition: "opacity .5s" }}>
                  <div style={{ position: "absolute", inset: "0", display: "flex", flexDirection: "column", background: "#FFFFFF" }}>
                    {" "}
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
                      <strong style={{ fontSize: "11px" }}>{"halfmooncoffee"}</strong>
                      <span style={{ marginLeft: "auto", fontSize: "14px", color: "#5A6178" }}>{"···"}</span>
                    </div>{" "}
                    <div style={{ aspectRatio: "1", width: "100%", flex: "none" }}>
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
                    </div>{" "}
                    <div style={{ padding: "9px 12px", display: "flex", flexDirection: "column", gap: "5px" }}>
                      <span style={{ display: "flex", gap: "10px", fontSize: "15px" }}>
                        {"♡ "}
                        <span>{"💬"}</span> <span>{"➤"}</span>
                      </span>
                      <strong style={{ fontSize: "11px" }}>{"[XXX] likes"}</strong>
                      <span style={{ fontSize: "10.5px", lineHeight: "1.4", color: "#0A0D1A" }}>
                        <strong>{"halfmooncoffee"}</strong>
                        {" Pour-over at home, in four steps."}
                      </span>
                    </div>{" "}
                  </div>
                </div>
                <div style={{ position: "absolute", inset: "0", opacity: v.eng.o2, transition: "opacity .5s" }}>
                  <div style={{ position: "absolute", inset: "0", display: "flex", flexDirection: "column", background: "#FFFFFF" }}>
                    {" "}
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
                      <strong style={{ fontSize: "11px" }}>{"halfmooncoffee"}</strong>
                      <span style={{ marginLeft: "auto", fontSize: "14px", color: "#5A6178" }}>{"···"}</span>
                    </div>{" "}
                    <div style={{ aspectRatio: "1", width: "100%", flex: "none" }}>
                      <div
                        style={{
                          width: "100%",
                          height: "100%",
                          background: "#F2ECE1",
                          padding: "16px",
                          boxSizing: "border-box",
                          display: "flex",
                          flexDirection: "column",
                          justifyContent: "center",
                          gap: "10px",
                        }}
                      >
                        <span
                          style={{
                            fontFamily: "var(--font-inter-tight), sans-serif",
                            fontWeight: "600",
                            fontSize: "17px",
                            lineHeight: "1.15",
                            letterSpacing: "-0.02em",
                            color: "#1C1F1B",
                          }}
                        >
                          {"“Best flat white in Hauz Khas. Not even close.”"}
                        </span>
                        <span style={{ fontSize: "8px", color: "#6B6457" }}>{"— A regular, on Google"}</span>
                      </div>
                    </div>{" "}
                    <div style={{ padding: "9px 12px", display: "flex", flexDirection: "column", gap: "5px" }}>
                      <span style={{ display: "flex", gap: "10px", fontSize: "15px" }}>
                        {"♡ "}
                        <span>{"💬"}</span> <span>{"➤"}</span>
                      </span>
                      <strong style={{ fontSize: "11px" }}>{"[XXX] likes"}</strong>
                      <span style={{ fontSize: "10.5px", lineHeight: "1.4", color: "#0A0D1A" }}>
                        <strong>{"halfmooncoffee"}</strong>
                        {" Thank you for the kind words."}
                      </span>
                    </div>{" "}
                  </div>
                </div>
                <div style={{ position: "absolute", inset: "0", opacity: v.eng.o3, transition: "opacity .5s" }}>
                  <div style={{ position: "absolute", inset: "0", display: "flex", flexDirection: "column", background: "#FFFFFF" }}>
                    {" "}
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
                      <strong style={{ fontSize: "11px" }}>{"halfmooncoffee"}</strong>
                      <span style={{ marginLeft: "auto", fontSize: "14px", color: "#5A6178" }}>{"···"}</span>
                    </div>{" "}
                    <div style={{ aspectRatio: "1", width: "100%", flex: "none" }}>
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
                    </div>{" "}
                    <div style={{ padding: "9px 12px", display: "flex", flexDirection: "column", gap: "5px" }}>
                      <span style={{ display: "flex", gap: "10px", fontSize: "15px" }}>
                        {"♡ "}
                        <span>{"💬"}</span> <span>{"➤"}</span>
                      </span>
                      <strong style={{ fontSize: "11px" }}>{"[XXX] likes"}</strong>
                      <span style={{ fontSize: "10.5px", lineHeight: "1.4", color: "#0A0D1A" }}>
                        <strong>{"halfmooncoffee"}</strong>
                        {" Now roasting for [XX] cafés in Delhi."}
                      </span>
                    </div>{" "}
                  </div>
                </div>
                <div style={{ position: "absolute", inset: "0", opacity: v.eng.o4, transition: "opacity .5s" }}>
                  <div style={{ position: "absolute", inset: "0", display: "flex", flexDirection: "column", background: "#FFFFFF" }}>
                    {" "}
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
                      <strong style={{ fontSize: "11px" }}>{"halfmooncoffee"}</strong>
                      <span style={{ marginLeft: "auto", fontSize: "14px", color: "#5A6178" }}>{"···"}</span>
                    </div>{" "}
                    <div style={{ aspectRatio: "1", width: "100%", flex: "none" }}>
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
                    </div>{" "}
                    <div style={{ padding: "9px 12px", display: "flex", flexDirection: "column", gap: "5px" }}>
                      <span style={{ display: "flex", gap: "10px", fontSize: "15px" }}>
                        {"♡ "}
                        <span>{"💬"}</span> <span>{"➤"}</span>
                      </span>
                      <strong style={{ fontSize: "11px" }}>{"[XXX] likes"}</strong>
                      <span style={{ fontSize: "10.5px", lineHeight: "1.4", color: "#0A0D1A" }}>
                        <strong>{"halfmooncoffee"}</strong>
                        {" Open late this Saturday."}
                      </span>
                    </div>{" "}
                  </div>
                </div>
                <div style={{ position: "absolute", inset: "0", opacity: v.eng.o5, transition: "opacity .5s" }}>
                  <div style={{ position: "absolute", inset: "0", display: "flex", flexDirection: "column", background: "#FFFFFF" }}>
                    {" "}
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
                      <strong style={{ fontSize: "11px" }}>{"halfmooncoffee"}</strong>
                      <span style={{ marginLeft: "auto", fontSize: "14px", color: "#5A6178" }}>{"···"}</span>
                    </div>{" "}
                    <div style={{ aspectRatio: "1", width: "100%", flex: "none" }}>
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
                    </div>{" "}
                    <div style={{ padding: "9px 12px", display: "flex", flexDirection: "column", gap: "5px" }}>
                      <span style={{ display: "flex", gap: "10px", fontSize: "15px" }}>
                        {"♡ "}
                        <span>{"💬"}</span> <span>{"➤"}</span>
                      </span>
                      <strong style={{ fontSize: "11px" }}>{"[XXX] likes"}</strong>
                      <span style={{ fontSize: "10.5px", lineHeight: "1.4", color: "#0A0D1A" }}>
                        <strong>{"halfmooncoffee"}</strong>
                        {" Cupping session, 4 PM."}
                      </span>
                    </div>{" "}
                  </div>
                </div>
                <div style={{ position: "absolute", inset: "0", opacity: v.eng.o6, transition: "opacity .5s" }}>
                  <div style={{ position: "absolute", inset: "0", display: "flex", flexDirection: "column", background: "#FFFFFF" }}>
                    {" "}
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
                      <strong style={{ fontSize: "11px" }}>{"halfmooncoffee"}</strong>
                      <span style={{ marginLeft: "auto", fontSize: "14px", color: "#5A6178" }}>{"···"}</span>
                    </div>{" "}
                    <div style={{ aspectRatio: "1", width: "100%", flex: "none" }}>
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
                    </div>{" "}
                    <div style={{ padding: "9px 12px", display: "flex", flexDirection: "column", gap: "5px" }}>
                      <span style={{ display: "flex", gap: "10px", fontSize: "15px" }}>
                        {"♡ "}
                        <span>{"💬"}</span> <span>{"➤"}</span>
                      </span>
                      <strong style={{ fontSize: "11px" }}>{"[XXX] likes"}</strong>
                      <span style={{ fontSize: "10.5px", lineHeight: "1.4", color: "#0A0D1A" }}>
                        <strong>{"halfmooncoffee"}</strong>
                        {" Meet Riya, our head roaster."}
                      </span>
                    </div>{" "}
                  </div>
                </div>
                <div style={{ position: "absolute", inset: "0", opacity: v.eng.o7, transition: "opacity .5s" }}>
                  <div style={{ position: "absolute", inset: "0", display: "flex", flexDirection: "column", background: "#FFFFFF" }}>
                    {" "}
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
                      <strong style={{ fontSize: "11px" }}>{"halfmooncoffee"}</strong>
                      <span style={{ marginLeft: "auto", fontSize: "14px", color: "#5A6178" }}>{"···"}</span>
                    </div>{" "}
                    <div style={{ aspectRatio: "1", width: "100%", flex: "none" }}>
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
                    </div>{" "}
                    <div style={{ padding: "9px 12px", display: "flex", flexDirection: "column", gap: "5px" }}>
                      <span style={{ display: "flex", gap: "10px", fontSize: "15px" }}>
                        {"♡ "}
                        <span>{"💬"}</span> <span>{"➤"}</span>
                      </span>
                      <strong style={{ fontSize: "11px" }}>{"[XXX] likes"}</strong>
                      <span style={{ fontSize: "10.5px", lineHeight: "1.4", color: "#0A0D1A" }}>
                        <strong>{"halfmooncoffee"}</strong>
                        {" Pour-over or espresso?"}
                      </span>
                    </div>{" "}
                  </div>
                </div>
              </div>
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <section aria-label="Where we post, and what we post with" style={{ paddingTop: "56px" }}>
        {" "}
        <p style={{ margin: "0 0 18px", textAlign: "center", fontSize: "14px", color: "#5A6178" }}>
          {"Where we post, and what we post with"}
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
                  {"WhatsApp Channels"}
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
                  {"Meta Business Suite"}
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
                  src="/design/42d8897aaae4.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Buffer"}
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
                  {"WhatsApp Channels"}
                </span>
              </span>
              <span
                aria-hidden="true"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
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
                  {"Meta Business Suite"}
                </span>
              </span>
              <span
                aria-hidden="true"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px 22px",
                  borderRadius: "999px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  whiteSpace: "nowrap",
                }}
              >
                <img
                  src="/design/42d8897aaae4.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Buffer"}
                </span>
              </span>
              <span
                aria-hidden="true"
                style={{
                  display: "inline-flex",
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
                  {"WhatsApp Channels"}
                </span>
              </span>
              <span
                aria-hidden="true"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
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
                  {"Meta Business Suite"}
                </span>
              </span>
              <span
                aria-hidden="true"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px 22px",
                  borderRadius: "999px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  whiteSpace: "nowrap",
                }}
              >
                <img
                  src="/design/42d8897aaae4.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Buffer"}
                </span>
              </span>
              <span
                aria-hidden="true"
                style={{
                  display: "inline-flex",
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
                  {"WhatsApp Channels"}
                </span>
              </span>
              <span
                aria-hidden="true"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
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
                  {"Meta Business Suite"}
                </span>
              </span>
              <span
                aria-hidden="true"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px 22px",
                  borderRadius: "999px",
                  background: "#FFFFFF",
                  border: "1px solid #E4E8F1",
                  whiteSpace: "nowrap",
                }}
              >
                <img
                  src="/design/42d8897aaae4.svg"
                  alt=""
                  width="24"
                  height="24"
                  style={{ width: "24px", height: "24px", display: "block", flex: "none" }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {"Buffer"}
                </span>
              </span>
              <span
                aria-hidden="true"
                style={{
                  display: "inline-flex",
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
            {"WHAT WE HANDLE"}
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
            {"Everything that keeps your pages alive."}
          </h2>
          <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.6", color: "#5A6178" }}>
            {"Planning, posts, captions, replies and a report you can read in five minutes."}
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
              <div style={{ width: "100%", display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: "4px" }}>
                <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "9px", color: "#8A90A6", textAlign: "center" }}>
                  {"M"}
                </span>
                <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "9px", color: "#8A90A6", textAlign: "center" }}>
                  {"T"}
                </span>
                <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "9px", color: "#8A90A6", textAlign: "center" }}>
                  {"W"}
                </span>
                <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "9px", color: "#8A90A6", textAlign: "center" }}>
                  {"T"}
                </span>
                <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "9px", color: "#8A90A6", textAlign: "center" }}>
                  {"F"}
                </span>
                <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "9px", color: "#8A90A6", textAlign: "center" }}>
                  {"S"}
                </span>
                <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "9px", color: "#8A90A6", textAlign: "center" }}>
                  {"S"}
                </span>
                <span
                  style={{
                    aspectRatio: "1.3",
                    borderRadius: "6px",
                    background: "#F4F6FB",
                    border: "1px solid transparent",
                    display: "flex",
                    alignItems: "flex-end",
                    justifyContent: "flex-start",
                    padding: "3px",
                    boxSizing: "border-box",
                  }}
                >
                  <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "transparent" }} />
                </span>
                <span
                  style={{
                    aspectRatio: "1.3",
                    borderRadius: "6px",
                    background: "#FFFFFF",
                    border: "1px solid #E4E8F1",
                    display: "flex",
                    alignItems: "flex-end",
                    justifyContent: "flex-start",
                    padding: "3px",
                    boxSizing: "border-box",
                  }}
                >
                  <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#E1306C" }} />
                </span>
                <span
                  style={{
                    aspectRatio: "1.3",
                    borderRadius: "6px",
                    background: "#F4F6FB",
                    border: "1px solid transparent",
                    display: "flex",
                    alignItems: "flex-end",
                    justifyContent: "flex-start",
                    padding: "3px",
                    boxSizing: "border-box",
                  }}
                >
                  <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "transparent" }} />
                </span>
                <span
                  style={{
                    aspectRatio: "1.3",
                    borderRadius: "6px",
                    background: "#FFFFFF",
                    border: "1px solid #E4E8F1",
                    display: "flex",
                    alignItems: "flex-end",
                    justifyContent: "flex-start",
                    padding: "3px",
                    boxSizing: "border-box",
                  }}
                >
                  <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#0866FF" }} />
                </span>
                <span
                  style={{
                    aspectRatio: "1.3",
                    borderRadius: "6px",
                    background: "#FFFFFF",
                    border: "1px solid #E4E8F1",
                    display: "flex",
                    alignItems: "flex-end",
                    justifyContent: "flex-start",
                    padding: "3px",
                    boxSizing: "border-box",
                  }}
                >
                  <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#E1306C" }} />
                </span>
                <span
                  style={{
                    aspectRatio: "1.3",
                    borderRadius: "6px",
                    background: "#F4F6FB",
                    border: "1px solid transparent",
                    display: "flex",
                    alignItems: "flex-end",
                    justifyContent: "flex-start",
                    padding: "3px",
                    boxSizing: "border-box",
                  }}
                >
                  <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "transparent" }} />
                </span>
                <span
                  style={{
                    aspectRatio: "1.3",
                    borderRadius: "6px",
                    background: "#F4F6FB",
                    border: "1px solid transparent",
                    display: "flex",
                    alignItems: "flex-end",
                    justifyContent: "flex-start",
                    padding: "3px",
                    boxSizing: "border-box",
                  }}
                >
                  <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "transparent" }} />
                </span>
                <span
                  style={{
                    aspectRatio: "1.3",
                    borderRadius: "6px",
                    background: "#F4F6FB",
                    border: "1px solid transparent",
                    display: "flex",
                    alignItems: "flex-end",
                    justifyContent: "flex-start",
                    padding: "3px",
                    boxSizing: "border-box",
                  }}
                >
                  <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "transparent" }} />
                </span>
                <span
                  style={{
                    aspectRatio: "1.3",
                    borderRadius: "6px",
                    background: "#FFFFFF",
                    border: "1px solid #E4E8F1",
                    display: "flex",
                    alignItems: "flex-end",
                    justifyContent: "flex-start",
                    padding: "3px",
                    boxSizing: "border-box",
                  }}
                >
                  <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#0A66C2" }} />
                </span>
                <span
                  style={{
                    aspectRatio: "1.3",
                    borderRadius: "6px",
                    background: "#F4F6FB",
                    border: "1px solid transparent",
                    display: "flex",
                    alignItems: "flex-end",
                    justifyContent: "flex-start",
                    padding: "3px",
                    boxSizing: "border-box",
                  }}
                >
                  <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "transparent" }} />
                </span>
                <span
                  style={{
                    aspectRatio: "1.3",
                    borderRadius: "6px",
                    background: "#FFFFFF",
                    border: "1px solid #E4E8F1",
                    display: "flex",
                    alignItems: "flex-end",
                    justifyContent: "flex-start",
                    padding: "3px",
                    boxSizing: "border-box",
                  }}
                >
                  <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#E1306C" }} />
                </span>
                <span
                  style={{
                    aspectRatio: "1.3",
                    borderRadius: "6px",
                    background: "#F4F6FB",
                    border: "1px solid transparent",
                    display: "flex",
                    alignItems: "flex-end",
                    justifyContent: "flex-start",
                    padding: "3px",
                    boxSizing: "border-box",
                  }}
                >
                  <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "transparent" }} />
                </span>
                <span
                  style={{
                    aspectRatio: "1.3",
                    borderRadius: "6px",
                    background: "#FFFFFF",
                    border: "1px solid #E4E8F1",
                    display: "flex",
                    alignItems: "flex-end",
                    justifyContent: "flex-start",
                    padding: "3px",
                    boxSizing: "border-box",
                  }}
                >
                  <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#0866FF" }} />
                </span>
                <span
                  style={{
                    aspectRatio: "1.3",
                    borderRadius: "6px",
                    background: "#F4F6FB",
                    border: "1px solid transparent",
                    display: "flex",
                    alignItems: "flex-end",
                    justifyContent: "flex-start",
                    padding: "3px",
                    boxSizing: "border-box",
                  }}
                >
                  <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "transparent" }} />
                </span>
                <span
                  style={{
                    aspectRatio: "1.3",
                    borderRadius: "6px",
                    background: "#F4F6FB",
                    border: "1px solid transparent",
                    display: "flex",
                    alignItems: "flex-end",
                    justifyContent: "flex-start",
                    padding: "3px",
                    boxSizing: "border-box",
                  }}
                >
                  <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "transparent" }} />
                </span>
                <span
                  style={{
                    aspectRatio: "1.3",
                    borderRadius: "6px",
                    background: "#FFFFFF",
                    border: "1px solid #E4E8F1",
                    display: "flex",
                    alignItems: "flex-end",
                    justifyContent: "flex-start",
                    padding: "3px",
                    boxSizing: "border-box",
                  }}
                >
                  <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#E1306C" }} />
                </span>
                <span
                  style={{
                    aspectRatio: "1.3",
                    borderRadius: "6px",
                    background: "#F4F6FB",
                    border: "1px solid transparent",
                    display: "flex",
                    alignItems: "flex-end",
                    justifyContent: "flex-start",
                    padding: "3px",
                    boxSizing: "border-box",
                  }}
                >
                  <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "transparent" }} />
                </span>
                <span
                  style={{
                    aspectRatio: "1.3",
                    borderRadius: "6px",
                    background: "#FFFFFF",
                    border: "1px solid #E4E8F1",
                    display: "flex",
                    alignItems: "flex-end",
                    justifyContent: "flex-start",
                    padding: "3px",
                    boxSizing: "border-box",
                  }}
                >
                  <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#0A66C2" }} />
                </span>
                <span
                  style={{
                    aspectRatio: "1.3",
                    borderRadius: "6px",
                    background: "#FFFFFF",
                    border: "1px solid #E4E8F1",
                    display: "flex",
                    alignItems: "flex-end",
                    justifyContent: "flex-start",
                    padding: "3px",
                    boxSizing: "border-box",
                  }}
                >
                  <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#E1306C" }} />
                </span>
                <span
                  style={{
                    aspectRatio: "1.3",
                    borderRadius: "6px",
                    background: "#F4F6FB",
                    border: "1px solid transparent",
                    display: "flex",
                    alignItems: "flex-end",
                    justifyContent: "flex-start",
                    padding: "3px",
                    boxSizing: "border-box",
                  }}
                >
                  <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "transparent" }} />
                </span>
                <span
                  style={{
                    aspectRatio: "1.3",
                    borderRadius: "6px",
                    background: "#F4F6FB",
                    border: "1px solid transparent",
                    display: "flex",
                    alignItems: "flex-end",
                    justifyContent: "flex-start",
                    padding: "3px",
                    boxSizing: "border-box",
                  }}
                >
                  <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "transparent" }} />
                </span>
                <span
                  style={{
                    aspectRatio: "1.3",
                    borderRadius: "6px",
                    background: "#F4F6FB",
                    border: "1px solid transparent",
                    display: "flex",
                    alignItems: "flex-end",
                    justifyContent: "flex-start",
                    padding: "3px",
                    boxSizing: "border-box",
                  }}
                >
                  <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "transparent" }} />
                </span>
                <span
                  style={{
                    aspectRatio: "1.3",
                    borderRadius: "6px",
                    background: "#FFFFFF",
                    border: "1px solid #E4E8F1",
                    display: "flex",
                    alignItems: "flex-end",
                    justifyContent: "flex-start",
                    padding: "3px",
                    boxSizing: "border-box",
                  }}
                >
                  <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#0866FF" }} />
                </span>
                <span
                  style={{
                    aspectRatio: "1.3",
                    borderRadius: "6px",
                    background: "#F4F6FB",
                    border: "1px solid transparent",
                    display: "flex",
                    alignItems: "flex-end",
                    justifyContent: "flex-start",
                    padding: "3px",
                    boxSizing: "border-box",
                  }}
                >
                  <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "transparent" }} />
                </span>
                <span
                  style={{
                    aspectRatio: "1.3",
                    borderRadius: "6px",
                    background: "#FFFFFF",
                    border: "1px solid #E4E8F1",
                    display: "flex",
                    alignItems: "flex-end",
                    justifyContent: "flex-start",
                    padding: "3px",
                    boxSizing: "border-box",
                  }}
                >
                  <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#E1306C" }} />
                </span>
                <span
                  style={{
                    aspectRatio: "1.3",
                    borderRadius: "6px",
                    background: "#F4F6FB",
                    border: "1px solid transparent",
                    display: "flex",
                    alignItems: "flex-end",
                    justifyContent: "flex-start",
                    padding: "3px",
                    boxSizing: "border-box",
                  }}
                >
                  <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "transparent" }} />
                </span>
                <span
                  style={{
                    aspectRatio: "1.3",
                    borderRadius: "6px",
                    background: "#FFFFFF",
                    border: "1px solid #E4E8F1",
                    display: "flex",
                    alignItems: "flex-end",
                    justifyContent: "flex-start",
                    padding: "3px",
                    boxSizing: "border-box",
                  }}
                >
                  <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#E1306C" }} />
                </span>
                <span
                  style={{
                    aspectRatio: "1.3",
                    borderRadius: "6px",
                    background: "#F4F6FB",
                    border: "1px solid transparent",
                    display: "flex",
                    alignItems: "flex-end",
                    justifyContent: "flex-start",
                    padding: "3px",
                    boxSizing: "border-box",
                  }}
                >
                  <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "transparent" }} />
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
                {"A content calendar"}
              </h3>
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A6178" }}>
                {"The month planned in advance, sent to you for a yes before anything goes live."}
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
              <div style={{ display: "flex", gap: "8px", width: "100%", justifyContent: "center" }}>
                <div className="fx-m" style={{ "--i": "0", border: "1px solid rgba(28,31,27,0.08)" } as CSSProperties}>
                  <div style={{ width: "70px", height: "70px", overflow: "hidden", position: "relative", flex: "none" }}>
                    <div
                      style={{
                        position: "absolute",
                        left: "50%",
                        top: "50%",
                        width: "200px",
                        height: "200px",
                        transform: "translate(-50%, -50%) scale(0.350)",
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
                <div className="fx-m" style={{ "--i": "1", border: "1px solid rgba(28,31,27,0.08)" } as CSSProperties}>
                  <div style={{ width: "70px", height: "70px", overflow: "hidden", position: "relative", flex: "none" }}>
                    <div
                      style={{
                        position: "absolute",
                        left: "50%",
                        top: "50%",
                        width: "200px",
                        height: "200px",
                        transform: "translate(-50%, -50%) scale(0.350)",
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
                </div>
                <div className="fx-m" style={{ "--i": "2", border: "1px solid rgba(28,31,27,0.08)" } as CSSProperties}>
                  <div style={{ width: "70px", height: "70px", overflow: "hidden", position: "relative", flex: "none" }}>
                    <div
                      style={{
                        position: "absolute",
                        left: "50%",
                        top: "50%",
                        width: "200px",
                        height: "200px",
                        transform: "translate(-50%, -50%) scale(0.350)",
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
                {"Posts and reels"}
              </h3>
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A6178" }}>
                {"Designed in your brand, sized for each platform."}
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
              <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "8px", fontSize: "13px", lineHeight: "1.5" }}>
                <span style={{ background: "#F4F6FB", borderRadius: "4px 14px 14px 14px", padding: "10px 12px" }}>
                  {"Coorg Washed is back. Cocoa, orange peel, a long sweet finish. Out Friday."}
                </span>
                <span style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                  <span style={{ fontSize: "11px", color: "#1F4FE0", background: "#EEF2FE", borderRadius: "999px", padding: "3px 8px" }}>
                    {"#DelhiCoffee"}
                  </span>
                  <span style={{ fontSize: "11px", color: "#1F4FE0", background: "#EEF2FE", borderRadius: "999px", padding: "3px 8px" }}>
                    {"#HauzKhas"}
                  </span>
                  <span style={{ fontSize: "11px", color: "#1F4FE0", background: "#EEF2FE", borderRadius: "999px", padding: "3px 8px" }}>
                    {"#SpecialtyCoffee"}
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
                {"Captions and hashtags"}
              </h3>
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A6178" }}>
                {"Written in your voice, with the right tags for your area."}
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
              <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "7px", fontSize: "12.5px" }}>
                <span style={{ alignSelf: "flex-start", background: "#F1F2F6", borderRadius: "14px 14px 14px 4px", padding: "8px 11px" }}>
                  {"Do you deliver beans to Gurgaon?"}
                </span>
                <span
                  style={{
                    alignSelf: "flex-end",
                    background: "#1F4FE0",
                    color: "#FFFFFF",
                    borderRadius: "14px 14px 4px 14px",
                    padding: "8px 11px",
                  }}
                >
                  {"Yes! Order on our site, it ships Friday."}
                </span>
                <span style={{ alignSelf: "flex-end", fontSize: "10px", color: "#8A90A6" }}>{"Replied in 12 min"}</span>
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
                {"Comments and DMs"}
              </h3>
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A6178" }}>
                {"Answered during working hours, so no enquiry goes cold."}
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
              <div style={{ width: "100%", display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: "14px", alignItems: "end" }}>
                <span style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                    <span style={{ fontSize: "11px", color: "#A3ABCF" }}>{"Reach"}</span>
                    <span
                      style={{ fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "600", fontSize: "20px", color: "#FFFFFF" }}
                    >
                      {"[XX,XXX]"}
                    </span>
                  </span>
                  <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                    <span style={{ fontSize: "11px", color: "#A3ABCF" }}>{"Profile visits"}</span>
                    <span
                      style={{ fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "600", fontSize: "20px", color: "#FFFFFF" }}
                    >
                      {"[X,XXX]"}
                    </span>
                  </span>
                  <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                    <span style={{ fontSize: "11px", color: "#A3ABCF" }}>{"Enquiries"}</span>
                    <span
                      style={{ fontFamily: "var(--font-inter-tight), sans-serif", fontWeight: "600", fontSize: "20px", color: "#FFFFFF" }}
                    >
                      {"[XX]"}
                    </span>
                  </span>
                </span>
                <span style={{ display: "flex", alignItems: "flex-end", gap: "6px", height: "110px" }}>
                  <span
                    className="gbar"
                    style={{ flex: "1", height: "30%", borderRadius: "4px 4px 1px 1px", background: "rgba(143,169,255,0.35)" }}
                  />
                  <span
                    className="gbar"
                    style={{ flex: "1", height: "44%", borderRadius: "4px 4px 1px 1px", background: "rgba(143,169,255,0.35)" }}
                  />
                  <span
                    className="gbar"
                    style={{ flex: "1", height: "38%", borderRadius: "4px 4px 1px 1px", background: "rgba(143,169,255,0.35)" }}
                  />
                  <span
                    className="gbar"
                    style={{ flex: "1", height: "56%", borderRadius: "4px 4px 1px 1px", background: "rgba(143,169,255,0.35)" }}
                  />
                  <span
                    className="gbar"
                    style={{ flex: "1", height: "50%", borderRadius: "4px 4px 1px 1px", background: "rgba(143,169,255,0.35)" }}
                  />
                  <span
                    className="gbar"
                    style={{ flex: "1", height: "66%", borderRadius: "4px 4px 1px 1px", background: "rgba(143,169,255,0.35)" }}
                  />
                  <span className="gbar" style={{ flex: "1", height: "88%", borderRadius: "4px 4px 1px 1px", background: "#22D3EE" }} />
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
                {"A monthly report"}
              </h3>
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#A3ABCF" }}>
                {"Reach, visits and enquiries, with what we’ll change next month."}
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
              <div style={{ width: "100%", display: "flex", gap: "12px", alignItems: "center" }}>
                <span
                  style={{
                    width: "64px",
                    height: "64px",
                    borderRadius: "32px",
                    background: "#1C1F1B",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flex: "none",
                  }}
                >
                  <svg viewBox="0 0 100 100" width="36" height="36" aria-hidden="true" style={{ display: "block", flex: "none" }}>
                    <circle cx="50" cy="50" r="44" fill="none" stroke="#F2ECE1" strokeWidth="7" />
                    <path d="M50 6 A44 44 0 0 1 50 94 Z" fill="#F2ECE1" />
                  </svg>
                </span>
                <span style={{ display: "flex", flexDirection: "column", gap: "4px", minWidth: "0" }}>
                  <strong style={{ fontSize: "14px" }}>{"halfmooncoffee"}</strong>
                  <span style={{ fontSize: "12px", color: "#5A6178", lineHeight: "1.45" }}>
                    {"Small-batch roasters, Hauz Khas."}
                    <br />
                    {"Fresh roast every Friday ☕"}
                  </span>
                  <span style={{ fontSize: "12px", color: "#1F4FE0" }}>{"halfmoon.coffee/links"}</span>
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
                {"Profile setup"}
              </h3>
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#5A6178" }}>
                {"Bio, highlights, links and pictures that tell people who you are."}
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
                {"HOW WE WORK"}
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
                  <span className="strike pr-s">{"last-minute"}</span>
                </span>
                {" posts."}
                <br />
                {"A plan, every month."}
              </h2>{" "}
            </div>{" "}
            <p className="pr-d" style={{ margin: "0", maxWidth: "360px", fontSize: "17px", lineHeight: "1.6" }}>
              {"You see and approve the whole month before it starts. Then we post on time, every time, and you get on with your work."}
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
                  style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.12em", color: "#8FA9FF" }}
                >
                  {"JANUARY"}
                </span>
                <span style={{ display: "flex", gap: "10px", fontSize: "11px", color: "#A3ABCF" }}>
                  <span style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                    <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#E1306C" }} />
                    {"Instagram"}
                  </span>
                  <span style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                    <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#0866FF" }} />
                    {"Facebook"}
                  </span>
                  <span style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                    <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#0A66C2" }} />
                    {"LinkedIn"}
                  </span>
                </span>
              </span>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: "6px" }}>
                <span
                  className="calc"
                  style={
                    {
                      "--i": "0",
                      aspectRatio: "1",
                      borderRadius: "8px",
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid #1E2748",
                      padding: "5px",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    } as CSSProperties
                  }
                >
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "9px", color: "#6E79AA" }}>{"1"}</span>
                </span>
                <span
                  className="calc"
                  style={
                    {
                      "--i": "1",
                      aspectRatio: "1",
                      borderRadius: "8px",
                      background: "#16204D",
                      border: "1px solid #3A4FB0",
                      padding: "5px",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    } as CSSProperties
                  }
                >
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "9px", color: "#6E79AA" }}>{"2"}</span>
                  <span style={{ height: "5px", borderRadius: "3px", background: "#E1306C" }} />
                </span>
                <span
                  className="calc"
                  style={
                    {
                      "--i": "2",
                      aspectRatio: "1",
                      borderRadius: "8px",
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid #1E2748",
                      padding: "5px",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    } as CSSProperties
                  }
                >
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "9px", color: "#6E79AA" }}>{"3"}</span>
                </span>
                <span
                  className="calc"
                  style={
                    {
                      "--i": "3",
                      aspectRatio: "1",
                      borderRadius: "8px",
                      background: "#16204D",
                      border: "1px solid #3A4FB0",
                      padding: "5px",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    } as CSSProperties
                  }
                >
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "9px", color: "#6E79AA" }}>{"4"}</span>
                  <span style={{ height: "5px", borderRadius: "3px", background: "#0866FF" }} />
                </span>
                <span
                  className="calc"
                  style={
                    {
                      "--i": "4",
                      aspectRatio: "1",
                      borderRadius: "8px",
                      background: "#16204D",
                      border: "1px solid #3A4FB0",
                      padding: "5px",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    } as CSSProperties
                  }
                >
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "9px", color: "#6E79AA" }}>{"5"}</span>
                  <span style={{ height: "5px", borderRadius: "3px", background: "#E1306C" }} />
                </span>
                <span
                  className="calc"
                  style={
                    {
                      "--i": "5",
                      aspectRatio: "1",
                      borderRadius: "8px",
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid #1E2748",
                      padding: "5px",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    } as CSSProperties
                  }
                >
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "9px", color: "#6E79AA" }}>{"6"}</span>
                </span>
                <span
                  className="calc"
                  style={
                    {
                      "--i": "6",
                      aspectRatio: "1",
                      borderRadius: "8px",
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid #1E2748",
                      padding: "5px",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    } as CSSProperties
                  }
                >
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "9px", color: "#6E79AA" }}>{"7"}</span>
                </span>
                <span
                  className="calc"
                  style={
                    {
                      "--i": "7",
                      aspectRatio: "1",
                      borderRadius: "8px",
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid #1E2748",
                      padding: "5px",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    } as CSSProperties
                  }
                >
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "9px", color: "#6E79AA" }}>{"8"}</span>
                </span>
                <span
                  className="calc"
                  style={
                    {
                      "--i": "8",
                      aspectRatio: "1",
                      borderRadius: "8px",
                      background: "#16204D",
                      border: "1px solid #3A4FB0",
                      padding: "5px",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    } as CSSProperties
                  }
                >
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "9px", color: "#6E79AA" }}>{"9"}</span>
                  <span style={{ height: "5px", borderRadius: "3px", background: "#0A66C2" }} />
                </span>
                <span
                  className="calc"
                  style={
                    {
                      "--i": "9",
                      aspectRatio: "1",
                      borderRadius: "8px",
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid #1E2748",
                      padding: "5px",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    } as CSSProperties
                  }
                >
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "9px", color: "#6E79AA" }}>{"10"}</span>
                </span>
                <span
                  className="calc"
                  style={
                    {
                      "--i": "10",
                      aspectRatio: "1",
                      borderRadius: "8px",
                      background: "#16204D",
                      border: "1px solid #3A4FB0",
                      padding: "5px",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    } as CSSProperties
                  }
                >
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "9px", color: "#6E79AA" }}>{"11"}</span>
                  <span style={{ height: "5px", borderRadius: "3px", background: "#E1306C" }} />
                </span>
                <span
                  className="calc"
                  style={
                    {
                      "--i": "11",
                      aspectRatio: "1",
                      borderRadius: "8px",
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid #1E2748",
                      padding: "5px",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    } as CSSProperties
                  }
                >
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "9px", color: "#6E79AA" }}>{"12"}</span>
                </span>
                <span
                  className="calc"
                  style={
                    {
                      "--i": "12",
                      aspectRatio: "1",
                      borderRadius: "8px",
                      background: "#16204D",
                      border: "1px solid #3A4FB0",
                      padding: "5px",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    } as CSSProperties
                  }
                >
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "9px", color: "#6E79AA" }}>{"13"}</span>
                  <span style={{ height: "5px", borderRadius: "3px", background: "#0866FF" }} />
                </span>
                <span
                  className="calc"
                  style={
                    {
                      "--i": "13",
                      aspectRatio: "1",
                      borderRadius: "8px",
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid #1E2748",
                      padding: "5px",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    } as CSSProperties
                  }
                >
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "9px", color: "#6E79AA" }}>{"14"}</span>
                </span>
                <span
                  className="calc"
                  style={
                    {
                      "--i": "14",
                      aspectRatio: "1",
                      borderRadius: "8px",
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid #1E2748",
                      padding: "5px",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    } as CSSProperties
                  }
                >
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "9px", color: "#6E79AA" }}>{"15"}</span>
                </span>
                <span
                  className="calc"
                  style={
                    {
                      "--i": "15",
                      aspectRatio: "1",
                      borderRadius: "8px",
                      background: "#16204D",
                      border: "1px solid #3A4FB0",
                      padding: "5px",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    } as CSSProperties
                  }
                >
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "9px", color: "#6E79AA" }}>{"16"}</span>
                  <span style={{ height: "5px", borderRadius: "3px", background: "#E1306C" }} />
                </span>
                <span
                  className="calc"
                  style={
                    {
                      "--i": "16",
                      aspectRatio: "1",
                      borderRadius: "8px",
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid #1E2748",
                      padding: "5px",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    } as CSSProperties
                  }
                >
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "9px", color: "#6E79AA" }}>{"17"}</span>
                </span>
                <span
                  className="calc"
                  style={
                    {
                      "--i": "17",
                      aspectRatio: "1",
                      borderRadius: "8px",
                      background: "#16204D",
                      border: "1px solid #3A4FB0",
                      padding: "5px",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    } as CSSProperties
                  }
                >
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "9px", color: "#6E79AA" }}>{"18"}</span>
                  <span style={{ height: "5px", borderRadius: "3px", background: "#0A66C2" }} />
                </span>
                <span
                  className="calc"
                  style={
                    {
                      "--i": "18",
                      aspectRatio: "1",
                      borderRadius: "8px",
                      background: "#16204D",
                      border: "1px solid #3A4FB0",
                      padding: "5px",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    } as CSSProperties
                  }
                >
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "9px", color: "#6E79AA" }}>{"19"}</span>
                  <span style={{ height: "5px", borderRadius: "3px", background: "#E1306C" }} />
                </span>
                <span
                  className="calc"
                  style={
                    {
                      "--i": "19",
                      aspectRatio: "1",
                      borderRadius: "8px",
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid #1E2748",
                      padding: "5px",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    } as CSSProperties
                  }
                >
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "9px", color: "#6E79AA" }}>{"20"}</span>
                </span>
                <span
                  className="calc"
                  style={
                    {
                      "--i": "20",
                      aspectRatio: "1",
                      borderRadius: "8px",
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid #1E2748",
                      padding: "5px",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    } as CSSProperties
                  }
                >
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "9px", color: "#6E79AA" }}>{"21"}</span>
                </span>
                <span
                  className="calc"
                  style={
                    {
                      "--i": "21",
                      aspectRatio: "1",
                      borderRadius: "8px",
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid #1E2748",
                      padding: "5px",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    } as CSSProperties
                  }
                >
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "9px", color: "#6E79AA" }}>{"22"}</span>
                </span>
                <span
                  className="calc"
                  style={
                    {
                      "--i": "22",
                      aspectRatio: "1",
                      borderRadius: "8px",
                      background: "#16204D",
                      border: "1px solid #3A4FB0",
                      padding: "5px",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    } as CSSProperties
                  }
                >
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "9px", color: "#6E79AA" }}>{"23"}</span>
                  <span style={{ height: "5px", borderRadius: "3px", background: "#0866FF" }} />
                </span>
                <span
                  className="calc"
                  style={
                    {
                      "--i": "23",
                      aspectRatio: "1",
                      borderRadius: "8px",
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid #1E2748",
                      padding: "5px",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    } as CSSProperties
                  }
                >
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "9px", color: "#6E79AA" }}>{"24"}</span>
                </span>
                <span
                  className="calc"
                  style={
                    {
                      "--i": "24",
                      aspectRatio: "1",
                      borderRadius: "8px",
                      background: "#16204D",
                      border: "1px solid #3A4FB0",
                      padding: "5px",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    } as CSSProperties
                  }
                >
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "9px", color: "#6E79AA" }}>{"25"}</span>
                  <span style={{ height: "5px", borderRadius: "3px", background: "#E1306C" }} />
                </span>
                <span
                  className="calc"
                  style={
                    {
                      "--i": "25",
                      aspectRatio: "1",
                      borderRadius: "8px",
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid #1E2748",
                      padding: "5px",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    } as CSSProperties
                  }
                >
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "9px", color: "#6E79AA" }}>{"26"}</span>
                </span>
                <span
                  className="calc"
                  style={
                    {
                      "--i": "26",
                      aspectRatio: "1",
                      borderRadius: "8px",
                      background: "#16204D",
                      border: "1px solid #3A4FB0",
                      padding: "5px",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    } as CSSProperties
                  }
                >
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "9px", color: "#6E79AA" }}>{"27"}</span>
                  <span style={{ height: "5px", borderRadius: "3px", background: "#E1306C" }} />
                </span>
                <span
                  className="calc"
                  style={
                    {
                      "--i": "27",
                      aspectRatio: "1",
                      borderRadius: "8px",
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid #1E2748",
                      padding: "5px",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    } as CSSProperties
                  }
                >
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "9px", color: "#6E79AA" }}>{"28"}</span>
                </span>
              </div>
            </div>{" "}
            <div
              className="aft"
              style={{
                position: "relative",
                background: "linear-gradient(180deg, #121A3F, #0D1330)",
                border: "1px solid #2A3570",
                borderRadius: "28px",
                padding: "26px",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                boxShadow: "0 40px 100px rgba(31,79,224,0.25)",
              }}
            >
              {" "}
              <span style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span
                  style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.12em", color: "#8FA9FF" }}
                >
                  {"FOR YOUR APPROVAL"}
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
              <strong
                style={{
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: "600",
                  fontSize: "24px",
                  letterSpacing: "-0.02em",
                  color: "#FFFFFF",
                }}
              >
                {"January plan · 12 posts"}
              </strong>{" "}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "6px" }}>
                <span style={{ borderRadius: "6px", overflow: "hidden", display: "flex", justifyContent: "center" }}>
                  <div style={{ width: "72px", height: "72px", overflow: "hidden", position: "relative", flex: "none" }}>
                    <div
                      style={{
                        position: "absolute",
                        left: "50%",
                        top: "50%",
                        width: "200px",
                        height: "200px",
                        transform: "translate(-50%, -50%) scale(0.360)",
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
                </span>
                <span style={{ borderRadius: "6px", overflow: "hidden", display: "flex", justifyContent: "center" }}>
                  <div style={{ width: "72px", height: "72px", overflow: "hidden", position: "relative", flex: "none" }}>
                    <div
                      style={{
                        position: "absolute",
                        left: "50%",
                        top: "50%",
                        width: "200px",
                        height: "200px",
                        transform: "translate(-50%, -50%) scale(0.360)",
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
                </span>
                <span style={{ borderRadius: "6px", overflow: "hidden", display: "flex", justifyContent: "center" }}>
                  <div style={{ width: "72px", height: "72px", overflow: "hidden", position: "relative", flex: "none" }}>
                    <div
                      style={{
                        position: "absolute",
                        left: "50%",
                        top: "50%",
                        width: "200px",
                        height: "200px",
                        transform: "translate(-50%, -50%) scale(0.360)",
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
                </span>
                <span style={{ borderRadius: "6px", overflow: "hidden", display: "flex", justifyContent: "center" }}>
                  <div style={{ width: "72px", height: "72px", overflow: "hidden", position: "relative", flex: "none" }}>
                    <div
                      style={{
                        position: "absolute",
                        left: "50%",
                        top: "50%",
                        width: "200px",
                        height: "200px",
                        transform: "translate(-50%, -50%) scale(0.360)",
                      }}
                    >
                      <div
                        style={{
                          width: "100%",
                          height: "100%",
                          background: "#F2ECE1",
                          padding: "16px",
                          boxSizing: "border-box",
                          display: "flex",
                          flexDirection: "column",
                          justifyContent: "center",
                          gap: "10px",
                        }}
                      >
                        <span
                          style={{
                            fontFamily: "var(--font-inter-tight), sans-serif",
                            fontWeight: "600",
                            fontSize: "17px",
                            lineHeight: "1.15",
                            letterSpacing: "-0.02em",
                            color: "#1C1F1B",
                          }}
                        >
                          {"“Best flat white in Hauz Khas. Not even close.”"}
                        </span>
                        <span style={{ fontSize: "8px", color: "#6B6457" }}>{"— A regular, on Google"}</span>
                      </div>
                    </div>
                  </div>
                </span>
              </div>{" "}
              <span style={{ display: "flex", gap: "8px" }}>
                <span
                  style={{
                    flex: "1",
                    textAlign: "center",
                    fontSize: "13px",
                    fontWeight: "600",
                    color: "#0A0F24",
                    background: "#22D3EE",
                    borderRadius: "999px",
                    padding: "10px",
                  }}
                >
                  {"Approve all"}
                </span>
                <span
                  style={{
                    flex: "1",
                    textAlign: "center",
                    fontSize: "13px",
                    fontWeight: "600",
                    color: "#EEF1FF",
                    border: "1px solid #3A4470",
                    borderRadius: "999px",
                    padding: "10px",
                  }}
                >
                  {"Suggest changes"}
                </span>
              </span>{" "}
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
              {"Six steps, every month."}
            </h2>
          </div>{" "}
          <p style={{ margin: "0", maxWidth: "360px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
            {"The first month sets things up. After that the cycle repeats and gets sharper each time."}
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
              {"Goals"}
            </span>{" "}
            <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>
              {"A call about who you want to reach and why."}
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
              {"Plan"}
            </span>{" "}
            <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>{"A content calendar for the month."}</span>{" "}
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
              {"Create and schedule"}
            </span>{" "}
            <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>{"Posts, reels and captions, queued up."}</span>{" "}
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
              {"Engage"}
            </span>{" "}
            <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>{"Comments and messages answered."}</span>{" "}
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
              {"Measure"}
            </span>{" "}
            <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>{"Reach, visits and enquiries tracked."}</span>{" "}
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
              {"Report and refine"}
            </span>{" "}
            <span style={{ fontSize: "14px", lineHeight: "1.55", color: "#5A6178" }}>{"What worked, and what we’ll change."}</span>{" "}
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
              {"One monthly price."}
            </h2>
          </div>{" "}
          <p style={{ margin: "0", maxWidth: "360px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
            {"You get a quote before work starts. Your pages and logins always stay yours."}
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
                  src="/design/3bac409d851a.svg"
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
              <span style={{ fontSize: "13px", color: "#5A6178" }}>{"GST included · cancel any month"}</span>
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
                {"Two platforms"}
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
                {"[XX] posts a month"}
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
                {"Captions and hashtags"}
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
                  src="/design/3bac409d851a.svg"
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
                {"Three platforms"}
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
                {"[XX] posts and [X] reels a month"}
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
                {"Comments and DMs answered"}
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
                {"Monthly report and call"}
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
              {"WANT MORE REACH?"}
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
              {"Add ads to the mix."}
            </span>{" "}
            <span style={{ fontSize: "15px", lineHeight: "1.6", color: "#5A6178" }}>
              {"Organic posts build trust. Ads put them in front of new people in your city."}
            </span>{" "}
            <div style={{ flex: "1", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "120px" }}>
              <span style={{ display: "flex", gap: "10px" }}>
                <img
                  src="/design/059840289720.svg"
                  alt=""
                  width="30"
                  height="30"
                  style={{ width: "30px", height: "30px", display: "block", flex: "none" }}
                />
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
                  src="/design/af77bffd8273.svg"
                  alt=""
                  width="30"
                  height="30"
                  style={{ width: "30px", height: "30px", display: "block", flex: "none" }}
                />
              </span>
            </div>{" "}
            <Link
              href="/services/social-media-marketing"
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
              {"Social media marketing "}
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
                    {"Which platforms do you manage?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"Mostly Instagram, Facebook and LinkedIn. We’ll suggest the ones your customers actually use."}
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
                    {"Do I approve posts first?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"Yes. You see the whole month and approve it before anything goes live."}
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
                    {"How many posts a month?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"Set in your plan, based on your goals and budget. Quality over volume."}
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
                    {"Do you reply to comments and DMs?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"Yes, during working hours, in your voice. Anything we can’t answer comes straight to you."}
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
                    {"Who owns the pages?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"You do. We work through access you give us, and you can remove it any time."}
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
                    {"Can you make us go viral?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"Nobody can promise that. We promise consistent, good-looking posts and honest numbers every month."}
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
              {"Tell us your business and the pages you have. We’ll send a free audit and a plan."}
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
              <select name="service" defaultValue={"Social media management"}>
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
