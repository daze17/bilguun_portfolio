import { ImageResponse } from "next/og";

// The preview picture shown when a link to the site is shared.
// /og                      -> the site card
// /og?title=Some+post      -> a card for one work write-up or blog post
// /og?subtitle=...         -> replaces the line under the title
export function GET(request: Request) {
  const url = new URL(request.url);
  const title = url.searchParams.get("title") || "Hi. I\u2019m Bilguun";
  const subtitle =
    url.searchParams.get("subtitle") || "Full-stack developer · Ulaanbaatar";

  return new ImageResponse(
    (
      <div
        tw="flex h-full w-full flex-col justify-between p-20"
        style={{ backgroundColor: "#0b0c10", color: "#eceef2" }}
      >
        <div tw="flex text-4xl" style={{ letterSpacing: "-0.03em" }}>
          bilguun<span style={{ color: "#ff7f86" }}>.</span>
        </div>
        <div tw="flex flex-col">
          <div
            tw="flex text-7xl font-bold"
            style={{ letterSpacing: "-0.04em", lineHeight: 1.05 }}
          >
            {title}
          </div>
          <div tw="mt-6 flex text-3xl" style={{ color: "#a4a9b6" }}>
            {subtitle}
          </div>
        </div>
        <div tw="flex items-center">
          <div
            tw="flex h-4 w-5"
            style={{ backgroundColor: "#9fd0ff", marginRight: 14 }}
          />
          <div
            tw="flex h-3 w-4"
            style={{ backgroundColor: "#6f9bd6", marginRight: 14 }}
          />
          <div tw="flex h-2 w-3" style={{ backgroundColor: "#3f5f8f" }} />
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    },
  );
}
