// src/app/page.tsx
"use client";
import React from "react";

const Home = () => {
  return (
    <main className="min-h-screen bg-blue-50 flex flex-col items-center justify-center px-6">
      {/* Hero Section */}
      <h1 className="text-4xl font-bold text-blue-700 mb-4 text-center">
        SIMs Information
      </h1>
      <p className="text-lg text-gray-700 max-w-2xl text-center mb-8">
        SIM (Subscriber Identity Module) is a small chip used in mobile devices
        to connect with cellular networks. It stores user identity, phone
        number, and network information, making communication possible.
      </p>

      {/* Types of SIMs */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-blue-600 mb-2">
            Standard SIM
          </h2>
          <p className="text-gray-600">
            The original large-sized SIM card, mostly used in older mobile
            phones and devices.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-blue-600 mb-2">
            Micro SIM
          </h2>
          <p className="text-gray-600">
            Smaller than the standard SIM, commonly used in smartphones launched
            between 2010–2015.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-blue-600 mb-2">
            Nano SIM
          </h2>
          <p className="text-gray-600">
            The smallest SIM card, widely used in modern smartphones due to its
            compact size.
          </p>
        </div>
      </section>

      {/* eSIM Section */}
      <section className="bg-white p-6 mt-8 rounded-2xl shadow max-w-4xl text-center">
        <h2 className="text-2xl font-semibold text-blue-600 mb-2">eSIM</h2>
        <p className="text-gray-600">
          eSIM is a digital SIM embedded in your device. It allows you to
          activate a cellular plan without using a physical SIM card. It is the
          future of mobile connectivity.
        </p>
      </section>

      {/* Footer */}
      <footer className="mt-12 text-gray-500 text-sm">
        © 2025 SIMs Info | All Rights Reserved
      </footer>
    </main>
  );
};

export default Home;
