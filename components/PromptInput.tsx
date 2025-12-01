
import React from 'react';

interface PromptInputProps {
  prompt: string;
  setPrompt: (prompt: string) => void;
  disabled: boolean;
}

const PromptInput: React.FC<PromptInputProps> = ({ prompt, setPrompt, disabled }) => {
  return (
    <div className="w-full">
      <label htmlFor="prompt-input" className="block text-sm font-medium text-gray-300 mb-2">
        Your Image Prompt
      </label>
      <textarea
        id="prompt-input"
        rows={6}
        className="w-full bg-gray-800 border-2 border-gray-700 rounded-lg p-4 text-gray-200 placeholder-gray-500 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-shadow duration-200 shadow-md disabled:opacity-60"
        placeholder="e.g., A majestic lion wearing a crown, sitting on a throne on Mars..."
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        disabled={disabled}
      />
    </div>
  );
};

export default PromptInput;
