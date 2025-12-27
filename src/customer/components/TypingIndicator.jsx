import React from 'react';

export default function TypingIndicator() {
  return (
    <div className="flex justify-start fade-in">
      <div className="bg-botBubble rounded-2xl rounded-tl-none px-4 py-3 flex gap-1">
        <div className="w-2 h-2 bg-gray-500 rounded-full bounce"></div>
        <div className="w-2 h-2 bg-gray-500 rounded-full bounce bounce-delay-1"></div>
        <div className="w-2 h-2 bg-gray-500 rounded-full bounce bounce-delay-2"></div>
      </div>
    </div>
  );
}