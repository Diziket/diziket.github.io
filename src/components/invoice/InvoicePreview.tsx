/* eslint-disable @next/next/no-img-element -- logos and QR codes are local data: URLs */
import { forwardRef, type CSSProperties, type ReactNode } from "react";
import { amountInWords, computeTotals, formatDate, formatMoney, type Invoice } from "@/lib/invoice";

export const A4_WIDTH = 794; // px at 96 dpi
export const A4_HEIGHT = 1123;

const STATUS_LABEL = { unpaid: "Unpaid", partial: "Partially paid", paid: "Paid" } as const;
const TERMS_SIZE = { sm: 10, md: 11.5, lg: 13, xl: 15 } as const;

function Lines({ text }: { text: string }) {
  return (
    <>
      {text
        .split("\n")
        .filter(Boolean)
        .map((l, i) => (
          <span key={i} style={{ display: "block" }}>
            {l}
          </span>
        ))}
    </>
  );
}

function Label({ children, color }: { children: ReactNode; color?: string }) {
  return (
    <div style={{ fontSize: 9.5, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: color ?? "var(--inv-accent)", marginBottom: 6 }}>
      {children}
    </div>
  );
}

/** The invoice as an A4 page. Fixed pixel size so the PDF matches the preview exactly. */
export const InvoicePreview = forwardRef<HTMLDivElement, { inv: Invoice }>(function InvoicePreview({ inv }, ref) {
  const t = computeTotals(inv);
  const m = (v: number) => formatMoney(v, inv.currency);
  const tpl = inv.template;
  const serif = tpl === "editorial";
  const banded = tpl === "band";
  const railed = tpl === "rail";
  const boxed = tpl === "grid";
  const minimal = tpl === "minimal";

  const vars = { "--inv-accent": inv.accent, "--inv-dark": inv.dark } as CSSProperties;
  const rule = minimal || serif ? "1px solid #e5e7eb" : "1px solid #e4e8f1";
  const box: CSSProperties = boxed ? { border: "1px solid #dfe3ec", borderRadius: 8, padding: 14 } : {};
  const hasBank = inv.bankName || inv.accountHolder || inv.accountNumber || inv.ifsc || inv.upi;
  const items = inv.items.filter((it) => it.description || it.rate || it.qty !== 1);
  const shownItems = items.length ? items : inv.items;
  const halfTax = Math.round((t.tax / 2) * 100) / 100;
  const halfRate = inv.taxPct / 2;

  const title = (
    <div style={{ textAlign: banded ? "right" : railed || minimal || serif ? "left" : "right" }}>
      <div
        style={{
          fontFamily: serif ? "Georgia, 'Times New Roman', serif" : "var(--font-inter-tight), var(--font-inter), sans-serif",
          fontSize: serif ? 44 : minimal ? 30 : 36,
          fontWeight: serif ? 400 : 700,
          fontStyle: serif ? "italic" : "normal",
          letterSpacing: serif ? "0" : "-0.02em",
          lineHeight: 1,
          color: banded ? "#fff" : serif || minimal ? inv.dark : inv.accent,
        }}
      >
        Invoice
      </div>
      <div style={{ marginTop: 8, fontSize: 12, color: banded ? "rgba(255,255,255,0.8)" : "#5a6178" }}>
        No. <strong style={{ color: banded ? "#fff" : inv.dark }}>{inv.invoiceNumber || "—"}</strong>
      </div>
    </div>
  );

  const brand = (
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      {inv.logo && <img src={inv.logo} alt="" style={{ maxHeight: 56, maxWidth: 150, objectFit: "contain" }} />}
      <div style={{ fontSize: 17, fontWeight: 700, color: banded ? "#fff" : inv.dark }}>{inv.businessName || "Your business name"}</div>
    </div>
  );

  return (
    <div
      ref={ref}
      style={{
        ...vars,
        width: A4_WIDTH,
        minHeight: A4_HEIGHT,
        background: "#fff",
        color: "#1d2233",
        fontFamily: "var(--font-inter), system-ui, sans-serif",
        fontSize: 12,
        lineHeight: 1.5,
        position: "relative",
        display: "flex",
        boxSizing: "border-box",
      }}
    >
      {railed && <div style={{ width: 18, background: inv.accent, flex: "none" }} />}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: banded ? 0 : minimal ? "64px 64px 48px" : "48px 52px 40px" }}>
        {/* Header */}
        {banded ? (
          <div style={{ background: inv.dark, padding: "40px 52px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 24 }}>
            {brand}
            {title}
          </div>
        ) : (
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: railed || minimal || serif ? "flex-end" : "flex-start",
              gap: 24,
              paddingBottom: 22,
              borderBottom: serif ? `2px solid ${inv.dark}` : tpl === "classic" ? `3px solid ${inv.accent}` : rule,
            }}
          >
            {railed || minimal || serif ? title : brand}
            {railed || minimal || serif ? brand : title}
          </div>
        )}

        <div style={{ padding: banded ? "28px 52px 40px" : 0, display: "flex", flexDirection: "column", flex: 1 }}>
          {/* Dates and status */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: boxed ? 10 : 0, marginTop: banded ? 0 : 22 }}>
            {[
              ["Invoice date", formatDate(inv.invoiceDate)],
              ["Due date", formatDate(inv.dueDate)],
              ["Status", STATUS_LABEL[inv.status]],
            ].map(([k, v]) => (
              <div key={k} style={box}>
                <Label color={serif || minimal ? "#6b7187" : undefined}>{k}</Label>
                <div style={{ fontWeight: 600, color: k === "Status" && inv.status === "paid" ? "#0e7a4f" : inv.dark }}>{v || "—"}</div>
              </div>
            ))}
          </div>

          {/* From / Bill to */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: boxed ? 10 : 32, marginTop: 24 }}>
            <div style={box}>
              <Label color={serif || minimal ? "#6b7187" : undefined}>From</Label>
              <div style={{ fontWeight: 700, color: inv.dark, fontSize: 13 }}>{inv.businessName || "Your business name"}</div>
              {inv.contactName && <div>{inv.contactName}</div>}
              {inv.address && <div style={{ color: "#5a6178" }}><Lines text={inv.address} /></div>}
              {inv.email && <div style={{ color: "#5a6178" }}>{inv.email}</div>}
              {inv.phone && <div style={{ color: "#5a6178" }}>{inv.phone}</div>}
              {inv.gstin && <div style={{ marginTop: 4 }}>GSTIN: <strong>{inv.gstin}</strong></div>}
            </div>
            <div style={box}>
              <Label color={serif || minimal ? "#6b7187" : undefined}>Bill to</Label>
              <div style={{ fontWeight: 700, color: inv.dark, fontSize: 13 }}>{inv.clientName || "Client name"}</div>
              {inv.clientAddress && <div style={{ color: "#5a6178" }}><Lines text={inv.clientAddress} /></div>}
              {inv.clientEmail && <div style={{ color: "#5a6178" }}>{inv.clientEmail}</div>}
              {inv.clientGstin && <div style={{ marginTop: 4 }}>GSTIN: <strong>{inv.clientGstin}</strong></div>}
              {inv.placeOfSupply && <div>Place of supply: <strong>{inv.placeOfSupply}</strong></div>}
            </div>
          </div>

          {/* Items */}
          <table style={{ width: "100%", borderCollapse: "collapse", marginTop: 28 }}>
            <thead>
              <tr
                style={{
                  background: minimal || serif ? "transparent" : tpl === "classic" || banded ? inv.dark : `${inv.accent}14`,
                  color: minimal || serif ? "#6b7187" : tpl === "classic" || banded ? "#fff" : inv.dark,
                  borderBottom: minimal || serif ? `1.5px solid ${inv.dark}` : "none",
                }}
              >
                {["#", "Description", "Price", "Qty", "Total"].map((h, i) => (
                  <th
                    key={h}
                    style={{
                      padding: "9px 10px",
                      fontSize: 10,
                      fontWeight: 700,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      textAlign: i < 2 ? "left" : "right",
                      width: i === 0 ? 34 : i === 1 ? "auto" : i === 3 ? 56 : 108,
                    }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {shownItems.map((it, i) => (
                <tr key={it.id} style={{ borderBottom: rule }}>
                  <td style={{ padding: "10px", color: "#6b7187" }}>{i + 1}</td>
                  <td style={{ padding: "10px", color: inv.dark, fontWeight: 500, whiteSpace: "pre-wrap" }}>{it.description || "Item description"}</td>
                  <td style={{ padding: "10px", textAlign: "right" }}>{m(it.rate || 0)}</td>
                  <td style={{ padding: "10px", textAlign: "right" }}>{it.qty || 0}</td>
                  <td style={{ padding: "10px", textAlign: "right", fontWeight: 600, color: inv.dark }}>{m(t.lines[inv.items.indexOf(it)] ?? 0)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Totals */}
          <div style={{ display: "flex", justifyContent: "space-between", gap: 32, marginTop: 20, alignItems: "flex-start" }}>
            <div style={{ flex: 1, paddingTop: 4 }}>
              <Label color="#6b7187">Amount in words</Label>
              <div style={{ fontWeight: 600, color: inv.dark, maxWidth: 320 }}>{amountInWords(t.total, inv.currency)}</div>
            </div>
            <div style={{ width: 290, ...(boxed ? { border: "1px solid #dfe3ec", borderRadius: 8, padding: "8px 14px" } : {}) }}>
              {[
                ["Subtotal", m(t.subtotal), true],
                [`Discount (${inv.discountPct || 0}%)`, `− ${m(t.discount)}`, t.discount > 0],
                [inv.taxMode === "included" ? "Taxable value" : "", m(t.taxable), inv.taxMode === "included"],
                ...(inv.taxMode !== "none" && inv.splitGst
                  ? ([
                      [`CGST (${halfRate}%)${inv.taxMode === "included" ? " incl." : ""}`, m(halfTax), true],
                      [`SGST (${halfRate}%)${inv.taxMode === "included" ? " incl." : ""}`, m(Math.round((t.tax - halfTax) * 100) / 100), true],
                    ] as [string, string, boolean][])
                  : ([[`GST (${inv.taxPct || 0}%)${inv.taxMode === "included" ? " incl." : ""}`, m(t.tax), inv.taxMode !== "none"]] as [string, string, boolean][])),
              ]
                .filter(([, , show]) => show)
                .map(([k, v]) => (
                  <div key={String(k)} style={{ display: "flex", justifyContent: "space-between", padding: "5px 0", color: "#5a6178" }}>
                    <span>{k}</span>
                    <span style={{ color: inv.dark }}>{v}</span>
                  </div>
                ))}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginTop: 6,
                  padding: minimal || serif ? "10px 0" : "10px 12px",
                  borderTop: minimal || serif ? `1.5px solid ${inv.dark}` : "none",
                  background: minimal || serif ? "transparent" : inv.accent,
                  color: minimal || serif ? inv.dark : "#fff",
                  borderRadius: minimal || serif ? 0 : 6,
                  fontWeight: 700,
                  fontSize: 14,
                }}
              >
                <span>Total</span>
                <span>{m(t.total)}</span>
              </div>
              {t.paid > 0 && (
                <>
                  <div style={{ display: "flex", justifyContent: "space-between", padding: "7px 0 3px", color: "#5a6178" }}>
                    <span>Amount paid</span>
                    <span style={{ color: inv.dark }}>− {m(t.paid)}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", padding: "3px 0", fontWeight: 700, color: inv.dark }}>
                    <span>Balance due</span>
                    <span>{m(t.balance)}</span>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Payment */}
          {(hasBank || inv.qr || inv.paymentLink) && (
            <div style={{ display: "flex", gap: 20, marginTop: 28, paddingTop: 20, borderTop: rule, alignItems: "flex-start" }}>
              {hasBank && (
                <div style={{ flex: 1, ...box }}>
                  <Label color={serif || minimal ? "#6b7187" : undefined}>Payment details</Label>
                  <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", columnGap: 14, rowGap: 2 }}>
                    {[
                      ["Bank", inv.bankName],
                      ["Account holder", inv.accountHolder],
                      ["Account no.", inv.accountNumber],
                      ["IFSC / routing", inv.ifsc],
                      ["UPI", inv.upi],
                    ]
                      .filter(([, v]) => v)
                      .map(([k, v]) => (
                        <div key={k} style={{ display: "contents" }}>
                          <span style={{ color: "#6b7187" }}>{k}</span>
                          <span style={{ fontWeight: 600, color: inv.dark, wordBreak: "break-all" }}>{v}</span>
                        </div>
                      ))}
                  </div>
                </div>
              )}
              {inv.paymentLink && (
                <div style={{ width: 170, ...box }}>
                  <Label color={serif || minimal ? "#6b7187" : undefined}>Pay online here</Label>
                  <div style={{ display: "inline-block", background: inv.accent, color: "#fff", fontWeight: 700, padding: "6px 14px", borderRadius: 999, fontSize: 11 }}>
                    Pay online
                  </div>
                  <div style={{ marginTop: 6, fontSize: 9.5, color: "#5a6178", wordBreak: "break-all" }}>{inv.paymentLink}</div>
                </div>
              )}
              {inv.qr && (
                <div style={{ width: 112, textAlign: "center", ...box }}>
                  <img src={inv.qr} alt="" style={{ width: 96, height: 96, objectFit: "contain" }} />
                  <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: "0.1em", color: inv.dark, marginTop: 4 }}>SCAN QR TO PAY</div>
                </div>
              )}
            </div>
          )}

          {/* Terms and signature */}
          <div style={{ display: "flex", gap: 32, marginTop: "auto", paddingTop: 28, alignItems: "flex-end" }}>
            <div style={{ flex: 1 }}>
              {inv.terms && (
                <>
                  <Label color={serif || minimal ? "#6b7187" : undefined}>Terms &amp; notes</Label>
                  <div
                    className="inv-terms"
                    style={{ fontSize: TERMS_SIZE[inv.termsSize], color: "#3a4157" }}
                    dangerouslySetInnerHTML={{ __html: inv.terms }}
                  />
                </>
              )}
            </div>
            <div style={{ width: 200, textAlign: "center" }}>
              <div style={{ height: 40 }} />
              <div style={{ borderTop: `1px solid ${inv.dark}`, paddingTop: 6, fontWeight: 600, color: inv.dark }}>{inv.signatureName || "\u00a0"}</div>
              <div style={{ fontSize: 10, color: "#6b7187" }}>Authorised signature</div>
            </div>
          </div>
          {inv.footerNote && (
            <div style={{ marginTop: 22, paddingTop: 12, borderTop: rule, textAlign: "center", fontSize: 10.5, color: "#6b7187" }}>{inv.footerNote}</div>
          )}
        </div>
      </div>
      {inv.status === "paid" && (
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            top: 170,
            right: 60,
            transform: "rotate(-12deg)",
            border: "3px solid #0e7a4f",
            color: "#0e7a4f",
            borderRadius: 8,
            padding: "4px 16px",
            fontSize: 26,
            fontWeight: 800,
            letterSpacing: "0.12em",
            opacity: 0.55,
          }}
        >
          PAID
        </div>
      )}
    </div>
  );
});
