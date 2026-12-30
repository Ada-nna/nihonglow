import { NextRequest, NextResponse } from "next/server";

const GEMINI_MODEL = "gemini-3.5-flash-lite";

export async function POST(req: NextRequest) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "GEMINI_API_KEY is not configured on the server." },
        { status: 500 },
      );
    }

    const formData = await req.formData();
    const file = formData.get("image") as File | null;

    const productUrl =
      (
        (formData.get("productUrl") ?? formData.get("linkOrText")) as
          | string
          | null
      )?.trim() ?? "";

    if (!file && !productUrl) {
      return NextResponse.json(
        { error: "Upload a screenshot or enter a product link first." },
        { status: 400 },
      );
    }

    const parts: Array<
      { text: string } | { inline_data: { mime_type: string; data: string } }
    > = [
      {
        text: `You are a sourcing assistant for Dewferry, a Japanese skincare pre-order store.
Identify the product from the image and/or URL and return ONLY valid JSON:
{
  "productName": string (brand + product name + size in English if visible, e.g. "Skin Aqua UV Super Moisture Gel 110g"),
  "notes": string (short note on variant, edition, refill, or skin type if visible),
  "confidence": "high" | "medium" | "low"
}
${productUrl ? `Product URL: ${productUrl}` : ""}`,
      },
    ];

    if (file) {
      const buffer = Buffer.from(await file.arrayBuffer());
      parts.push({
        inline_data: {
          mime_type: file.type || "image/jpeg",
          data: buffer.toString("base64"),
        },
      });
    }

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts }],
          generationConfig: {
            responseMimeType: "application/json",
            temperature: 0.2,
          },
        }),
      },
    );

    if (!res.ok) {
      console.error("Gemini error:", res.status, await res.text());
      return NextResponse.json(
        {
          error:
            res.status === 429
              ? "AI auto-fill quota reached for now. You can still type the details manually."
              : "Could not identify the product automatically. Please fill in the fields manually.",
        },
        { status: res.status === 429 ? 429 : 502 },
      );
    }

    const data = await res.json();
    const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text ?? "{}";
    const parsed = JSON.parse(raw);

    return NextResponse.json({
      productName:
        typeof parsed.productName === "string" ? parsed.productName : "",
      notes: typeof parsed.notes === "string" ? parsed.notes : "",
      confidence: parsed.confidence ?? "medium",
      brand: parsed.brand ?? "",
      name: parsed.name ?? "",
      size: parsed.size ?? "",
      category: parsed.category ?? "",
    });
  } catch (error) {
    console.error("identify-product error:", error);
    return NextResponse.json(
      { error: "Unable to analyze product right now." },
      { status: 500 },
    );
  }
}
