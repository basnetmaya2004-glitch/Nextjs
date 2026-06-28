"use client";

import React, { useState } from "react";
import { IoMdClose } from "react-icons/io";

export default function BannerSection() {

  let [modal, setModal] = useState(false);

  let openExploreModal = () => {
    console.log("Explore Now button clicked");
  };

  return (
    <>
      {/* Popup Form */}
      <div className={`w-[350px] duration-300 fixed ${modal ? 'top-[50%]' : 'top-[-1000px]'} left-[50%] transform -translate-x-1/2 -translate-y-1/2`}>
        <form className="bg-white p-6 rounded shadow-md">

          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold relative mb-4">
              Explore Now
            </h2>

            <button
              type="button"
              onClick={()=>setModal(false)}
              className="text-3xl top-0 right-0 text-gray-500  
              cursor-pointer focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
  
            >
              <IoMdClose />
            </button>
          </div>

          <div className="mb-4">
            <label
              htmlFor="name"
              className="block text-sm font-medium text-gray-700"
            >
              Name
            </label>

            <input
              type="text"
              id="name"
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
            />
          </div>

          <div className="mb-4">
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700"
            >
              Email
            </label>

            <input
              type="email"
              id="email"
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
            />
          </div>

          <div className="mb-4">
            <label
              htmlFor="message"
              className="block text-sm font-medium text-gray-700"
            >
              Message
            </label>

            <textarea
              id="message"
              rows={4}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700"
          >
            Send Message
          </button>

        </form>
      </div>

      {/* Banner */}
      <section
        className="bg-cover bg-center h-screen w-full"
        style={{
          backgroundImage:
            'url("https://images.unsplash.com/photo-1518780664697-55e3ad937233?q=80&w=2070&auto=format&fit=crop")',
        }}
      >
        <div className="max-w-[1280px] mx-auto h-full flex flex-col items-center justify-center gap-6">
          <h1 className="text-5xl font-bold text-white text-center">
            Welcome to Fairy House
          </h1>

          <p className="text-white text-center max-w-2xl">
            Discover a magical fairy house hidden in the forest, surrounded by
            flowers and beautiful nature.
          </p>

          <button onClick={() => setModal(true)}
            className="bg-white text-black px-6 py-3 rounded-md hover:bg-gray-200">
            Explore Now
          </button>
        </div>
      </section>
    </>
  );
}
