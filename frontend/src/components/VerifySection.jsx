/**
 * Verify Section Component
 * Interactive certificate verification form with result display.
 */

import React, { useState } from "react";
import {
  Search,
  Loader2,
  ShieldCheck,
  ShieldAlert,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Info,
} from "lucide-react";
import TrustScoreRing from "./TrustScoreRing";
import { verifyCertificate } from "../api";

export default function VerifySection() {
  const [certificateId, setCertificateId] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleVerify = async (e) => {
    e.preventDefault();
    if (!certificateId.trim()) return;

    setLoading(true);
    setResult(null);
    setError(null);

    try {
      const data = await verifyCertificate(certificateId.trim());
      setResult(data);
    } catch (err) {
      if (err.response?.data) {
        setResult(err.response.data);
      } else {
        setError("Failed to connect to verification server. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  // Quick demo IDs
  const demoIds = [
    { id: "CERT-2024-001", label: "Valid (IIT Delhi)" },
    { id: "CERT-FAKE-008", label: "Fake (Missing Data)" },
    { id: "CERT-FAKE-009", label: "Fake (Duplicate)" },
    { id: "CERT-2024-003", label: "Valid (VIT)" },
  ];

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case "critical":
        return <XCircle className="w-4 h-4 text-red-500" />;
      case "high":
        return <AlertTriangle className="w-4 h-4 text-orange-500" />;
      case "medium":
        return <Info className="w-4 h-4 text-yellow-500" />;
      default:
        return <Info className="w-4 h-4 text-gray-400" />;
    }
  };

  return (
    <section id="verify" className="py-20 bg-gradient-to-b from-gray-50/50 to-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="text-sm font-semibold text-teal-600 tracking-wide uppercase mb-2">
            Verify Certificate
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
            Check Any Certificate Instantly
          </h2>
          <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
            Enter a certificate ID below to get an instant trust score and
            detailed verification report.
          </p>
        </div>

        {/* Verification Form */}
        <div className="max-w-2xl mx-auto">
          <form onSubmit={handleVerify} className="flex gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={certificateId}
                onChange={(e) => setCertificateId(e.target.value)}
                placeholder="Enter Certificate ID (e.g., CERT-2024-001)"
                className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-gray-200 bg-white focus:border-teal-400 focus:ring-2 focus:ring-teal-100 outline-none text-sm transition-all"
              />
            </div>
            <button
              type="submit"
              disabled={loading || !certificateId.trim()}
              className="bg-teal-600 hover:bg-teal-700 disabled:bg-gray-300 text-white font-semibold px-7 py-3.5 rounded-xl transition-all shadow-md disabled:shadow-none flex items-center gap-2"
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                "Verify"
              )}
            </button>
          </form>

          {/* Quick Demo IDs */}
          <div className="mt-4 flex flex-wrap items-center gap-2 justify-center">
            <span className="text-xs text-gray-400">Try:</span>
            {demoIds.map((demo) => (
              <button
                key={demo.id}
                onClick={() => setCertificateId(demo.id)}
                className="text-xs font-medium text-teal-600 bg-teal-50 hover:bg-teal-100 px-3 py-1 rounded-full transition-colors border border-teal-100"
              >
                {demo.label}
              </button>
            ))}
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="mt-12 flex flex-col items-center gap-4 animate-fade-in-up">
            <div className="relative">
              <div className="w-20 h-20 border-4 border-teal-200 rounded-full animate-spin border-t-teal-600" />
            </div>
            <p className="text-sm text-gray-500">
              Analyzing certificate data...
            </p>
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <div className="mt-12 max-w-2xl mx-auto bg-red-50 border border-red-200 rounded-2xl p-6 text-center animate-fade-in-up">
            <ShieldAlert className="w-10 h-10 text-red-400 mx-auto mb-3" />
            <p className="text-sm text-red-600 font-medium">{error}</p>
          </div>
        )}

        {/* Result Display */}
        {result && !loading && (
          <div className="mt-12 max-w-4xl mx-auto animate-fade-in-up">
            <div
              className={`rounded-2xl border-2 overflow-hidden shadow-lg ${
                result.status === "valid"
                  ? "border-teal-200 bg-white"
                  : "border-red-200 bg-white"
              }`}
            >
              {/* Result Header */}
              <div
                className={`px-8 py-5 flex items-center justify-between ${
                  result.status === "valid"
                    ? "bg-gradient-to-r from-teal-500 to-emerald-600"
                    : "bg-gradient-to-r from-red-500 to-rose-600"
                }`}
              >
                <div className="flex items-center gap-3">
                  {result.status === "valid" ? (
                    <ShieldCheck className="w-7 h-7 text-white" />
                  ) : (
                    <ShieldAlert className="w-7 h-7 text-white" />
                  )}
                  <div>
                    <h3 className="text-lg font-bold text-white">
                      {result.status === "valid"
                        ? "Certificate Verified"
                        : "Certificate Flagged"}
                    </h3>
                    <p className="text-sm text-white/80">
                      {result.details?.validity || "Unknown"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Result Body */}
              <div className="p-8 flex flex-col lg:flex-row gap-8">
                {/* Trust Score Ring */}
                <div className="flex-shrink-0 flex justify-center">
                  <TrustScoreRing
                    score={result.trustScore}
                    size={160}
                    strokeWidth={12}
                  />
                </div>

                {/* Details */}
                <div className="flex-1">
                  <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">
                    Certificate Details
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      { label: "Institution", value: result.details?.institution },
                      { label: "Holder", value: result.details?.holderName },
                      { label: "Course", value: result.details?.course },
                      { label: "Issue Date", value: result.details?.issueDate },
                      { label: "Expiry Date", value: result.details?.expiryDate },
                      { label: "Grade", value: result.details?.grade },
                      {
                        label: "Reg. Number",
                        value: result.details?.registrationNumber,
                      },
                      { label: "Issued By", value: result.details?.issuedBy },
                    ].map(
                      (item) =>
                        item.value &&
                        item.value !== "Unknown" &&
                        item.value !== "N/A" && (
                          <div key={item.label}>
                            <p className="text-xs text-gray-400 font-medium">
                              {item.label}
                            </p>
                            <p className="text-sm font-semibold text-gray-800">
                              {item.value}
                            </p>
                          </div>
                        )
                    )}
                  </div>

                  {/* Anomalies */}
                  {result.details?.anomalies?.length > 0 && (
                    <div className="mt-6">
                      <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">
                        Anomalies Detected
                      </h4>
                      <div className="space-y-2">
                        {result.details.anomalies.map((anomaly, i) => (
                          <div
                            key={i}
                            className={`flex items-start gap-3 p-3 rounded-lg text-sm ${
                              anomaly.severity === "critical"
                                ? "bg-red-50 border border-red-100"
                                : anomaly.severity === "high"
                                  ? "bg-orange-50 border border-orange-100"
                                  : "bg-yellow-50 border border-yellow-100"
                            }`}
                          >
                            {getSeverityIcon(anomaly.severity)}
                            <div>
                              <p className="font-medium text-gray-700">
                                {anomaly.type.replace(/_/g, " ")}
                              </p>
                              <p className="text-gray-500 text-xs mt-0.5">
                                {anomaly.message}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* No anomalies - all clear */}
                  {result.details?.anomalies?.length === 0 && (
                    <div className="mt-6 flex items-center gap-3 bg-teal-50 border border-teal-100 rounded-lg p-4">
                      <CheckCircle2 className="w-5 h-5 text-teal-600" />
                      <p className="text-sm font-medium text-teal-700">
                        No anomalies detected. This certificate passed all
                        verification checks.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
