import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { business } from "@/lib/site";

export const alt = "SS Works: for serious money matters.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const logo = await readFile(path.join(process.cwd(), "public/brand/ss-works-logo.png"), "base64");
  return new ImageResponse(
    (
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: "100%", height: "100%", background: "#000080", color: "white", padding: 90 }}>
        {/* eslint-disable-next-line jsx-a11y/alt-text */}
        <img src={`data:image/png;base64,${logo}`} width={660} height={189} />
        <div style={{ fontSize: 48, marginTop: 30 }}>{business.tagline}</div>
        <div style={{ fontSize: 30, marginTop: 40, color: "#eeab04" }}>{`${business.name} · ${business.designation} · ARN ${business.arn}`}</div>
      </div>
    ),
    size,
  );
}
