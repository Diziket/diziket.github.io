"use client";
// Generated from the design export (Work). Edit the copy here; layout and styles come from the design.
/* eslint-disable @typescript-eslint/no-explicit-any, @next/next/no-img-element */
import Link from "next/link";
import { useDC } from "./dc";
import { Component } from "./Work.logic";
import "./Work.css";

export function WorkPage() {
  const { gRef, shipRef, gllRef, wRef, ...v }: any = useDC(Component);
  return (
    <div
      className="dz dz-work"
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
      <section className="ghero" style={{ maxWidth: "1240px", margin: "0 auto", padding: "56px 24px 0", boxSizing: "border-box" }}>
        {" "}
        <div className="ghero-g">
          {" "}
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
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
              {"OUR WORK"}
            </span>{" "}
            <h1
              className="up d1"
              style={{
                margin: "0",
                fontFamily: "var(--font-inter-tight), sans-serif",
                fontWeight: "600",
                fontSize: "clamp(48px, 6.4vw, 92px)",
                lineHeight: "0.95",
                letterSpacing: "-0.045em",
              }}
            >
              {"Our work,"}
              <br />
              <span style={{ color: "#1F4FE0" }}>{"on the map."}</span>
            </h1>{" "}
            <p className="up d2" style={{ margin: "0", maxWidth: "480px", fontSize: "19px", lineHeight: "1.55", color: "#5A6178" }}>
              {"Websites for clinics, stores, schools, lenders and NGOs, in India, the UK, the UAE and New Zealand."}
            </p>{" "}
            <span className="up d2" style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              <a
                href="#work"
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
                {"See the work "}
                <span aria-hidden="true">{"↓"}</span>
              </a>
              <Link
                href="/contact"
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
                {"Start a project"}
              </Link>
            </span>{" "}
          </div>{" "}
          <div className="up d2" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "14px" }}>
            {" "}
            <canvas
              ref={gRef}
              width="560"
              height="560"
              aria-label="Globe with routes from our studio in New Delhi to client locations"
              role="img"
              style={{ width: "100%", maxWidth: "600px", height: "auto", aspectRatio: "1" }}
            />{" "}
            <div
              style={{
                width: "100%",
                maxWidth: "520px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-end",
                gap: "16px",
              }}
            >
              {" "}
              <span style={{ display: "flex", flexDirection: "column", gap: "6px", minWidth: "0" }}>
                <span
                  style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "11px", letterSpacing: "0.12em", color: "#8A90A6" }}
                >
                  {"[ NOW SHOWING ]"}
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    fontWeight: "600",
                    fontSize: "20px",
                    letterSpacing: "-0.02em",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  <span style={{ color: "#8A90A6" }}>{"Diziket →"}</span>{" "}
                  <span ref={shipRef} style={{ color: "#0A0D1A" }}>
                    {"AG Caravela · United Kingdom"}
                  </span>
                </span>
              </span>{" "}
              <span
                style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "11px", color: "#5A6178", whiteSpace: "nowrap" }}
                ref={gllRef}
              >
                {"LAT +23.00° · LON +066.00°"}
              </span>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <section id="work" ref={wRef} style={{ paddingTop: "clamp(50px, 8.59vw, 110px)", overflow: "hidden" }}>
        {" "}
        <div
          style={{
            maxWidth: "1240px",
            margin: "0 auto",
            paddingLeft: "24px",
            paddingRight: "24px",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            gap: "28px",
          }}
        >
          {" "}
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "24px" }}>
            {" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "720px" }}>
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "13px", letterSpacing: "0.14em", color: "#1F4FE0" }}>
                {"[ SELECTED WORK ]"}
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
                {"Where the plan"}
                <br />
                {"meets the build."}
              </h2>
            </div>{" "}
            <div style={{ display: "flex", alignItems: "flex-end", gap: "20px" }}>
              {" "}
              <span
                style={{
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: "600",
                  fontSize: "64px",
                  letterSpacing: "-0.04em",
                  lineHeight: "0.9",
                  fontVariantNumeric: "tabular-nums",
                  display: "inline-flex",
                  alignItems: "flex-end",
                }}
              >
                <span className="wnumw">
                  <span className="wnum">{"01"}</span>
                </span>
                <span style={{ fontSize: "22px", color: "#9AA0B4", letterSpacing: "0", marginLeft: "6px" }}>
                  {"/ "}
                  <span className="wtot">{"18"}</span>
                </span>
              </span>{" "}
              <span style={{ display: "flex", gap: "8px" }}>
                {" "}
                <button type="button" className="warr wprev" aria-label="Previous project">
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
                    <path d="M19 12H5M11 6l-6 6 6 6" />
                  </svg>
                </button>{" "}
                <button type="button" className="warr warr-d wnext" aria-label="Next project">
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
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </button>{" "}
              </span>{" "}
            </div>{" "}
          </div>{" "}
          <span
            className="whint"
            style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "11px", letterSpacing: "0.12em", color: "#8A90A6" }}
          >
            {"HOVER A PROJECT TO SCROLL THE FULL PAGE · DRAG OR USE ← → TO BROWSE"}
          </span>{" "}
        </div>{" "}
        <div className="wwrap">
          {" "}
          <div className="wglow" /> <div className="wfloor" />{" "}
          <div
            className="wstage"
            tabIndex={0}
            aria-roledescription="carousel"
            aria-label="Selected projects. Use the left and right arrow keys to browse."
          >
            {" "}
            <div className="wc" data-i="0" style={{ opacity: "1" }}>
              {" "}
              <div className="wct">
                <div className="wci">
                  <div className="wbrow">
                    <i />
                    <i />
                    <i />
                    <span>{"adityadentalclinic.com"}</span>
                  </div>
                  <div className="wshot">
                    <img
                      className="wsimg"
                      data-src="/work/aditya-dental-page.jpg"
                      alt="Full-page screenshot of the Aditya Dental Clinic website"
                      width="1000"
                      height="6005"
                    />
                  </div>{" "}
                  <span className="wtags">
                    <span>{"[Website]"}</span>
                    <span>{"[Healthcare]"}</span>
                  </span>{" "}
                  <a href="#" className="wcs" data-i="0" tabIndex={-1}>
                    {"View case study "}
                    <span aria-hidden="true">{"→"}</span>
                  </a>{" "}
                  <span className="wdim" />{" "}
                </div>
              </div>{" "}
            </div>
            <div className="wc" data-i="1" style={{ opacity: "1" }}>
              {" "}
              <div className="wct">
                <div className="wci">
                  <div className="wbrow">
                    <i />
                    <i />
                    <i />
                    <span>{"agcaravela.co.uk"}</span>
                  </div>
                  <div className="wshot">
                    <img
                      className="wsimg"
                      data-src="/work/ag-caravela-page.jpg"
                      alt="Full-page screenshot of the AG Caravela website"
                      width="1000"
                      height="5112"
                    />
                  </div>{" "}
                  <span className="wtags">
                    <span>{"[Website]"}</span>
                    <span>{"[E-commerce]"}</span>
                  </span>{" "}
                  <a href="#" className="wcs" data-i="1" tabIndex={-1}>
                    {"View case study "}
                    <span aria-hidden="true">{"→"}</span>
                  </a>{" "}
                  <span className="wdim" />{" "}
                </div>
              </div>{" "}
            </div>
            <div className="wc" data-i="2" style={{ opacity: "0" }}>
              {" "}
              <div className="wct">
                <div className="wci">
                  <div className="wbrow">
                    <i />
                    <i />
                    <i />
                    <span>{"mandakini.nz"}</span>
                  </div>
                  <div className="wshot">
                    <img
                      className="wsimg"
                      data-src="/work/mandakini-page.jpg"
                      alt="Full-page screenshot of the Mandakini website"
                      width="1000"
                      height="4601"
                    />
                  </div>{" "}
                  <span className="wtags">
                    <span>{"[Website]"}</span>
                    <span>{"[E-commerce]"}</span>
                  </span>{" "}
                  <a href="#" className="wcs" data-i="2" tabIndex={-1}>
                    {"View case study "}
                    <span aria-hidden="true">{"→"}</span>
                  </a>{" "}
                  <span className="wdim" />{" "}
                </div>
              </div>{" "}
            </div>
            <div className="wc" data-i="3" style={{ opacity: "0" }}>
              {" "}
              <div className="wct">
                <div className="wci">
                  <div className="wbrow">
                    <i />
                    <i />
                    <i />
                    <span>{"fourbridgesloans.com"}</span>
                  </div>
                  <div className="wshot">
                    <img
                      className="wsimg"
                      data-src="/work/four-bridges-page.jpg"
                      alt="Full-page screenshot of the Four Bridges Loans website"
                      width="1000"
                      height="4168"
                    />
                  </div>{" "}
                  <span className="wtags">
                    <span>{"[Website]"}</span>
                    <span>{"[Finance]"}</span>
                  </span>{" "}
                  <a href="#" className="wcs" data-i="3" tabIndex={-1}>
                    {"View case study "}
                    <span aria-hidden="true">{"→"}</span>
                  </a>{" "}
                  <span className="wdim" />{" "}
                </div>
              </div>{" "}
            </div>
            <div className="wc" data-i="4" style={{ opacity: "0" }}>
              {" "}
              <div className="wct">
                <div className="wci">
                  <div className="wbrow">
                    <i />
                    <i />
                    <i />
                    <span>{"venkatpadmaortho.com"}</span>
                  </div>
                  <div className="wshot">
                    <img
                      className="wsimg"
                      data-src="/work/venkat-padma-page.jpg"
                      alt="Full-page screenshot of the Venkat Padma Ortho Clinic website"
                      width="1000"
                      height="5327"
                    />
                  </div>{" "}
                  <span className="wtags">
                    <span>{"[Website]"}</span>
                    <span>{"[Healthcare]"}</span>
                  </span>{" "}
                  <a href="#" className="wcs" data-i="4" tabIndex={-1}>
                    {"View case study "}
                    <span aria-hidden="true">{"→"}</span>
                  </a>{" "}
                  <span className="wdim" />{" "}
                </div>
              </div>{" "}
            </div>
            <div className="wc" data-i="5" style={{ opacity: "0" }}>
              {" "}
              <div className="wct">
                <div className="wci">
                  <div className="wbrow">
                    <i />
                    <i />
                    <i />
                    <span>{"aashritha.org"}</span>
                  </div>
                  <div className="wshot">
                    <img
                      className="wsimg"
                      data-src="/work/aashritha-page.jpg"
                      alt="Full-page screenshot of the Aashritha Charitable Trust website"
                      width="1000"
                      height="6744"
                    />
                  </div>{" "}
                  <span className="wtags">
                    <span>{"[Website]"}</span>
                    <span>{"[Non-profit]"}</span>
                  </span>{" "}
                  <a href="#" className="wcs" data-i="5" tabIndex={-1}>
                    {"View case study "}
                    <span aria-hidden="true">{"→"}</span>
                  </a>{" "}
                  <span className="wdim" />{" "}
                </div>
              </div>{" "}
            </div>
            <div className="wc" data-i="6" style={{ opacity: "0" }}>
              {" "}
              <div className="wct">
                <div className="wci">
                  <div className="wbrow">
                    <i />
                    <i />
                    <i />
                    <span>{"pitchperfect.co.in"}</span>
                  </div>
                  <div className="wshot">
                    <img
                      className="wsimg"
                      data-src="/work/pitch-perfect-page.jpg"
                      alt="Full-page screenshot of the Pitch Perfect India website"
                      width="1000"
                      height="3736"
                    />
                  </div>{" "}
                  <span className="wtags">
                    <span>{"[Website]"}</span>
                    <span>{"[Training]"}</span>
                  </span>{" "}
                  <a href="#" className="wcs" data-i="6" tabIndex={-1}>
                    {"View case study "}
                    <span aria-hidden="true">{"→"}</span>
                  </a>{" "}
                  <span className="wdim" />{" "}
                </div>
              </div>{" "}
            </div>
            <div className="wc" data-i="7" style={{ opacity: "0" }}>
              {" "}
              <div className="wct">
                <div className="wci">
                  <div className="wbrow">
                    <i />
                    <i />
                    <i />
                    <span>{"srivaidya"}</span>
                  </div>
                  <div className="wshot">
                    <img
                      className="wsimg"
                      data-src="/work/sri-vaidya-page.jpg"
                      alt="Full-page screenshot of the Sri Vaidya Ayurveda website"
                      width="1000"
                      height="5101"
                    />
                  </div>{" "}
                  <span className="wtags">
                    <span>{"[Website]"}</span>
                    <span>{"[Healthcare]"}</span>
                  </span>{" "}
                  <a href="#" className="wcs" data-i="7" tabIndex={-1}>
                    {"View case study "}
                    <span aria-hidden="true">{"→"}</span>
                  </a>{" "}
                  <span className="wdim" />{" "}
                </div>
              </div>{" "}
            </div>
            <div className="wc" data-i="8" style={{ opacity: "0" }}>
              {" "}
              <div className="wct">
                <div className="wci">
                  <div className="wbrow">
                    <i />
                    <i />
                    <i />
                    <span>{"masargroups.com"}</span>
                  </div>
                  <div className="wshot">
                    <img
                      className="wsimg"
                      data-src="/work/masar-groups-page.jpg"
                      alt="Full-page screenshot of the Masar Groups website"
                      width="1000"
                      height="6744"
                    />
                  </div>{" "}
                  <span className="wtags">
                    <span>{"[Website]"}</span>
                    <span>{"[Construction]"}</span>
                  </span>{" "}
                  <a href="#" className="wcs" data-i="8" tabIndex={-1}>
                    {"View case study "}
                    <span aria-hidden="true">{"→"}</span>
                  </a>{" "}
                  <span className="wdim" />{" "}
                </div>
              </div>{" "}
            </div>
            <div className="wc" data-i="9" style={{ opacity: "0" }}>
              {" "}
              <div className="wct">
                <div className="wci">
                  <div className="wbrow">
                    <i />
                    <i />
                    <i />
                    <span>{"hcswoodworks.com"}</span>
                  </div>
                  <div className="wshot">
                    <img
                      className="wsimg"
                      data-src="/work/hcs-woodworks-page.jpg"
                      alt="Full-page screenshot of the HCS Woodworks website"
                      width="1000"
                      height="3694"
                    />
                  </div>{" "}
                  <span className="wtags">
                    <span>{"[Website]"}</span>
                    <span>{"[E-commerce]"}</span>
                  </span>{" "}
                  <a href="#" className="wcs" data-i="9" tabIndex={-1}>
                    {"View case study "}
                    <span aria-hidden="true">{"→"}</span>
                  </a>{" "}
                  <span className="wdim" />{" "}
                </div>
              </div>{" "}
            </div>
            <div className="wc" data-i="10" style={{ opacity: "0" }}>
              {" "}
              <div className="wct">
                <div className="wci">
                  <div className="wbrow">
                    <i />
                    <i />
                    <i />
                    <span>{"parnika.co"}</span>
                  </div>
                  <div className="wshot">
                    <img
                      className="wsimg"
                      data-src="/work/parnika-page.jpg"
                      alt="Full-page screenshot of the Parnika website"
                      width="1000"
                      height="6985"
                    />
                  </div>{" "}
                  <span className="wtags">
                    <span>{"[Website]"}</span>
                    <span>{"[E-commerce]"}</span>
                  </span>{" "}
                  <a href="#" className="wcs" data-i="10" tabIndex={-1}>
                    {"View case study "}
                    <span aria-hidden="true">{"→"}</span>
                  </a>{" "}
                  <span className="wdim" />{" "}
                </div>
              </div>{" "}
            </div>
            <div className="wc" data-i="11" style={{ opacity: "0" }}>
              {" "}
              <div className="wct">
                <div className="wci">
                  <div className="wbrow">
                    <i />
                    <i />
                    <i />
                    <span>{"neomlmsoftware.com"}</span>
                  </div>
                  <div className="wshot">
                    <img
                      className="wsimg"
                      data-src="/work/neo-mlm-page.jpg"
                      alt="Full-page screenshot of the Neo MLM Software website"
                      width="1000"
                      height="5028"
                    />
                  </div>{" "}
                  <span className="wtags">
                    <span>{"[Website]"}</span>
                    <span>{"[Software]"}</span>
                  </span>{" "}
                  <a href="#" className="wcs" data-i="11" tabIndex={-1}>
                    {"View case study "}
                    <span aria-hidden="true">{"→"}</span>
                  </a>{" "}
                  <span className="wdim" />{" "}
                </div>
              </div>{" "}
            </div>
            <div className="wc" data-i="12" style={{ opacity: "0" }}>
              {" "}
              <div className="wct">
                <div className="wci">
                  <div className="wbrow">
                    <i />
                    <i />
                    <i />
                    <span>{"microinstitute.in"}</span>
                  </div>
                  <div className="wshot">
                    <img
                      className="wsimg"
                      data-src="/work/micro-institute-page.jpg"
                      alt="Full-page screenshot of the Micro Institute website"
                      width="1000"
                      height="3587"
                    />
                  </div>{" "}
                  <span className="wtags">
                    <span>{"[Website]"}</span>
                    <span>{"[Education]"}</span>
                  </span>{" "}
                  <a href="#" className="wcs" data-i="12" tabIndex={-1}>
                    {"View case study "}
                    <span aria-hidden="true">{"→"}</span>
                  </a>{" "}
                  <span className="wdim" />{" "}
                </div>
              </div>{" "}
            </div>
            <div className="wc" data-i="13" style={{ opacity: "0" }}>
              {" "}
              <div className="wct">
                <div className="wci">
                  <div className="wbrow">
                    <i />
                    <i />
                    <i />
                    <span>{"theaquaexpert.in"}</span>
                  </div>
                  <div className="wshot">
                    <img
                      className="wsimg"
                      data-src="/work/aqua-expert-page.jpg"
                      alt="Full-page screenshot of the The Aqua Expert website"
                      width="1000"
                      height="2794"
                    />
                  </div>{" "}
                  <span className="wtags">
                    <span>{"[Website]"}</span>
                    <span>{"[Services]"}</span>
                  </span>{" "}
                  <a href="#" className="wcs" data-i="13" tabIndex={-1}>
                    {"View case study "}
                    <span aria-hidden="true">{"→"}</span>
                  </a>{" "}
                  <span className="wdim" />{" "}
                </div>
              </div>{" "}
            </div>
            <div className="wc" data-i="14" style={{ opacity: "0" }}>
              {" "}
              <div className="wct">
                <div className="wci">
                  <div className="wbrow">
                    <i />
                    <i />
                    <i />
                    <span>{"schoolbumblebees"}</span>
                  </div>
                  <div className="wshot">
                    <img
                      className="wsimg"
                      data-src="/work/bumble-bees-page.jpg"
                      alt="Full-page screenshot of the Bumble Bees School website"
                      width="1000"
                      height="4392"
                    />
                  </div>{" "}
                  <span className="wtags">
                    <span>{"[Website]"}</span>
                    <span>{"[Education]"}</span>
                  </span>{" "}
                  <a href="#" className="wcs" data-i="14" tabIndex={-1}>
                    {"View case study "}
                    <span aria-hidden="true">{"→"}</span>
                  </a>{" "}
                  <span className="wdim" />{" "}
                </div>
              </div>{" "}
            </div>
            <div className="wc" data-i="15" style={{ opacity: "0" }}>
              {" "}
              <div className="wct">
                <div className="wci">
                  <div className="wbrow">
                    <i />
                    <i />
                    <i />
                    <span>{"musbymuskaan"}</span>
                  </div>
                  <div className="wshot">
                    <img
                      className="wsimg"
                      data-src="/work/mus-by-muskaan-page.jpg"
                      alt="Full-page screenshot of the MUS by Muskaan website"
                      width="1000"
                      height="2805"
                    />
                  </div>{" "}
                  <span className="wtags">
                    <span>{"[Website]"}</span>
                    <span>{"[Fashion]"}</span>
                  </span>{" "}
                  <a href="#" className="wcs" data-i="15" tabIndex={-1}>
                    {"View case study "}
                    <span aria-hidden="true">{"→"}</span>
                  </a>{" "}
                  <span className="wdim" />{" "}
                </div>
              </div>{" "}
            </div>
            <div className="wc" data-i="16" style={{ opacity: "0" }}>
              {" "}
              <div className="wct">
                <div className="wci">
                  <div className="wbrow">
                    <i />
                    <i />
                    <i />
                    <span>{"bulktshirtsadda.com"}</span>
                  </div>
                  <div className="wshot">
                    <img
                      className="wsimg"
                      data-src="/work/bulk-tshirts-addda-page.jpg"
                      alt="Full-page screenshot of the Bulk T-Shirts Adda website"
                      width="1000"
                      height="7000"
                    />
                  </div>{" "}
                  <span className="wtags">
                    <span>{"[Website]"}</span>
                    <span>{"[Manufacturing]"}</span>
                  </span>{" "}
                  <a href="#" className="wcs" data-i="16" tabIndex={-1}>
                    {"View case study "}
                    <span aria-hidden="true">{"→"}</span>
                  </a>{" "}
                  <span className="wdim" />{" "}
                </div>
              </div>{" "}
            </div>
            <div className="wc" data-i="17" style={{ opacity: "1" }}>
              {" "}
              <div className="wct">
                <div className="wci">
                  <div className="wbrow">
                    <i />
                    <i />
                    <i />
                    <span>{"arthtattva.com"}</span>
                  </div>
                  <div className="wshot">
                    <img
                      className="wsimg"
                      data-src="/work/arthtattva-page.jpg"
                      alt="Full-page screenshot of the Arthtattva website"
                      width="1000"
                      height="1204"
                    />
                  </div>{" "}
                  <span className="wtags">
                    <span>{"[Website]"}</span>
                    <span>{"[Finance]"}</span>
                  </span>{" "}
                  <a href="#" className="wcs" data-i="17" tabIndex={-1}>
                    {"View case study "}
                    <span aria-hidden="true">{"→"}</span>
                  </a>{" "}
                  <span className="wdim" />{" "}
                </div>
              </div>{" "}
            </div>{" "}
          </div>{" "}
          <div className="wcur" aria-hidden="true">
            <span>{"DRAG"}</span>
          </div>{" "}
        </div>{" "}
        <div
          style={{
            maxWidth: "1240px",
            margin: "0 auto",
            paddingLeft: "24px",
            paddingRight: "24px",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "24px",
          }}
        >
          {" "}
          <div className="winfo" aria-live="polite">
            <div className="wi on" data-i="0">
              {" "}
              <span
                className="wi1"
                style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.12em", color: "#1F4FE0" }}
              >
                {"WEBSITE · HEALTHCARE"}
              </span>{" "}
              <span
                className="wi2"
                style={{
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: "600",
                  fontSize: "40px",
                  letterSpacing: "-0.03em",
                  lineHeight: "1.05",
                }}
              >
                {"Aditya Dental Clinic"}
              </span>{" "}
              <span className="wi3" style={{ fontSize: "17px", color: "#5A6178" }}>
                {"Dental clinic website with doctor profiles and appointment booking · Ahmedabad"}
              </span>{" "}
              <a href="#" className="wlink wi4">
                {"View case study "}
                <span aria-hidden="true">{"↗"}</span>
              </a>{" "}
            </div>
            <div className="wi" data-i="1">
              {" "}
              <span
                className="wi1"
                style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.12em", color: "#1F4FE0" }}
              >
                {"WEBSITE · E-COMMERCE"}
              </span>{" "}
              <span
                className="wi2"
                style={{
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: "600",
                  fontSize: "40px",
                  letterSpacing: "-0.03em",
                  lineHeight: "1.05",
                }}
              >
                {"AG Caravela"}
              </span>{" "}
              <span className="wi3" style={{ fontSize: "17px", color: "#5A6178" }}>
                {"Online store for Portuguese spirits and wines · United Kingdom"}
              </span>{" "}
              <a href="#" className="wlink wi4">
                {"View case study "}
                <span aria-hidden="true">{"↗"}</span>
              </a>{" "}
            </div>
            <div className="wi" data-i="2">
              {" "}
              <span
                className="wi1"
                style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.12em", color: "#1F4FE0" }}
              >
                {"WEBSITE · E-COMMERCE"}
              </span>{" "}
              <span
                className="wi2"
                style={{
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: "600",
                  fontSize: "40px",
                  letterSpacing: "-0.03em",
                  lineHeight: "1.05",
                }}
              >
                {"Mandakini"}
              </span>{" "}
              <span className="wi3" style={{ fontSize: "17px", color: "#5A6178" }}>
                {"Spirits brand and online store with a cocktail recipe book · New Zealand"}
              </span>{" "}
              <a href="#" className="wlink wi4">
                {"View case study "}
                <span aria-hidden="true">{"↗"}</span>
              </a>{" "}
            </div>
            <div className="wi" data-i="3">
              {" "}
              <span
                className="wi1"
                style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.12em", color: "#1F4FE0" }}
              >
                {"WEBSITE · FINANCE"}
              </span>{" "}
              <span
                className="wi2"
                style={{
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: "600",
                  fontSize: "40px",
                  letterSpacing: "-0.03em",
                  lineHeight: "1.05",
                }}
              >
                {"Four Bridges Loans"}
              </span>{" "}
              <span className="wi3" style={{ fontSize: "17px", color: "#5A6178" }}>
                {"Business and home loan website with eligibility check · Kolkata"}
              </span>{" "}
              <a href="#" className="wlink wi4">
                {"View case study "}
                <span aria-hidden="true">{"↗"}</span>
              </a>{" "}
            </div>
            <div className="wi" data-i="4">
              {" "}
              <span
                className="wi1"
                style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.12em", color: "#1F4FE0" }}
              >
                {"WEBSITE · HEALTHCARE"}
              </span>{" "}
              <span
                className="wi2"
                style={{
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: "600",
                  fontSize: "40px",
                  letterSpacing: "-0.03em",
                  lineHeight: "1.05",
                }}
              >
                {"Venkat Padma Ortho Clinic"}
              </span>{" "}
              <span className="wi3" style={{ fontSize: "17px", color: "#5A6178" }}>
                {"Orthopaedic clinic website with timings and appointments · Visakhapatnam"}
              </span>{" "}
              <a href="#" className="wlink wi4">
                {"View case study "}
                <span aria-hidden="true">{"↗"}</span>
              </a>{" "}
            </div>
            <div className="wi" data-i="5">
              {" "}
              <span
                className="wi1"
                style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.12em", color: "#1F4FE0" }}
              >
                {"WEBSITE · NON-PROFIT"}
              </span>{" "}
              <span
                className="wi2"
                style={{
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: "600",
                  fontSize: "40px",
                  letterSpacing: "-0.03em",
                  lineHeight: "1.05",
                }}
              >
                {"Aashritha Charitable Trust"}
              </span>{" "}
              <span className="wi3" style={{ fontSize: "17px", color: "#5A6178" }}>
                {"NGO website with campaigns, gallery and online donations · Vijayawada"}
              </span>{" "}
              <a href="#" className="wlink wi4">
                {"View case study "}
                <span aria-hidden="true">{"↗"}</span>
              </a>{" "}
            </div>
            <div className="wi" data-i="6">
              {" "}
              <span
                className="wi1"
                style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.12em", color: "#1F4FE0" }}
              >
                {"WEBSITE · TRAINING"}
              </span>{" "}
              <span
                className="wi2"
                style={{
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: "600",
                  fontSize: "40px",
                  letterSpacing: "-0.03em",
                  lineHeight: "1.05",
                }}
              >
                {"Pitch Perfect India"}
              </span>{" "}
              <span className="wi3" style={{ fontSize: "17px", color: "#5A6178" }}>
                {"Sales training and recruitment company website · Pune"}
              </span>{" "}
              <a href="#" className="wlink wi4">
                {"View case study "}
                <span aria-hidden="true">{"↗"}</span>
              </a>{" "}
            </div>
            <div className="wi" data-i="7">
              {" "}
              <span
                className="wi1"
                style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.12em", color: "#1F4FE0" }}
              >
                {"WEBSITE · HEALTHCARE"}
              </span>{" "}
              <span
                className="wi2"
                style={{
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: "600",
                  fontSize: "40px",
                  letterSpacing: "-0.03em",
                  lineHeight: "1.05",
                }}
              >
                {"Sri Vaidya Ayurveda"}
              </span>{" "}
              <span className="wi3" style={{ fontSize: "17px", color: "#5A6178" }}>
                {"Ayurveda and Panchakarma hospital website · Delhi NCR"}
              </span>{" "}
              <a href="#" className="wlink wi4">
                {"View case study "}
                <span aria-hidden="true">{"↗"}</span>
              </a>{" "}
            </div>
            <div className="wi" data-i="8">
              {" "}
              <span
                className="wi1"
                style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.12em", color: "#1F4FE0" }}
              >
                {"WEBSITE · CONSTRUCTION"}
              </span>{" "}
              <span
                className="wi2"
                style={{
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: "600",
                  fontSize: "40px",
                  letterSpacing: "-0.03em",
                  lineHeight: "1.05",
                }}
              >
                {"Masar Groups"}
              </span>{" "}
              <span className="wi3" style={{ fontSize: "17px", color: "#5A6178" }}>
                {"Construction and interiors company website · UAE"}
              </span>{" "}
              <a href="#" className="wlink wi4">
                {"View case study "}
                <span aria-hidden="true">{"↗"}</span>
              </a>{" "}
            </div>
            <div className="wi" data-i="9">
              {" "}
              <span
                className="wi1"
                style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.12em", color: "#1F4FE0" }}
              >
                {"WEBSITE · E-COMMERCE"}
              </span>{" "}
              <span
                className="wi2"
                style={{
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: "600",
                  fontSize: "40px",
                  letterSpacing: "-0.03em",
                  lineHeight: "1.05",
                }}
              >
                {"HCS Woodworks"}
              </span>{" "}
              <span className="wi3" style={{ fontSize: "17px", color: "#5A6178" }}>
                {"Furniture and interiors store with product catalogue · New Delhi"}
              </span>{" "}
              <a href="#" className="wlink wi4">
                {"View case study "}
                <span aria-hidden="true">{"↗"}</span>
              </a>{" "}
            </div>
            <div className="wi" data-i="10">
              {" "}
              <span
                className="wi1"
                style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.12em", color: "#1F4FE0" }}
              >
                {"WEBSITE · E-COMMERCE"}
              </span>{" "}
              <span
                className="wi2"
                style={{
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: "600",
                  fontSize: "40px",
                  letterSpacing: "-0.03em",
                  lineHeight: "1.05",
                }}
              >
                {"Parnika"}
              </span>{" "}
              <span className="wi3" style={{ fontSize: "17px", color: "#5A6178" }}>
                {"Sterling silver jewellery online store"}
              </span>{" "}
              <a href="#" className="wlink wi4">
                {"View case study "}
                <span aria-hidden="true">{"↗"}</span>
              </a>{" "}
            </div>
            <div className="wi" data-i="11">
              {" "}
              <span
                className="wi1"
                style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.12em", color: "#1F4FE0" }}
              >
                {"WEBSITE · SOFTWARE"}
              </span>{" "}
              <span
                className="wi2"
                style={{
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: "600",
                  fontSize: "40px",
                  letterSpacing: "-0.03em",
                  lineHeight: "1.05",
                }}
              >
                {"Neo MLM Software"}
              </span>{" "}
              <span className="wi3" style={{ fontSize: "17px", color: "#5A6178" }}>
                {"SaaS website for an MLM software company · Kerala"}
              </span>{" "}
              <a href="#" className="wlink wi4">
                {"View case study "}
                <span aria-hidden="true">{"↗"}</span>
              </a>{" "}
            </div>
            <div className="wi" data-i="12">
              {" "}
              <span
                className="wi1"
                style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.12em", color: "#1F4FE0" }}
              >
                {"WEBSITE · EDUCATION"}
              </span>{" "}
              <span
                className="wi2"
                style={{
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: "600",
                  fontSize: "40px",
                  letterSpacing: "-0.03em",
                  lineHeight: "1.05",
                }}
              >
                {"Micro Institute"}
              </span>{" "}
              <span className="wi3" style={{ fontSize: "17px", color: "#5A6178" }}>
                {"Education and placement institute with course catalogue · Kanpur"}
              </span>{" "}
              <a href="#" className="wlink wi4">
                {"View case study "}
                <span aria-hidden="true">{"↗"}</span>
              </a>{" "}
            </div>
            <div className="wi" data-i="13">
              {" "}
              <span
                className="wi1"
                style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.12em", color: "#1F4FE0" }}
              >
                {"WEBSITE · SERVICES"}
              </span>{" "}
              <span
                className="wi2"
                style={{
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: "600",
                  fontSize: "40px",
                  letterSpacing: "-0.03em",
                  lineHeight: "1.05",
                }}
              >
                {"The Aqua Expert"}
              </span>{" "}
              <span className="wi3" style={{ fontSize: "17px", color: "#5A6178" }}>
                {"RO water purifier sales, service and AMC website · Muzaffarnagar"}
              </span>{" "}
              <a href="#" className="wlink wi4">
                {"View case study "}
                <span aria-hidden="true">{"↗"}</span>
              </a>{" "}
            </div>
            <div className="wi" data-i="14">
              {" "}
              <span
                className="wi1"
                style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.12em", color: "#1F4FE0" }}
              >
                {"WEBSITE · EDUCATION"}
              </span>{" "}
              <span
                className="wi2"
                style={{
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: "600",
                  fontSize: "40px",
                  letterSpacing: "-0.03em",
                  lineHeight: "1.05",
                }}
              >
                {"Bumble Bees School"}
              </span>{" "}
              <span className="wi3" style={{ fontSize: "17px", color: "#5A6178" }}>
                {"Preschool and daycare website · Pune"}
              </span>{" "}
              <a href="#" className="wlink wi4">
                {"View case study "}
                <span aria-hidden="true">{"↗"}</span>
              </a>{" "}
            </div>
            <div className="wi" data-i="15">
              {" "}
              <span
                className="wi1"
                style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.12em", color: "#1F4FE0" }}
              >
                {"WEBSITE · FASHION"}
              </span>{" "}
              <span
                className="wi2"
                style={{
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: "600",
                  fontSize: "40px",
                  letterSpacing: "-0.03em",
                  lineHeight: "1.05",
                }}
              >
                {"MUS by Muskaan"}
              </span>{" "}
              <span className="wi3" style={{ fontSize: "17px", color: "#5A6178" }}>
                {"Sustainable fashion label and online store"}
              </span>{" "}
              <a href="#" className="wlink wi4">
                {"View case study "}
                <span aria-hidden="true">{"↗"}</span>
              </a>{" "}
            </div>
            <div className="wi" data-i="16">
              {" "}
              <span
                className="wi1"
                style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.12em", color: "#1F4FE0" }}
              >
                {"WEBSITE · MANUFACTURING"}
              </span>{" "}
              <span
                className="wi2"
                style={{
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: "600",
                  fontSize: "40px",
                  letterSpacing: "-0.03em",
                  lineHeight: "1.05",
                }}
              >
                {"Bulk T-Shirts Adda"}
              </span>{" "}
              <span className="wi3" style={{ fontSize: "17px", color: "#5A6178" }}>
                {"T-shirt manufacturer and wholesaler website · Delhi"}
              </span>{" "}
              <a href="#" className="wlink wi4">
                {"View case study "}
                <span aria-hidden="true">{"↗"}</span>
              </a>{" "}
            </div>
            <div className="wi" data-i="17">
              {" "}
              <span
                className="wi1"
                style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", letterSpacing: "0.12em", color: "#1F4FE0" }}
              >
                {"WEBSITE · FINANCE"}
              </span>{" "}
              <span
                className="wi2"
                style={{
                  fontFamily: "var(--font-inter-tight), sans-serif",
                  fontWeight: "600",
                  fontSize: "40px",
                  letterSpacing: "-0.03em",
                  lineHeight: "1.05",
                }}
              >
                {"Arthtattva"}
              </span>{" "}
              <span className="wi3" style={{ fontSize: "17px", color: "#5A6178" }}>
                {"Audit, tax and accounting firm website · Bengaluru"}
              </span>{" "}
              <a href="#" className="wlink wi4">
                {"View case study "}
                <span aria-hidden="true">{"↗"}</span>
              </a>{" "}
            </div>
          </div>{" "}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "14px" }}>
            {" "}
            <div style={{ display: "flex", gap: "6px", alignItems: "center", flexWrap: "wrap", justifyContent: "center" }}>
              <button type="button" className="wdot on" data-i="0" aria-label="Show project 1" />
              <button type="button" className="wdot" data-i="1" aria-label="Show project 2" />
              <button type="button" className="wdot" data-i="2" aria-label="Show project 3" />
              <button type="button" className="wdot" data-i="3" aria-label="Show project 4" />
              <button type="button" className="wdot" data-i="4" aria-label="Show project 5" />
              <button type="button" className="wdot" data-i="5" aria-label="Show project 6" />
              <button type="button" className="wdot" data-i="6" aria-label="Show project 7" />
              <button type="button" className="wdot" data-i="7" aria-label="Show project 8" />
              <button type="button" className="wdot" data-i="8" aria-label="Show project 9" />
              <button type="button" className="wdot" data-i="9" aria-label="Show project 10" />
              <button type="button" className="wdot" data-i="10" aria-label="Show project 11" />
              <button type="button" className="wdot" data-i="11" aria-label="Show project 12" />
              <button type="button" className="wdot" data-i="12" aria-label="Show project 13" />
              <button type="button" className="wdot" data-i="13" aria-label="Show project 14" />
              <button type="button" className="wdot" data-i="14" aria-label="Show project 15" />
              <button type="button" className="wdot" data-i="15" aria-label="Show project 16" />
              <button type="button" className="wdot" data-i="16" aria-label="Show project 17" />
              <button type="button" className="wdot" data-i="17" aria-label="Show project 18" />
            </div>{" "}
            <span className="wbar">
              <i />
            </span>{" "}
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
                    {"Can I see more work?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"Yes. On a call we walk you through more projects, including some we can only show privately."}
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
                    {"Do you work with clients outside India?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {
                  "Yes. We work across time zones over calls, WhatsApp and shared boards, with hours that overlap the Gulf, Europe and North America."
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
                    {"Can I speak to a past client?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"Yes, on request. We’ll connect you with a client whose project is close to yours."}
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
                    {"What would my project cost?"}
                  </span>
                </span>
                <span className="plus" aria-hidden="true" style={{ transition: "transform .3s", fontSize: "28px", color: "#5A6178" }}>
                  {"+"}
                </span>
              </summary>{" "}
              <p style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "17px", lineHeight: "1.6", color: "#5A6178" }}>
                {"It depends on scope. You get one fixed quote after a free call, before any work starts."}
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
              {"Like what you see? Tell us what you’re building and we’ll show you work close to it on a call."}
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
              <select name="service" defaultValue={"Not sure yet"}>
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
