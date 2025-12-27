import React from 'react';
import { Send, Mic, Camera } from 'lucide-react';

function InputArea({ 
  input, 
  setInput, 
  isListening, 
  onSend, 
  onVoiceInput, 
  onCameraClick 
}) {
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      onSend();
    }
  };

  return (
    <div className="border-t bg-white p-4 shadow-lg">
      <div className="max-w-4xl mx-auto flex items-end gap-2">
        <button
          onClick={onCameraClick}
          className="p-3 bg-gray-200 hover:bg-gray-300 rounded-full transition-all hover:scale-105"
          aria-label="Open camera"
        >
          <Camera size={20} className="text-gray-700" />
        </button>

        <button
          onClick={onVoiceInput}
          className={`p-3 rounded-full transition-all hover:scale-105 ${
            isListening 
              ? 'bg-red-500 pulse-animation' 
              : 'bg-gray-200 hover:bg-gray-300'
          }`}
          aria-label={isListening ? 'Stop listening' : 'Start voice input'}
        >
          <Mic size={20} className={isListening ? 'text-white' : 'text-gray-700'} />
        </button>

        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder={isListening ? 'Listening...' : 'Type your message...'}
          className="flex-1 px-4 py-3 border rounded-2xl resize-none focus:outline-none focus:ring-2 focus:ring-primary max-h-32"
          rows="1"
          aria-label="Message input"
        />

        <button
          onClick={onSend}
          disabled={!input.trim()}
          className="p-3 bg-primary hover:bg-green-600 rounded-full transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          aria-label="Send message"
        >
          <Send size={20} className="text-white" />
        </button>
      </div>
    </div>
  );
}

export default InputArea;