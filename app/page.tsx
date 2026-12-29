"use client";

import { useState } from "react";
import { Hospital, ShieldCheck, Pill, Copy, Check, ExternalLink } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-emerald-50 to-blue-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
        {/* Header */}
        <div className="px-8 pt-10 pb-6 text-center">
          <div className="flex justify-center mb-6">
            <img
              src="/zensalogo.png"
              alt="Zensa"
              className="h-16 w-auto object-contain"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = "none";
              }}
            />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
            Zensa Demo
          </h1>
          <p className="text-gray-500 mt-2 text-sm">
            The Healthcare Coordination Platform
          </p>
        </div>

        {/* Actions */}
        <div className="px-8 space-y-3">
          <a
            href="https://zensa-hospital-demo.onrender.com/"
            className="flex items-center justify-center gap-2 w-full bg-[#1a237e] hover:bg-[#141b5c] text-white py-3.5 rounded-xl text-sm font-semibold transition-all shadow-md hover:shadow-lg"
          >
            <Hospital className="w-4 h-4" />
            Launch Hospital Demo
            <ExternalLink className="w-3.5 h-3.5 opacity-70" />
          </a>

          <div className="space-y-1.5">
            <a
              href="https://zensa-insurer-demo.onrender.com/"
              className="flex items-center justify-center gap-2 w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3.5 rounded-xl text-sm font-semibold transition-all shadow-md hover:shadow-lg"
            >
              <ShieldCheck className="w-4 h-4" />
              Launch Insurer Demo
              <ExternalLink className="w-3.5 h-3.5 opacity-70" />
            </a>
            <p className="text-center text-[11px] text-gray-400 font-medium">
             Features limited in Demo
            </p>
          </div>

          <button
            disabled
            className="flex items-center justify-center gap-2 w-full bg-gray-100 text-gray-400 py-3.5 rounded-xl text-sm font-semibold cursor-not-allowed border border-gray-200"
          >
            <Pill className="w-4 h-4" />
            Pharma Demo — Coming Soon
          </button>
        </div>

        {/* Demo Accounts */}
        <div className="mx-8 mt-8 mb-10">
          <div className="flex items-center gap-2 mb-4">
            <div className="h-px flex-1 bg-gray-100" />
            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">
              Demo Accounts
            </span>
            <div className="h-px flex-1 bg-gray-100" />
          </div>

          <div className="space-y-4">
            <CredentialCard
              title="Hospital"
              email="admin@sjmc.com"
              password="password123"
            />
            <CredentialCard
              title="Insurer"
              email="jamesoye@fal.com"
              password="password123"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function CredentialCard({
  title,
  email,
  password,
}: {
  title: string;
  email: string;
  password: string;
}) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPass, setCopiedPass] = useState(false);

  const copy = (text: string, type: "email" | "pass") => {
    navigator.clipboard.writeText(text);
    if (type === "email") {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1500);
    } else {
      setCopiedPass(true);
      setTimeout(() => setCopiedPass(false), 1500);
    }
  };

  return (
    <div className="bg-gray-50 rounded-xl border border-gray-100 p-4 space-y-2.5">
      <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">
        {title}
      </p>
      <div className="space-y-2">
        <button
          onClick={() => copy(email, "email")}
          className="flex items-center justify-between w-full group text-left"
        >
          <div>
            <p className="text-[10px] text-gray-400 font-medium">Email</p>
            <p className="text-sm font-semibold text-gray-800">{email}</p>
          </div>
          {copiedEmail ? (
            <Check className="w-3.5 h-3.5 text-emerald-500" />
          ) : (
            <Copy className="w-3.5 h-3.5 text-gray-300 group-hover:text-gray-500 transition-colors" />
          )}
        </button>
        <button
          onClick={() => copy(password, "pass")}
          className="flex items-center justify-between w-full group text-left"
        >
          <div>
            <p className="text-[10px] text-gray-400 font-medium">Password</p>
            <p className="text-sm font-semibold text-gray-800">{password}</p>
          </div>
          {copiedPass ? (
            <Check className="w-3.5 h-3.5 text-emerald-500" />
          ) : (
            <Copy className="w-3.5 h-3.5 text-gray-300 group-hover:text-gray-500 transition-colors" />
          )}
        </button>
      </div>
    </div>
  );
}
