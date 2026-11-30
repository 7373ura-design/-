import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";

/** Built once at build time (the site is published as plain files). */
export const dynamic = "force-static";

export const alt = "NAMI — Japandi interior design, based in Sydney";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

function asDataUrl(file: string, type: string) {
  const bytes = readFileSync(join(process.cwd(), "public", "images", file));
  return `data:${type};base64,${bytes.toString("base64")}`;
}

/*
 * Layout: the logo sits in the centre square (x 285–915), because LINE and
 * other chat apps crop share images to a square. Real project photos fill the
 * two sides and only show where the full wide card is displayed.
 */
export default function OpengraphImage() {
  const emblem = asDataUrl("logo/nami-emblem.png", "image/png");
  const logo = asDataUrl("logo/nami-logo.png", "image/png");
  const left = asDataUrl("portfolio/welcome-home/03.jpg", "image/jpeg");
  const right = asDataUrl("portfolio/simply-special/01.jpg", "image/jpeg");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#F7F1E5",
          color: "#073B5C",
        }}
      >
        <img src={left} width={270} height={630} style={{ objectFit: "cover", objectPosition: "35% 50%" }} />
        <div
          style={{
            width: 660,
            height: 630,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <img src={emblem} width={250} height={246} />
          {/* The wordmark, cut from the horizontal logo (letters start at x≈235 of 724). */}
          <div style={{ display: "flex", width: 254, height: 98, overflow: "hidden", marginTop: 30 }}>
            <img src={logo} width={377} height={98} style={{ marginLeft: -123 }} />
          </div>
          <div
            style={{
              marginTop: 26,
              fontSize: 22,
              letterSpacing: 8,
              color: "#075985",
              fontFamily: "sans-serif",
            }}
          >
            INTERIOR DESIGN · SYDNEY
          </div>
        </div>
        <img src={right} width={270} height={630} style={{ objectFit: "cover", objectPosition: "40% 50%" }} />
      </div>
    ),
    size,
  );
}
