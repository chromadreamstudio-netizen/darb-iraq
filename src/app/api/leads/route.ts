import { NextResponse } from "next/server";

interface LeadPayload {
  lead_type: "commuter" | "b2b" | "driver";
  full_name: string;
  phone: string;
  city: string;
  details?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as LeadPayload;

    if (!body.full_name || !body.phone || !body.lead_type) {
      return NextResponse.json(
        { error: "البيانات الأساسية مطلوبة" },
        { status: 400 }
      );
    }

    const supabaseUrl = process.env.SUPABASE_URL?.replace(/\/$/, "");
    const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    const vpsWebhookUrl = process.env.VPS_AGENT_WEBHOOK_URL;
    const vpsSecret =
      process.env.DARB_WEBHOOK_SECRET || process.env.VPS_AGENT_SECRET || "";

    let savedLeadId: string | null = null;

    // 1. الحفظ المباشر في جدول leads داخل Supabase
    if (supabaseUrl && supabaseServiceKey) {
      const sbRes = await fetch(`${supabaseUrl}/rest/v1/leads`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: supabaseServiceKey,
          Authorization: `Bearer ${supabaseServiceKey}`,
          Prefer: "return=representation",
        },
        body: JSON.stringify({
          lead_type: body.lead_type,
          full_name: body.full_name.trim(),
          phone: body.phone.trim(),
          city: body.city || "البصرة",
          details: body.details?.trim() || "",
          status: "new",
        }),
      });

      if (sbRes.ok) {
        const rows = await sbRes.json();
        savedLeadId = rows?.[0]?.id ?? null;
      } else {
        console.error("Supabase insert error:", await sbRes.text());
      }
    }

    // 2. تمرير الطلب فورًا لوكيل الذكاء الاصطناعي على الـ VPS مع تأكيد الاستلام
    if (vpsWebhookUrl) {
      try {
        const vpsRes = await fetch(vpsWebhookUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-darb-secret": vpsSecret,
          },
          body: JSON.stringify({
            id: savedLeadId,
            lead_type: body.lead_type,
            full_name: body.full_name.trim(),
            phone: body.phone.trim(),
            city: body.city || "البصرة",
            details: body.details?.trim() || "",
          }),
          signal: AbortSignal.timeout(8000),
        });

        if (!vpsRes.ok) {
          console.error(
            "VPS webhook rejected:",
            vpsRes.status,
            await vpsRes.text()
          );
        }
      } catch (err) {
        console.error("VPS webhook error:", err);
      }
    }

    return NextResponse.json({ ok: true, id: savedLeadId });
  } catch (error) {
    console.error("API /api/leads error:", error);
    return NextResponse.json({ error: "خطأ داخلي في الخادم" }, { status: 500 });
  }
}