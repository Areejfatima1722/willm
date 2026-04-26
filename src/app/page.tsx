"use client";
import { useState } from "react";

export default function Page() {
  const [page, setPage] = useState("home");

  // ✅ Different images for each page
  const images = {
    home: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    about: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
    products: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da",
    contact: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4",
  };

  // ✅ Reusable Page UI
  const PageSection = ({ title, text, img }: any) => (
    <div className="p-6 text-center">
      <img
        src={img}
        className="w-72 h-48 object-cover mx-auto rounded-xl shadow-lg mb-4"
      />
      <h2 className="text-2xl font-bold mb-2">{title}</h2>
      <p className="text-gray-600">{text}</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-100">
      {/* ✅ Navbar FIXED */}
      <nav className="flex justify-between items-center px-6 py-4 bg-blue-600 text-white shadow-md">
        <h1 className="text-xl font-bold">My Website</h1>

        <div className="flex gap-6">
          <button onClick={() => setPage("home")} className="hover:underline">
            Home
          </button>
          <button onClick={() => setPage("products")} className="hover:underline">
            Products
          </button>
          <button onClick={() => setPage("about")} className="hover:underline">
            About
          </button>
          <button onClick={() => setPage("contact")} className="hover:underline">
            Contact
          </button>
        </div>
      </nav>

      {/* ✅ Hero Section (Home Only) */}
      {page === "home" && (
        <div
          className="h-[60vh] flex flex-col justify-center items-center text-white bg-cover bg-center"
          style={{ backgroundImage: `url(${images.home})` }}
        >
          <h1 className="text-4xl font-bold">Welcome to My Website</h1>
          <p className="mt-2">Modern & Professional UI</p>
        </div>
      )}

      {/* ✅ Pages */}
      {page === "home" && (
        <PageSection
          title="Home Page"
          text="This is the home section of website"
          img={images.home}
        />
      )}

      {page === "products" && (
        <PageSection
          title="Our Products"
          text="Explore our latest products"
          img={images.products}
        />
      )}

      {page === "about" && (
        <PageSection
          title="About Us"
          text="We create modern websites using Next.js"
          img={images.about}
        />
      )}

      {page === "contact" && (
        <PageSection
          title="Contact Us"
          text="Email: contact@gmail.com"
          img={images.contact}
        />
      )}

      {/* ✅ Footer */}
      <footer className="text-center p-4 bg-blue-600 text-white mt-6">
        © 2026 My Website
      </footer>
    </div>
  );
}