import React from "react";

export function CTA() {
  return (
    <div className="flex h-full flex-col items-center justify-center rounded-lg bg-gray-100 p-8 shadow-lg dark:bg-gray-800">
      <h2 className="mb-4 text-center text-3xl font-bold text-gray-900 dark:text-white">
        Let's Build Your Dream Project Together
      </h2>
      <p className="mb-6 max-w-xl text-center text-gray-700 dark:text-gray-300">
        I’m dedicated to turning your vision into reality. Whether you’re
        looking to develop a brand-new application or enhance an existing one,
        I’m here to help. Let's collaborate and create something truly
        remarkable.
      </p>
      <div className="flex space-x-4">
        <button className="transform rounded-lg bg-blue-500 px-6 py-2 font-semibold text-white shadow-md transition duration-300 ease-in-out hover:scale-105 hover:bg-blue-600">
          Hire Me
        </button>
        <button className="transform rounded-lg border border-blue-500 bg-transparent px-6 py-2 font-semibold text-blue-500 shadow-md transition duration-300 ease-in-out hover:scale-105 hover:bg-blue-500 hover:text-white">
          Contact
        </button>
      </div>
    </div>
  );
}
