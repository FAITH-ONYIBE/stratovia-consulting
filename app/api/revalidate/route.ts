import { revalidateTag } from "next/cache";
import { type NextRequest, NextResponse } from "next/server";

// Sanity webhook calls this when content is published
export async function POST(req: NextRequest) {
  const secret = req.nextUrl.searchParams.get("secret");

  if (secret !== process.env.SANITY_WEBHOOK_SECRET) {
    return NextResponse.json({ message: "Invalid secret" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const type = body?._type as string;

    // Revalidate the relevant tag based on document type
    const tagMap: Record<string, string[]> = {
      insight: ["insights", "featured-insights"],
      caseStudy: ["case-studies"],
      leader: ["leaders"],
      industry: ["industries"],
      capability: ["capabilities"],
    };

    const tags = tagMap[type] ?? ["all"];
    for (const tag of tags) {
      // @ts-expect-error - revalidateTag signature varies by Next.js version
      revalidateTag(tag);
    }

    return NextResponse.json({
      revalidated: true,
      tags,
      type,
      now: Date.now(),
    });
  } catch (err) {
    return NextResponse.json({ message: "Error revalidating", err }, { status: 500 });
  }
}