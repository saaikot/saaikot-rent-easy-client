// src/components/home/HowItWorks.tsx
export default function HowItWorks() {
  const steps = [
    { id: 1, title: "Browse Equipment", desc: "Find the perfect gear from our extensive catalog." },
    { id: 2, title: "Book & Pay", desc: "Select your dates and pay securely via Stripe." },
    { id: 3, title: "Use & Return", desc: "Get it delivered, use it, and return when done." },
  ];

  return (
    <div className="py-20 bg-base-200">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-12 text-base-content">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div key={step.id} className="p-6 bg-base-100 rounded-xl shadow-sm">
              <div className="w-12 h-12 bg-primary text-primary-content rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">{step.id}</div>
              <h3 className="text-xl font-bold mb-2 text-base-content">{step.title}</h3>
              <p className="text-base-content/70">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}