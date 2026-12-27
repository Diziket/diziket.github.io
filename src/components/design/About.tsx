"use client";
// Generated from the design export (About). Edit the copy here; layout and styles come from the design.
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useDC } from "./dc";
import { Component } from "./About.logic";
import "./About.css";

export function AboutPage() {
  useDC(Component);
  return (
    <div
      className="dz dz-about"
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
          margin: "0 auto",
          paddingLeft: "24px",
          paddingRight: "24px",
          boxSizing: "border-box",
          paddingTop: "clamp(50px, 8.75vw, 112px)",
          paddingBottom: "clamp(40px, 6.25vw, 80px)",
          display: "flex",
          flexDirection: "column",
          gap: "24px",
          maxWidth: "1000px",
        }}
      >
        {" "}
        <span className="up">
          <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "13px", letterSpacing: "0.14em", color: "#1F4FE0" }}>
            {"ABOUT DIZIKET"}
          </span>
        </span>{" "}
        <h1
          className="up d1"
          style={{
            margin: "0",
            fontFamily: "var(--font-inter-tight), sans-serif",
            fontWeight: "600",
            fontSize: "clamp(44px, 6.4vw, 96px)",
            lineHeight: "0.98",
            letterSpacing: "-0.045em",
          }}
        >
          {"A small senior team in India, building for businesses everywhere."}
        </h1>{" "}
        <p className="up d2" style={{ margin: "0", maxWidth: "640px", fontSize: "20px", lineHeight: "1.6", color: "#5A6178" }}>
          {
            "Diziket started as a digital marketing studio and grew into software and AI. Today we design websites and apps, build AI tools and automations, and run the ads and SEO that bring customers in."
          }
        </p>{" "}
      </section>{" "}
      <section
        style={{
          maxWidth: "1240px",
          margin: "0 auto",
          paddingLeft: "24px",
          paddingRight: "24px",
          boxSizing: "border-box",
          paddingBottom: "40px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "16px",
        }}
      >
        <div
          className="card reveal"
          style={{
            background: "#FFFFFF",
            border: "1px solid #E4E8F1",
            borderRadius: "20px",
            padding: "28px",
            display: "flex",
            flexDirection: "column",
            gap: "12px",
          }}
        >
          <h3
            style={{
              margin: "0",
              fontFamily: "var(--font-inter-tight), sans-serif",
              fontWeight: "600",
              fontSize: "24px",
              letterSpacing: "-0.025em",
            }}
          >
            {"Senior people only"}
          </h3>
          <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#5A6178" }}>
            {"You work with the people who design and build your project, from first call to launch."}
          </p>
        </div>
        <div
          className="card reveal"
          style={{
            background: "#FFFFFF",
            border: "1px solid #E4E8F1",
            borderRadius: "20px",
            padding: "28px",
            display: "flex",
            flexDirection: "column",
            gap: "12px",
          }}
        >
          <h3
            style={{
              margin: "0",
              fontFamily: "var(--font-inter-tight), sans-serif",
              fontWeight: "600",
              fontSize: "24px",
              letterSpacing: "-0.025em",
            }}
          >
            {"Honest advice"}
          </h3>
          <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#5A6178" }}>
            {"If something won’t help your business, we’ll say so, even if it means a smaller project."}
          </p>
        </div>
        <div
          className="card reveal"
          style={{
            background: "#FFFFFF",
            border: "1px solid #E4E8F1",
            borderRadius: "20px",
            padding: "28px",
            display: "flex",
            flexDirection: "column",
            gap: "12px",
          }}
        >
          <h3
            style={{
              margin: "0",
              fontFamily: "var(--font-inter-tight), sans-serif",
              fontWeight: "600",
              fontSize: "24px",
              letterSpacing: "-0.025em",
            }}
          >
            {"Clear reporting"}
          </h3>
          <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#5A6178" }}>
            {"One simple report every month: what we did, what changed, what’s next."}
          </p>
        </div>
        <div
          className="card reveal"
          style={{
            background: "#FFFFFF",
            border: "1px solid #E4E8F1",
            borderRadius: "20px",
            padding: "28px",
            display: "flex",
            flexDirection: "column",
            gap: "12px",
          }}
        >
          <h3
            style={{
              margin: "0",
              fontFamily: "var(--font-inter-tight), sans-serif",
              fontWeight: "600",
              fontSize: "24px",
              letterSpacing: "-0.025em",
            }}
          >
            {"Built in India, for everywhere"}
          </h3>
          <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#5A6178" }}>
            {"Indian rates and hours that overlap with the Gulf, Europe and the US."}
          </p>
        </div>
      </section>{" "}
      <section
        id="work"
        style={{
          maxWidth: "1240px",
          margin: "0 auto",
          paddingLeft: "24px",
          paddingRight: "24px",
          boxSizing: "border-box",
          paddingTop: "clamp(50px, 8.75vw, 112px)",
          paddingBottom: "clamp(54px, 9.38vw, 120px)",
          display: "flex",
          flexDirection: "column",
          gap: "40px",
        }}
      >
        {" "}
        <div className="reveal" style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "13px", letterSpacing: "0.14em", color: "#1F4FE0" }}>
            {"OUR WORK"}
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
            {"Selected projects"}
          </h2>
        </div>{" "}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: "16px" }}>
          <a
            className="card reveal"
            href="https://adityadentalclinic.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: "#0A0D1A",
              background: "#FFFFFF",
              border: "1px solid #E4E8F1",
              borderRadius: "22px",
              padding: "12px",
              display: "flex",
              flexDirection: "column",
              gap: "14px",
            }}
          >
            <div
              data-picture-slot=""
              className="dz-shot"
              style={{
                width: "100%",
                aspectRatio: "4 / 3",
                borderRadius: "14px",
                background: "#E8EEFE",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "14px",
                color: "#1F4FE0",
              }}
            >
              <img
                src="/work/aditya-dental-page.jpg"
                alt="Screenshot of the Aditya Dental Clinic website"
                loading="lazy"
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }}
              />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", padding: "0 8px 8px" }}>
              <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                <strong style={{ fontSize: "17px", fontWeight: "600" }}>{"Aditya Dental Clinic"}</strong>
                <span style={{ fontSize: "14px", color: "#5A6178" }}>{"Healthcare, Ahmedabad"}</span>
              </span>
              <span aria-hidden="true" style={{ color: "#1F4FE0" }}>
                {"↗"}
              </span>
            </div>
          </a>
          <a
            className="card reveal"
            href="https://agcaravela.co.uk"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: "#0A0D1A",
              background: "#FFFFFF",
              border: "1px solid #E4E8F1",
              borderRadius: "22px",
              padding: "12px",
              display: "flex",
              flexDirection: "column",
              gap: "14px",
            }}
          >
            <div
              data-picture-slot=""
              className="dz-shot"
              style={{
                width: "100%",
                aspectRatio: "4 / 3",
                borderRadius: "14px",
                background: "#E8EEFE",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "14px",
                color: "#1F4FE0",
              }}
            >
              <img
                src="/work/ag-caravela-page.jpg"
                alt="Screenshot of the AG Caravela website"
                loading="lazy"
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }}
              />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", padding: "0 8px 8px" }}>
              <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                <strong style={{ fontSize: "17px", fontWeight: "600" }}>{"AG Caravela"}</strong>
                <span style={{ fontSize: "14px", color: "#5A6178" }}>{"E-commerce, United Kingdom"}</span>
              </span>
              <span aria-hidden="true" style={{ color: "#1F4FE0" }}>
                {"↗"}
              </span>
            </div>
          </a>
          <a
            className="card reveal"
            href="https://venkatpadmaortho.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: "#0A0D1A",
              background: "#FFFFFF",
              border: "1px solid #E4E8F1",
              borderRadius: "22px",
              padding: "12px",
              display: "flex",
              flexDirection: "column",
              gap: "14px",
            }}
          >
            <div
              data-picture-slot=""
              className="dz-shot"
              style={{
                width: "100%",
                aspectRatio: "4 / 3",
                borderRadius: "14px",
                background: "#E8EEFE",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "14px",
                color: "#1F4FE0",
              }}
            >
              <img
                src="/work/venkat-padma-page.jpg"
                alt="Screenshot of the Venkat Padma Ortho website"
                loading="lazy"
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }}
              />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", padding: "0 8px 8px" }}>
              <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                <strong style={{ fontSize: "17px", fontWeight: "600" }}>{"Venkat Padma Ortho"}</strong>
                <span style={{ fontSize: "14px", color: "#5A6178" }}>{"Healthcare, Visakhapatnam"}</span>
              </span>
              <span aria-hidden="true" style={{ color: "#1F4FE0" }}>
                {"↗"}
              </span>
            </div>
          </a>
          <a
            className="card reveal"
            href="https://masargroups.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: "#0A0D1A",
              background: "#FFFFFF",
              border: "1px solid #E4E8F1",
              borderRadius: "22px",
              padding: "12px",
              display: "flex",
              flexDirection: "column",
              gap: "14px",
            }}
          >
            <div
              data-picture-slot=""
              className="dz-shot"
              style={{
                width: "100%",
                aspectRatio: "4 / 3",
                borderRadius: "14px",
                background: "#E8EEFE",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "14px",
                color: "#1F4FE0",
              }}
            >
              <img
                src="/work/masar-groups-page.jpg"
                alt="Screenshot of the Masar Groups website"
                loading="lazy"
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }}
              />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", padding: "0 8px 8px" }}>
              <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                <strong style={{ fontSize: "17px", fontWeight: "600" }}>{"Masar Groups"}</strong>
                <span style={{ fontSize: "14px", color: "#5A6178" }}>{"Construction, UAE"}</span>
              </span>
              <span aria-hidden="true" style={{ color: "#1F4FE0" }}>
                {"↗"}
              </span>
            </div>
          </a>
          <a
            className="card reveal"
            href="https://mandakini.nz"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: "#0A0D1A",
              background: "#FFFFFF",
              border: "1px solid #E4E8F1",
              borderRadius: "22px",
              padding: "12px",
              display: "flex",
              flexDirection: "column",
              gap: "14px",
            }}
          >
            <div
              data-picture-slot=""
              className="dz-shot"
              style={{
                width: "100%",
                aspectRatio: "4 / 3",
                borderRadius: "14px",
                background: "#E8EEFE",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "14px",
                color: "#1F4FE0",
              }}
            >
              <img
                src="/work/mandakini-page.jpg"
                alt="Screenshot of the Mandakini website"
                loading="lazy"
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }}
              />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", padding: "0 8px 8px" }}>
              <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                <strong style={{ fontSize: "17px", fontWeight: "600" }}>{"Mandakini"}</strong>
                <span style={{ fontSize: "14px", color: "#5A6178" }}>{"E-commerce, New Zealand"}</span>
              </span>
              <span aria-hidden="true" style={{ color: "#1F4FE0" }}>
                {"↗"}
              </span>
            </div>
          </a>
          <a
            className="card reveal"
            href="https://fourbridgesloans.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: "#0A0D1A",
              background: "#FFFFFF",
              border: "1px solid #E4E8F1",
              borderRadius: "22px",
              padding: "12px",
              display: "flex",
              flexDirection: "column",
              gap: "14px",
            }}
          >
            <div
              data-picture-slot=""
              className="dz-shot"
              style={{
                width: "100%",
                aspectRatio: "4 / 3",
                borderRadius: "14px",
                background: "#E8EEFE",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "14px",
                color: "#1F4FE0",
              }}
            >
              <img
                src="/work/four-bridges-page.jpg"
                alt="Screenshot of the Four Bridges Loans website"
                loading="lazy"
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }}
              />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", padding: "0 8px 8px" }}>
              <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                <strong style={{ fontSize: "17px", fontWeight: "600" }}>{"Four Bridges Loans"}</strong>
                <span style={{ fontSize: "14px", color: "#5A6178" }}>{"Finance, Kolkata"}</span>
              </span>
              <span aria-hidden="true" style={{ color: "#1F4FE0" }}>
                {"↗"}
              </span>
            </div>
          </a>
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
            {"Want to be our next project?"}
          </h2>{" "}
          <p style={{ position: "relative", margin: "0", maxWidth: "540px", fontSize: "18px", lineHeight: "1.6", color: "#A3ABCF" }}>
            {"Tell us what you’re building. You’ll get a clear plan and price within 48 hours."}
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
