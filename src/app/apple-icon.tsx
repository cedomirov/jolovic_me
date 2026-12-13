import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Home-screen icon: the speech-bubble mark on the cream background. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#fff8f0" }}>
        <svg width="132" height="132" viewBox="0 0 48 48">
          <path
            d="M24 4C12.4 4 4 11.6 4 21.5c0 5.4 2.5 10 6.6 13.2L9 43.5l9.4-5.3c1.8.4 3.7.6 5.6.6 11.6 0 20-7.6 20-17.3S35.6 4 24 4Z"
            fill="#ff6b57"
          />
          <circle cx="15.5" cy="21.5" r="3" fill="#fff" />
          <circle cx="24" cy="21.5" r="3" fill="#ffc23d" />
          <circle cx="32.5" cy="21.5" r="3" fill="#fff" />
        </svg>
      </div>
    ),
    size,
  );
}
