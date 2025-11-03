import React from "react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="text-black text-sm py-8 border-t border-[#E4E4E7]">
      <div className="max-w-7xl mx-auto px-4 text-center">
        ©{currentYear} My Store · All Rights Reserved
      </div>
    </footer>
  );
}
