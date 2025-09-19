"use client";

export default function Home() {
  return (
    <div className="p-10 space-y-20">
      {/* ✅ Home Section */}
      <section className="text-center">
        <h1 className="text-4xl font-bold text-blue-600 mb-4">
          Welcome to Our Website
        </h1>
        <p className="text-lg text-gray-700 max-w-2xl mx-auto">
          My name is Zahra Nosheen.I am computer expert.
        </p>
      </section>

      {/* ✅ About Section */}
      <section className="text-center">
        <h2 className="text-3xl font-bold text-green-600 mb-4">About Us</h2>
        <p className="text-lg text-gray-700 max-w-2xl mx-auto">
          We are providing online learning resources and projects to help beginners
          learn computers, coding, and technology step by step.
        </p>
      </section>

      {/* ✅ Contact Section */}
      <section className="text-center">
        <h2 className="text-3xl font-bold text-purple-600 mb-4">Contact Us</h2>
        <p className="text-lg text-gray-700">📧 Email:zahranosheen865@gmail.com</p>
        <p className="text-lg text-gray-700">📞 Phone:0️⃣3️⃣1️⃣7️⃣-0️⃣1️⃣4️⃣5️⃣5️⃣1️⃣2️⃣</p>
        <p className="text-lg text-gray-700">📍 Address: City Chiniot, Country Pakistan</p>
      </section>
    </div>
  );
}
