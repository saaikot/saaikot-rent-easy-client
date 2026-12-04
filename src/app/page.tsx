// src/app/page.tsx
import Banner from "@/components/home/Banner";
import FeaturedEquipment from "@/components/home/FeaturedEquipment";
import Categories from "@/components/home/Categories";

export default function Home() {
  // Dummy reviews data
  const reviews = [
    { name: "John Doe", rating: 5, comment: "Excellent service! The camera was in perfect condition." },
    { name: "Sarah Smith", rating: 4, comment: "Very smooth booking process and secure payment." },
    { name: "Mike Johnson", rating: 5, comment: "The JCB was powerful and well-maintained. Highly recommended." },
    { name: "Emily Davis", rating: 5, comment: "RentEasy saved my project! Will definitely use again." },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Banner />
      <FeaturedEquipment />
      <Categories />
      
      {/* How It Works Section */}
      <div className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">How It Works</h2>
          <p className="text-slate-600 mb-12 max-w-2xl mx-auto">Rent equipment in three simple steps.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 bg-white border rounded-xl shadow-sm">
              <div className="text-3xl font-bold text-primary mb-4">1</div>
              <h3 className="font-bold text-lg mb-2">Browse</h3>
              <p className="text-sm text-slate-600">Find the perfect equipment for your needs from our extensive catalog.</p>
            </div>
            <div className="p-6 bg-white border rounded-xl shadow-sm">
              <div className="text-3xl font-bold text-primary mb-4">2</div>
              <h3 className="font-bold text-lg mb-2">Book & Pay</h3>
              <p className="text-sm text-slate-600">Select your dates and pay securely through our Stripe integration.</p>
            </div>
            <div className="p-6 bg-white border rounded-xl shadow-sm">
              <div className="text-3xl font-bold text-primary mb-4">3</div>
              <h3 className="font-bold text-lg mb-2">Use & Return</h3>
              <p className="text-sm text-slate-600">Get your equipment delivered, use it, and return it when done.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Customer Reviews Section (Required: At least 4 reviews) */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900">What Our Customers Say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {reviews.map((review, idx) => (
              <div key={idx} className="p-6 bg-slate-50 border rounded-xl">
                <div className="flex text-yellow-400 mb-2">
                  {[...Array(review.rating)].map((_, i) => <span key={i}>★</span>)}
                </div>
                <p className="text-sm text-slate-600 italic mb-4">&quot;{review.comment}&quot;</p>
                <div className="font-bold text-slate-900">- {review.name}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}