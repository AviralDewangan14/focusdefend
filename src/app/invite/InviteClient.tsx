"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Shield, GraduationCap, ArrowRight, Zap, Copy, Check, QrCode, Download } from "lucide-react";

interface InviteClientProps {
  initialCode?: string;
  initialSenderName?: string;
  initialRecipientName?: string;
  initialRole?: string;
}

export default function InviteClient({
  initialCode,
  initialSenderName,
  initialRecipientName,
  initialRole,
}: InviteClientProps) {
  const searchParams = useSearchParams();

  const code = searchParams.get("code") || initialCode || "FSH-INVITE";
  const rawRole = searchParams.get("role") || searchParams.get("fromRole") || initialRole || "";
  const isParentSender =
    rawRole.toLowerCase() === "parent" || code.toUpperCase().startsWith("PAR-");

  const senderName =
    searchParams.get("from") ||
    searchParams.get("name") ||
    initialSenderName ||
    (isParentSender ? "Parent Guardian" : "Student");

  const recipientName =
    searchParams.get("to") ||
    initialRecipientName ||
    (isParentSender ? "Student" : "Parent Guardian");

  const [copied, setCopied] = useState(false);
  const [showQR, setShowQR] = useState(false);

  const deepLink = `focusdefend://invite?code=${encodeURIComponent(code)}&from=${encodeURIComponent(
    senderName
  )}&to=${encodeURIComponent(recipientName)}&role=${isParentSender ? "parent" : "student"}`;

  const qrTargetUrl = `https://focusdefend.vercel.app/invite?code=${encodeURIComponent(
    code
  )}&from=${encodeURIComponent(senderName)}&to=${encodeURIComponent(
    recipientName
  )}&role=${isParentSender ? "parent" : "student"}`;

  useEffect(() => {
    // Attempt automatic app launch on mobile devices
    if (typeof window !== "undefined") {
      const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
      if (isMobile) {
        const timeout = setTimeout(() => {
          window.location.href = deepLink;
        }, 900);
        return () => clearTimeout(timeout);
      }
    }
  }, [deepLink]);

  const handleCopy = () => {
    if (typeof navigator !== "undefined") {
      navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="relative z-10 w-full max-w-lg p-6 sm:p-8 rounded-2xl bg-[var(--surface-elevated)] border border-[var(--hairline)] shadow-[0_24px_48px_rgba(11,18,33,0.35)] text-center">
      {/* Dual Persona Header */}
      <div className="mb-6">
        <div className="inline-flex items-center gap-2 text-xs font-medium text-[var(--ink-muted)] mb-4">
          <span className="w-2 h-2 rounded-full bg-[var(--accent-cobalt)]" />
          FocusDefend Family Connection
        </div>

        {/* Dual Name Exchange Box */}
        <div className="p-4 rounded-2xl bg-[#070b14] border border-white/8 flex items-center justify-between gap-3">
          {/* Sender Column */}
          <div className="flex-1 text-center">
            <div className="w-10 h-10 mx-auto mb-2 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-indigo-300">
              {isParentSender ? <Shield size={18} strokeWidth={1.75} /> : <GraduationCap size={18} strokeWidth={1.75} />}
            </div>
            <span className="text-xs font-medium text-slate-400 block">
              From
            </span>
            <span className="text-sm font-semibold text-white truncate block">
              {senderName}
            </span>
            <span className="text-xs text-slate-400">
              {isParentSender ? "Parent Guardian" : "Student Device"}
            </span>
          </div>

          {/* Connection Bridge Arrow */}
          <div className="flex flex-col items-center justify-center px-1">
            <ArrowRight size={18} strokeWidth={1.75} className="text-slate-400" />
            <span className="text-xs text-slate-500 mt-1">
              Pairing
            </span>
          </div>

          {/* Recipient Column */}
          <div className="flex-1 text-center">
            <div className="w-10 h-10 mx-auto mb-2 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-emerald-300">
              {isParentSender ? <GraduationCap size={18} strokeWidth={1.75} /> : <Shield size={18} strokeWidth={1.75} />}
            </div>
            <span className="text-xs font-medium text-slate-400 block">
              To
            </span>
            <span className="text-sm font-semibold text-white truncate block">
              {recipientName}
            </span>
            <span className="text-xs text-slate-400">
              {isParentSender ? "Student Device" : "Parent Guardian"}
            </span>
          </div>
        </div>
      </div>

      {/* Main Headline */}
      <h1 className="text-2xl sm:text-3xl font-semibold text-white tracking-[-0.025em] mb-2.5 text-balance">
        Connect {senderName} &amp; {recipientName}
      </h1>

      {/* Subtitle / Explanation */}
      <p className="text-sm text-slate-300 mb-6 leading-relaxed px-2">
        {isParentSender ? (
          <>
            <strong className="font-medium text-white">{senderName} (Parent Guardian)</strong> invited{" "}
            <strong className="font-medium text-white">{recipientName}</strong> to link devices on FocusDefend for study progress tracking, challenge unlocks, and rewards.
          </>
        ) : (
          <>
            <strong className="font-medium text-white">{senderName} (Student)</strong> invited{" "}
            <strong className="font-medium text-white">{recipientName}</strong> to connect as their supervising Guardian to monitor digital wellbeing and approve unlocks.
          </>
        )}
      </p>

      {/* Code Display Capsule */}
      <div className="p-4 mb-6 rounded-2xl bg-[#070b14] border border-white/10 flex flex-col items-center justify-center">
        <span className="text-xs font-medium text-slate-400 mb-1.5">
          {isParentSender ? "Parent guardian pairing code" : "Student device pairing code"}
        </span>
        <span className="text-3xl sm:text-4xl font-semibold tracking-wider text-white font-mono select-all tabular-nums">
          {code}
        </span>
        <span className="text-xs text-slate-400 mt-1.5 inline-flex items-center gap-1.5">
          Valid for <strong className="font-medium text-slate-200">{senderName}</strong>
          <ArrowRight size={12} strokeWidth={1.75} className="text-slate-500" />
          <strong className="font-medium text-slate-200">{recipientName}</strong>
        </span>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col gap-3">
        {/* Primary CTA */}
        <a
          href={deepLink}
          className="w-full py-3.5 px-6 rounded-xl skeuo-btn-primary text-white font-medium text-sm text-center flex items-center justify-center gap-2"
        >
          <Zap size={16} strokeWidth={1.75} />
          Open in FocusDefend App
        </a>

        {/* Copy Button */}
        <button
          onClick={handleCopy}
          type="button"
          className="w-full py-3 px-6 rounded-xl skeuo-btn-secondary text-slate-200 font-medium text-sm flex items-center justify-center gap-2 cursor-pointer"
        >
          {copied ? (
            <>
              <Check size={16} strokeWidth={1.75} className="text-emerald-400" />
              <span className="text-emerald-400 font-medium">
                Code copied to clipboard
              </span>
            </>
          ) : (
            <>
              <Copy size={16} strokeWidth={1.75} className="text-slate-400" />
              <span>Copy invite code</span>
            </>
          )}
        </button>

        {/* Toggle QR Code for Desktop viewers */}
        <button
          onClick={() => setShowQR(!showQR)}
          type="button"
          className="w-full py-2.5 px-6 rounded-xl bg-[#090d18] hover:bg-[#111829] text-slate-300 font-medium text-xs border border-white/8 transition-colors flex items-center justify-center gap-2 cursor-pointer"
        >
          <QrCode size={15} strokeWidth={1.75} className="text-slate-400" />
          {showQR ? "Hide QR code" : "Scan QR code on phone"}
        </button>

        {showQR && (
          <div className="p-4 rounded-2xl bg-[#070b14] border border-white/10 flex flex-col items-center justify-center">
            <div className="p-2.5 bg-[#0c111e] rounded-xl border border-white/10 mb-2">
              <img
                src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&color=e2e8f0&bgcolor=0c111e&data=${encodeURIComponent(
                  qrTargetUrl
                )}`}
                alt="QR code to connect devices in FocusDefend"
                className="w-44 h-44 rounded-lg"
              />
            </div>
            <p className="text-xs text-slate-400">
              Scan with your phone&apos;s camera to connect {senderName} and {recipientName}
            </p>
          </div>
        )}

        {/* Download APK Link */}
        <a
          href="/FocusDefend.apk"
          download
          className="w-full py-2.5 px-6 rounded-xl text-slate-400 hover:text-white font-medium text-xs transition-colors flex items-center justify-center gap-2"
        >
          <Download size={14} strokeWidth={1.75} />
          Don&apos;t have FocusDefend yet? Download APK
        </a>
      </div>

      {/* How to Connect Instructions */}
      <div className="mt-6 pt-5 border-t border-white/10 text-left">
        <h3 className="text-xs font-medium text-slate-300 mb-2.5">
          Instructions for {recipientName}
        </h3>
        <ol className="text-xs text-slate-400 space-y-1.5 pl-4 list-decimal leading-relaxed">
          {isParentSender ? (
            <>
              <li>Open FocusDefend on <strong className="font-medium text-slate-200">{recipientName}&apos;s</strong> student device.</li>
              <li>
                Navigate to the <strong className="font-medium text-slate-200">Profile / Settings</strong> screen.
              </li>
              <li>
                Under <strong className="font-medium text-slate-200">Link Parent Guardian Code</strong>, enter{" "}
                <span className="font-mono text-indigo-300 font-medium">{code}</span>.
              </li>
              <li>Tap <strong className="font-medium text-slate-200">Link Guardian</strong> to pair with <strong className="font-medium text-slate-200">{senderName}</strong>.</li>
            </>
          ) : (
            <>
              <li>Open FocusDefend on <strong className="font-medium text-slate-200">{recipientName}&apos;s</strong> parent device.</li>
              <li>
                Go to the <strong className="font-medium text-slate-200">Children</strong> management screen.
              </li>
              <li>
                In the invite box, enter code{" "}
                <span className="font-mono text-indigo-300 font-medium">{code}</span>.
              </li>
              <li>Tap <strong className="font-medium text-slate-200">Link Child</strong> to supervise <strong className="font-medium text-slate-200">{senderName}</strong>.</li>
            </>
          )}
        </ol>
      </div>

      <div className="mt-6 pt-4 border-t border-white/8 text-xs text-slate-500">
        FocusDefend &middot; Autonomous Study Guardian &amp; Digital Wellbeing
      </div>
    </div>
  );
}
