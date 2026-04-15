/**
 * How It Works Section
 * 3-step horizontal timeline showing the verification process
 */
export default function HowItWorks() {
  const steps = [
    {
      number: '01',
      title: 'Scan QR Code',
      description: 'Upload or scan the QR code on the certificate to extract the unique certificate ID instantly.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
        </svg>
      ),
    },
    {
      number: '02',
      title: 'Analyze & Score',
      description: 'Our AI engine cross-references the certificate data against institution records and detects anomalies.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
    },
    {
      number: '03',
      title: 'Get Trust Score',
      description: 'Receive a comprehensive trust score with detailed verification report and anomaly breakdown.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
    },
  ];

  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-teal-600 uppercase tracking-wider">Process</span>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mt-2 mb-4">How It Works</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Three simple steps to verify any certificate and get a comprehensive trust score.
          </p>
        </div>

        {/* Steps - Horizontal Timeline for Desktop */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center gap-8 lg:gap-0">
          {steps.map((step, index) => (
            <div key={step.number} className="flex-1 flex flex-col lg:flex-row items-center w-full">
              {/* Step Card */}
              <div className="flex-1 text-center px-6">
                {/* Icon Circle */}
                <div className="w-16 h-16 bg-teal-50 rounded-2xl flex items-center justify-center text-teal-600 mx-auto mb-5 border border-teal-100">
                  {step.icon}
                </div>
                {/* Step Number */}
                <span className="text-xs font-bold text-teal-600 uppercase tracking-widest">Step {step.number}</span>
                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 mt-2 mb-3">{step.title}</h3>
                {/* Description */}
                <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
              </div>

              {/* Connector Arrow (between steps, not after last) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:flex items-center justify-center w-16 flex-shrink-0">
                  <svg className="w-6 h-6 text-teal-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
