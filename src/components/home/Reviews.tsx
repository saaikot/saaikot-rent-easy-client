// src/components/home/Reviews.tsx
export default function Reviews() {
  const reviews = [
    { name: "John Doe", rating: 5, comment: "Excellent service! The camera was in perfect condition." },
    { name: "Sarah Smith", rating: 4, comment: "Very smooth booking process and secure payment." },
    { name: "Mike Johnson", rating: 5, comment: "The JCB was powerful and well-maintained." },
    { name: "Emily Davis", rating: 5, comment: "RentEasy saved my project! Will definitely use again." },
  ];

  return (
    <div className="py-20 bg-base-100">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12 text-base-content">What Our Customers Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((rev, i) => (
            <div key={i} className="card bg-base-200 shadow-sm p-6">
              <div className="flex text-warning mb-2">
                {[...Array(rev.rating)].map((_, j) => <span key={j}>★</span>)}
              </div>
              <p className="italic text-base-content/80 mb-4">&quot;{rev.comment}&quot;</p>
              <h4 className="font-bold text-base-content">- {rev.name}</h4>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}