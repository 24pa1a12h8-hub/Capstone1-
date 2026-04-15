/**
 * Verify Section Component
 * Certificate verification form with loading states and results display
 */
import { useState } from 'react';
import axios from 'axios';
import TrustScoreRing from './TrustScoreRing';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export default function VerifySection() {
  const [certificateId, setCertificateId] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [qrCode, setQrCode] = useState(null);

  // Handle certificate verification
  const handleVerify = async (e) => {
    e.preventDefault();
    if (!certificateId.trim()) return;

    setLoading(true);
    setResult(null);
    setError(null);
    setQrCode(null);

    try {
      const response = await axios.post(`${API_URL}/verify`, {
        certificateId: certificateId.trim(),
      });
      setResult(response.data);
    } catch (err) {
      if (err.response && err.response.data) {
        setResult(err.response.data);
      } else {
        setError('Failed to connect to verification server. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  // Generate QR code for a certificate
  const handleGenerateQR = async () => {
    if (!certificateId.trim()) return;

    try {
      const response = await axios.post(`${API_URL}/generate-qr`, {
        certificateId: certificateId.trim(),
      });
      setQrCode(response.data.qrCode);
    } catch {
      setError('Failed to generate QR code.');
    }
  };

  // Get status styling
  const getStatusStyle = (status) => {
    switch (status) {
      case 'valid':
        return { bg: 'bg-green-50', border: 'border-green-200', text: 'text-green-700', badge: 'bg-green-100 text-green-800' };
      case 'suspicious':
        return { bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-700', badge: 'bg-amber-100 text-amber-800' };
      case 'expired':
        return { bg: 'bg-orange-50', border: 'border-orange-200', text: 'text-orange-700', badge: 'bg-orange-100 text-orange-800' };
      case 'revoked':
        return { bg: 'bg-red-50', border: 'border-red-200', text: 'text-red-700', badge: 'bg-red-100 text-red-800' };
      case 'fake':
      case 'not_found':
        return { bg: 'bg-red-50', border: 'border-red-200', text: 'text-red-700', badge: 'bg-red-100 text-red-800' };
      default:
        return { bg: 'bg-gray-50', border: 'border-gray-200', text: 'text-gray-700', badge: 'bg-gray-100 text-gray-800' };
    }
  };

  // Demo certificate IDs
  const demoCerts = [
    { id: 'CERT-2024-001', label: 'Valid (IIT Delhi)' },
    { id: 'CERT-2024-006', label: 'Fake (Unknown Univ)' },
    { id: 'CERT-2024-009', label: 'Revoked (Delhi Univ)' },
    { id: 'CERT-2024-010', label: 'Fake (Missing Data)' },
  ];

  return (
    <section id="verify" className="bg-gradient-to-br from-teal-50/50 to-emerald-50/30 py-16 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-sm font-semibold text-teal-600 uppercase tracking-wider">Verify</span>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mt-2 mb-4">
            Verify a Certificate
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Enter a certificate ID below to instantly verify its authenticity and get a trust score.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          {/* Verification Form */}
          <form onSubmit={handleVerify} className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 mb-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="text"
                value={certificateId}
                onChange={(e) => setCertificateId(e.target.value)}
                placeholder="Enter Certificate ID (e.g., CERT-2024-001)"
                className="flex-1 px-5 py-3.5 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-200"
              />
              <button
                type="submit"
                disabled={loading || !certificateId.trim()}
                className="px-8 py-3.5 bg-teal-600 text-white font-semibold rounded-xl hover:bg-teal-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-sm flex items-center justify-center gap-2 min-w-[140px]"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Verifying...
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    Verify
                  </>
                )}
              </button>
            </div>

            {/* Quick Demo Buttons */}
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="text-xs text-gray-500 self-center mr-1">Try:</span>
              {demoCerts.map((cert) => (
                <button
                  key={cert.id}
                  type="button"
                  onClick={() => setCertificateId(cert.id)}
                  className="px-3 py-1 text-xs bg-gray-50 border border-gray-200 rounded-lg text-gray-600 hover:bg-teal-50 hover:border-teal-200 hover:text-teal-700 transition-colors duration-200"
                >
                  {cert.label}
                </button>
              ))}
            </div>
          </form>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-2xl p-6 mb-6 animate-fade-in-up">
              <div className="flex items-center gap-3">
                <svg className="w-6 h-6 text-red-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-red-700 font-medium">{error}</p>
              </div>
            </div>
          )}

          {/* Loading State */}
          {loading && (
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-12 text-center mb-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-teal-50 rounded-full mb-4">
                <svg className="animate-spin h-8 w-8 text-teal-600" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Analyzing Certificate...</h3>
              <p className="text-gray-500 text-sm">Cross-referencing with institution databases</p>
            </div>
          )}

          {/* Results */}
          {result && !loading && (
            <div className={`rounded-2xl shadow-lg border p-8 mb-6 animate-fade-in-up ${getStatusStyle(result.status).bg} ${getStatusStyle(result.status).border}`}>
              <div className="flex flex-col lg:flex-row gap-8 items-center">
                {/* Trust Score Ring */}
                <div className="flex-shrink-0">
                  <TrustScoreRing
                    score={result.trustScore || 0}
                    size={160}
                    strokeWidth={12}
                    animated={true}
                  />
                </div>

                {/* Details */}
                <div className="flex-1 w-full">
                  {/* Status Badge */}
                  <div className="flex items-center gap-3 mb-4">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold ${getStatusStyle(result.status).badge}`}>
                      {result.status === 'valid' && '✓ Valid Certificate'}
                      {result.status === 'suspicious' && '⚠ Suspicious'}
                      {result.status === 'fake' && '✗ Likely Fake'}
                      {result.status === 'not_found' && '✗ Not Found'}
                      {result.status === 'expired' && '⏰ Expired'}
                      {result.status === 'revoked' && '🚫 Revoked'}
                    </span>
                  </div>

                  {/* Certificate Details Grid */}
                  {result.details && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {result.details.holderName && (
                        <div className="bg-white/60 rounded-lg p-3">
                          <p className="text-xs text-gray-500 uppercase tracking-wider">Holder</p>
                          <p className="text-sm font-semibold text-gray-900">{result.details.holderName}</p>
                        </div>
                      )}
                      <div className="bg-white/60 rounded-lg p-3">
                        <p className="text-xs text-gray-500 uppercase tracking-wider">Institution</p>
                        <p className="text-sm font-semibold text-gray-900">{result.details.institution}</p>
                      </div>
                      {result.details.course && result.details.course !== 'N/A' && (
                        <div className="bg-white/60 rounded-lg p-3">
                          <p className="text-xs text-gray-500 uppercase tracking-wider">Course</p>
                          <p className="text-sm font-semibold text-gray-900">{result.details.course}</p>
                        </div>
                      )}
                      <div className="bg-white/60 rounded-lg p-3">
                        <p className="text-xs text-gray-500 uppercase tracking-wider">Issue Date</p>
                        <p className="text-sm font-semibold text-gray-900">{result.details.issueDate}</p>
                      </div>
                      {result.details.grade && result.details.grade !== 'N/A' && (
                        <div className="bg-white/60 rounded-lg p-3">
                          <p className="text-xs text-gray-500 uppercase tracking-wider">Grade</p>
                          <p className="text-sm font-semibold text-gray-900">{result.details.grade}</p>
                        </div>
                      )}
                      <div className="bg-white/60 rounded-lg p-3">
                        <p className="text-xs text-gray-500 uppercase tracking-wider">Validity</p>
                        <p className={`text-sm font-semibold ${getStatusStyle(result.status).text}`}>{result.details.validity}</p>
                      </div>
                    </div>
                  )}

                  {/* Anomalies */}
                  {result.details && result.details.anomalies && result.details.anomalies.length > 0 && (
                    <div className="mt-4">
                      <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">Analysis Notes</p>
                      <div className="flex flex-wrap gap-2">
                        {result.details.anomalies.map((anomaly, i) => (
                          <span
                            key={i}
                            className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium ${
                              anomaly === 'No anomalies detected'
                                ? 'bg-green-100 text-green-700'
                                : 'bg-red-100 text-red-700'
                            }`}
                          >
                            {anomaly === 'No anomalies detected' ? '✓ ' : '⚠ '}{anomaly}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Generate QR Code Button */}
              {result.status === 'valid' && (
                <div className="mt-6 pt-6 border-t border-green-200 text-center">
                  <button
                    onClick={handleGenerateQR}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-teal-700 font-medium rounded-xl border border-teal-200 hover:bg-teal-50 transition-colors duration-200 text-sm"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
                    </svg>
                    Generate QR Code
                  </button>
                  {qrCode && (
                    <div className="mt-4 inline-block bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                      <img src={qrCode} alt="Certificate QR Code" className="w-48 h-48" />
                      <p className="text-xs text-gray-500 mt-2">Scan to verify this certificate</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
