"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Bus,
  Building2,
  Package,
  ShieldCheck,
  Clock,
  MapPin,
  Cpu,
  CheckCircle2,
  ArrowLeft,
  Users,
  Sparkles,
  Loader2,
} from "lucide-react";

type TabType = "commuter" | "b2b" | "driver";

const WHATSAPP_NUMBER = "9647726394755"; // استبدله برقم واتساب المنصة أو رقم مصطفى بدون علامة +

export default function DarbLandingPage() {
  const [activeTab, setActiveTab] = useState<TabType>("commuter");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("البصرة");
  const [details, setDetails] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lead_type: activeTab,
          full_name: name,
          phone,
          city,
          details,
        }),
      });
    } catch {
      // نكمل فتح واتساب حتى في حال تعذر الوصول للـ API
    } finally {
      setSubmitting(false);
      setSubmitted(true);
    }

    const roleLabel =
      activeTab === "commuter"
        ? "اشتراك خط شهري / حجز مقعد"
        : activeTab === "b2b"
        ? "تدقيق مجاني وعقد نقل شركات B2B"
        : "تسجيل سائق / مالك أسطول";

    const message = `السلام عليكم فريق دَرْب 🟢%0Aالطلب: ${roleLabel}%0Aالاسم/الجهة: ${encodeURIComponent(
      name
    )}%0Aالهاتف: ${encodeURIComponent(phone)}%0Aالمحافظة: ${encodeURIComponent(
      city
    )}%0Aالتفاصيل: ${encodeURIComponent(details || "لا توجد تفاصيل إضافية")}`;

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank");
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#0B1F3A]/95 backdrop-blur border-b border-white/10 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl overflow-hidden bg-white/10 border border-white/15 flex items-center justify-center shadow-lg shadow-[#10B981]/20 shrink-0">
              <Image
                src="/logo.png"
                alt="شعار منصة دَرْب"
                width={44}
                height={44}
                className="w-full h-full object-cover"
                priority
              />
            </div>
            <div>
              <span className="text-xl font-extrabold tracking-tight block leading-none">
                دَرْب
              </span>
              <span className="text-[11px] text-[#10B981] font-semibold">
                DARB MOBILITY IRAQ
              </span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-7 text-sm text-slate-300 font-semibold">
            <a href="#services" className="hover:text-[#10B981] transition">
              خدماتنا
            </a>
            <a href="#services" className="hover:text-[#10B981] transition">
              حلول الشركات B2B
            </a>
            <a href="#ai" className="hover:text-[#10B981] transition">
              الإدارة الذكية 24/7
            </a>
          </nav>

          <a
            href="#start"
            className="bg-[#10B981] hover:bg-[#059669] text-[#0B1F3A] font-bold text-sm px-4 py-2 rounded-lg transition flex items-center gap-2"
          >
            ابدأ الآن
            <ArrowLeft className="w-4 h-4" />
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-[#0B1F3A] text-white overflow-hidden pt-16 pb-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#10B98122,transparent_45%)]" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 px-3 py-1.5 rounded-full text-xs font-semibold text-[#10B981]">
              <Sparkles className="w-4 h-4" />
              الإنطلاق من البصرة نحو عموم العراق • بإدارة ذكاء اصطناعي 24/7
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight">
              دربك أخضر..{" "}
              <span className="text-[#10B981]">نقلك الجماعي واللوجستي</span>{" "}
              بالموعد والضمان
            </h1>
            <p className="text-slate-300 text-lg leading-relaxed">
              أول نظام تشغيل ذكي في العراق لـ <strong>الخطوط الشهرية</strong>{" "}
              (للطلاب والموظفين)، <strong>عقود نقل الشركات (B2B)</strong>،
              وحجز مقاعد المحافظات وشحن الطرود بنفس اليوم — بأسطول موثّق، تتبع
              حي، وضمان بديل فوري.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href="#start"
                onClick={() => setActiveTab("commuter")}
                className="bg-[#10B981] hover:bg-[#059669] text-[#0B1F3A] font-extrabold px-6 py-3.5 rounded-xl transition shadow-lg shadow-[#10B981]/25"
              >
                احجز خطك الشهري الآن
              </a>
              <a
                href="#start"
                onClick={() => setActiveTab("b2b")}
                className="bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold px-6 py-3.5 rounded-xl transition"
              >
                اطلب تدقيق مجاني لشركتك (وفّر 20%)
              </a>
            </div>
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10 text-center sm:text-right">
              <div>
                <div className="text-2xl font-extrabold text-[#10B981]">24/7</div>
                <div className="text-xs text-slate-400">مراقبة ذكية للرحلات</div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-[#F59E0B]">20%</div>
                <div className="text-xs text-slate-400">توفير لنقل الشركات</div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-white">100%</div>
                <div className="text-xs text-slate-400">سائقون موثّقو الهوية</div>
              </div>
            </div>
          </div>

          {/* Interactive Quick Form Card */}
          <div
            id="start"
            className="bg-white text-[#0B1F3A] rounded-2xl p-6 sm:p-8 shadow-2xl border border-slate-200"
          >
            <h2 className="text-xl font-extrabold mb-1">
              سجّل طلبك خلال 30 ثانية
            </h2>
            <p className="text-sm text-slate-500 mb-5">
              يُحفظ طلبك تلقائيًا ويتواصل معك وكيل «دَرْب» الذكي فورًا عبر واتساب.
            </p>

            {/* Tabs */}
            <div className="grid grid-cols-3 gap-2 bg-slate-100 p-1 rounded-xl mb-5 text-xs sm:text-sm font-bold">
              <button
                type="button"
                onClick={() => {
                  setActiveTab("commuter");
                  setSubmitted(false);
                }}
                className={`py-2.5 rounded-lg transition cursor-pointer ${
                  activeTab === "commuter"
                    ? "bg-[#0B1F3A] text-white shadow"
                    : "text-slate-600 hover:text-[#0B1F3A]"
                }`}
              >
                خطوط / مقاعد
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveTab("b2b");
                  setSubmitted(false);
                }}
                className={`py-2.5 rounded-lg transition cursor-pointer ${
                  activeTab === "b2b"
                    ? "bg-[#0B1F3A] text-white shadow"
                    : "text-slate-600 hover:text-[#0B1F3A]"
                }`}
              >
                شركات B2B
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveTab("driver");
                  setSubmitted(false);
                }}
                className={`py-2.5 rounded-lg transition cursor-pointer ${
                  activeTab === "driver"
                    ? "bg-[#0B1F3A] text-white shadow"
                    : "text-slate-600 hover:text-[#0B1F3A]"
                }`}
              >
                انضم كسائق
              </button>
            </div>

            {submitted && (
              <div className="mb-4 p-3 rounded-xl bg-[#10B981]/10 border border-[#10B981]/30 text-xs font-bold text-[#065F46] flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-[#10B981]" />
                تم تسجيل طلبك في منظومة دَرْب بنجاح وجارٍ تحويلك لواتساب.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {activeTab === "b2b" ? "اسم الشركة / المؤسسة" : "الاسم الكامل"}
                </label>
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={
                    activeTab === "b2b"
                      ? "مثال: مستشفى البصرة التخصصي"
                      : "مثال: علي حسين"
                  }
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-[#10B981] focus:ring-2 focus:ring-[#10B981]/20 outline-none text-sm"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    رقم الهاتف (واتساب)
                  </label>
                  <input
                    required
                    type="tel"
                    dir="ltr"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="077xxxxxxxx"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-[#10B981] outline-none text-sm text-right"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    المحافظة
                  </label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-[#10B981] outline-none text-sm bg-white"
                  >
                    <option value="البصرة">البصرة (المرحلة الأولى)</option>
                    <option value="بغداد">بغداد</option>
                    <option value="ذي قار">ذي قار (الناصرية)</option>
                    <option value="النجف / كربلاء">النجف / كربلاء</option>
                    <option value="أربيل">أربيل</option>
                    <option value="محافظة أخرى">محافظة أخرى</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {activeTab === "commuter"
                    ? "منطقة السكن والوجهة (الجامعة / الدوام)"
                    : activeTab === "b2b"
                    ? "عدد الموظفين التقريبي ونوع الورديات"
                    : "نوع السيارة والموديل (ستاركس، كوستر، صالون...)"}
                </label>
                <textarea
                  rows={2}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="اكتب تفاصيل مختصرة..."
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-[#10B981] outline-none text-sm"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-[#10B981] hover:bg-[#059669] disabled:opacity-60 text-[#0B1F3A] font-extrabold py-3.5 rounded-xl transition shadow-lg shadow-[#10B981]/20 cursor-pointer flex items-center justify-center gap-2"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    جارٍ تسجيل الطلب...
                  </>
                ) : (
                  "إرسال الطلب عبر واتساب الفوري"
                )}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl font-extrabold mb-3">
            منظومة واحدة لكل احتياجات النقل المنظّم
          </h2>
          <p className="text-slate-600">
            نصمّم الحلول لتناسب واقع الشارع العراقي بأعلى معايير الالتزام والأمان.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-7 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition">
            <div className="w-12 h-12 rounded-xl bg-[#10B981]/10 text-[#10B981] flex items-center justify-center mb-5">
              <Bus className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-extrabold mb-2">الخطوط الشهرية الذكية</h3>
            <p className="text-sm text-slate-600 leading-relaxed mb-4">
              خطوط مكيّفة ومنضبطة لطلاب الجامعات والموظفين بتجميع جغرافي ذكي،
              وتنبيهات وصول للأهل، وضمان سيارة بديلة عند أي عطل.
            </p>
            <ul className="space-y-2 text-xs font-semibold text-slate-700">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#10B981]" /> سعر ثابت ومضمون
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#10B981]" /> تذكرة QR وتتبع حي
              </li>
            </ul>
          </div>

          <div className="bg-white p-7 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition">
            <div className="w-12 h-12 rounded-xl bg-[#0B1F3A]/10 text-[#0B1F3A] flex items-center justify-center mb-5">
              <Building2 className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-extrabold mb-2">
              نقل كوادر الشركات (B2B)
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed mb-4">
              إدارة شاملة لنقل موظفي المستشفيات، المعامل، والجامعات الأهلية مع
              تقليص الفاتورة الشهرية عبر جدولة الورديات وكشوفات حضور QR.
            </p>
            <ul className="space-y-2 text-xs font-semibold text-slate-700">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#10B981]" /> تدقيق مجاني لتوفير 20%
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#10B981]" /> فاتورة شهرية موحدة
              </li>
            </ul>
          </div>

          <div className="bg-white p-7 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition">
            <div className="w-12 h-12 rounded-xl bg-[#F59E0B]/15 text-[#D97706] flex items-center justify-center mb-5">
              <Package className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-extrabold mb-2">
              مقاعد المحافظات وشحن الطرود
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed mb-4">
              حجز مقاعد السفر بين المحافظات بدون انتظار الكراجات، وخدمة توصيل
              الطرود السريع بنفس اليوم عبر مخازن رحلاتنا اليومية.
            </p>
            <ul className="space-y-2 text-xs font-semibold text-slate-700">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#10B981]" /> تسليم بكود OTP وصورة
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#10B981]" /> توصيل خلال 4–6 ساعات
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* AI & Trust Section */}
      <section id="ai" className="bg-[#0B1F3A] text-white py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid md:grid-cols-4 gap-6 text-center">
          <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
            <Cpu className="w-8 h-8 text-[#10B981] mx-auto mb-3" />
            <h4 className="font-bold mb-1">وكلاء ذكاء اصطناعي 24/7</h4>
            <p className="text-xs text-slate-300">
              تجميع مسارات، تسعير فوري، ومراقبة التزام آلية دون توقف.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
            <ShieldCheck className="w-8 h-8 text-[#10B981] mx-auto mb-3" />
            <h4 className="font-bold mb-1">فحص وتوثيق صارم</h4>
            <p className="text-xs text-slate-300">
              تدقيق البطاقة الموحدة، إجازة السوق، وفحص تكييف ونظافة كل مركبة.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
            <Clock className="w-8 h-8 text-[#F59E0B] mx-auto mb-3" />
            <h4 className="font-bold mb-1">ضمان البديل الفوري</h4>
            <p className="text-xs text-slate-300">
              رصد مسبق قبل الرحلة بـ 30 دقيقة واستدعاء بديل آلي عند أي طارئ.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
            <Users className="w-8 h-8 text-[#10B981] mx-auto mb-3" />
            <h4 className="font-bold mb-1">دخل إضافي للسائقين</h4>
            <p className="text-xs text-slate-300">
              ملء ساعات الفراغ والورديات الإضافية والطرود لرفع دخل السائق.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 py-8 text-center text-xs mt-auto">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 font-bold text-white">
            <Image
              src="/logo.png"
              alt="دَرْب"
              width={24}
              height={24}
              className="rounded-md object-cover"
            />
            <MapPin className="w-4 h-4 text-[#10B981]" />
            منصة دَرْب للنقل الذكي — البصرة، العراق
          </div>
          <div>© 2026 DARB Mobility. جميع الحقوق محفوظة.</div>
        </div>
      </footer>
    </div>
  );
}