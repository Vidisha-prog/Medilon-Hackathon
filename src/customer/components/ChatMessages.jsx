import React, { useRef, useEffect } from 'react';
import ProductCard from './ProductCard';
import QuickActions from './QuickActions';
import TypingIndicator from './TypingIndicator';

export default function ChatMessages({ messages, isTyping, onAddToCart, onQuickAction }) {
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  return (
    <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
      <div className="max-w-4xl mx-auto space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'} fade-in`}
          >
            <div className={`max-w-[80%] sm:max-w-[70%]`}>
              {message.image && (
                <div className="mb-2">
                  <img 
                    src={message.image} 
                    alt="Captured" 
                    className="rounded-lg max-w-full h-auto shadow-md"
                  />
                </div>
              )}
              
              <div
                className={`rounded-2xl px-4 py-3 ${
                  message.type === 'user'
                    ? 'bg-userBubble text-white rounded-tr-none'
                    : 'bg-botBubble text-textColor rounded-tl-none'
                }`}
              >
                <p className="whitespace-pre-line">{message.content}</p>
                <span className="text-xs opacity-70 mt-1 block">{message.timestamp}</span>
              </div>

              {message.products && (
                <div className="mt-3 space-y-2">
                  {message.products.map((product) => (
                    <ProductCard 
                      key={product.id} 
                      product={product} 
                      onAddToCart={onAddToCart}
                    />
                  ))}
                </div>
              )}

              {message.quickActions && (
                <div className="mt-3">
                  <QuickActions onAction={onQuickAction} />
                </div>
              )}
            </div>
          </div>
        ))}

        {isTyping && <TypingIndicator />}
        
        <div ref={messagesEndRef} />
      </div>
    </div>
  );
}