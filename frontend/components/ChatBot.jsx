import React, { useState } from "react";

export default function ChatBox() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 bg-[#3e2f1c] text-white p-4 rounded-full shadow-lg hover:bg-[#5c3d23] transition-all"
      >
        💬
      </button>
      {open && (
        <div className="fixed bottom-20 right-6 bg-white w-80 h-96 border border-gray-300 shadow-xl rounded-lg flex flex-col">
          <div className="bg-[#3e2f1c] text-white p-3 rounded-t-lg">Live Chat</div>
          <div className="flex-grow overflow-y-auto p-3 text-sm">
            <p className="text-gray-500">No messages yet...</p>
          </div>
          <input
            type="text"
            placeholder="Type message..."
            className="border-t p-2 text-sm outline-none"
          />
        </div>
      )}
    </>
  );
}
