
import React, { useState, useCallback } from 'react';
import { generateImageFromPrompt } from './services/geminiService';
import Header from './components/Header';
import PromptInput from './components/PromptInput';
import GenerateButton from './components/GenerateButton';
import ImageDisplay from './components/ImageDisplay';

const initialPrompt = "Ultra-realistic 3D mobile game scene showing two powerful sports cars racing neck to neck on a modern highway at sunset — detailed reflections on shiny car surfaces, motion blur, flying dust, glowing headlights, and cinematic lighting — full HD graphics, dynamic camera angle, realistic textures, 16:9 aspect ratio, mobile game style.";

function App() {
  const [prompt, setPrompt] = useState<string>(initialPrompt);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    if (!prompt || isLoading) return;

    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const base64Image = await generateImageFromPrompt(prompt);
      const imageUrl = `data:image/jpeg;base64,${base64Image}`;
      setGeneratedImage(imageUrl);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(`Failed to generate image. ${errorMessage}`);
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [prompt, isLoading]);

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-4xl">
        <Header />
        <main className="mt-8">
          <div className="space-y-6">
            <PromptInput prompt={prompt} setPrompt={setPrompt} disabled={isLoading} />
            <GenerateButton onClick={handleGenerate} isLoading={isLoading} />
          </div>
          <ImageDisplay
            generatedImage={generatedImage}
            isLoading={isLoading}
            error={error}
          />
        </main>
      </div>
    </div>
  );
}

export default App;
