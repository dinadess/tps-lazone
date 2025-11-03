"use client";
import React from "react";

export default function ResetButton({ onReset }) {
  return (
    <button
      type="button"
      onClick={onReset}
      className="px-4 py-2 bg-red-400 rounded-lg cursor-pointer"
    >
      Reset
    </button>
  );
}
