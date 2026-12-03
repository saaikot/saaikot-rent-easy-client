// src/app/page.tsx
import Banner from "@/components/home/Banner";
import FeaturedEquipment from "@/components/home/FeaturedEquipment";
import Categories from "@/components/home/Categories";

export default function Home() {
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
    </div>
  );
}