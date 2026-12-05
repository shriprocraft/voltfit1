import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = "VOLT FIT, gym in Saravanampatti, Coimbatore";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "linear-gradient(120deg, #170805, #b81f08)", color: "#fff" }}>
        <div style={{ display: "flex", fontSize: 40, fontWeight: 700 }}>VOLT<span style={{ color: "#FF7A66", marginLeft: 12 }}>FIT</span></div>
        <div style={{ display: "flex", flexDirection: "column", marginTop: 40, fontSize: 88, fontWeight: 700, lineHeight: 1.05 }}>
          <span>BUILD YOUR</span><span>STRONGEST</span><span>VERSION.</span>
        </div>
        <div style={{ display: "flex", marginTop: 40, fontSize: 28, color: "#F0D0CA" }}>{`Gym in Saravanampatti, Coimbatore | ${site.rating} on Google`}</div>
      </div>
    ),
    size,
  );
}
