import { GoogleGenAI } from "@google/genai";
import fs from 'fs';
import path from 'path';

async function generateVideo() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error("No API key found");
    return;
  }

  const ai = new GoogleGenAI({ apiKey });

  try {
    // Fetch the image
    const imageUrl = "https://lh3.googleusercontent.com/aida-public/AB6AXuBkT2ESvRBuHfmmoD9OG1T_FEqMCrTJYc3Z3Vi3gK6kSM0gqqeLZzKN76fc9D8Ygy9MXuBbiRDgu7nowpmNRQxo9hyZ7zFdZHpNHhrcLylrQO6_spaLmQpFSf6ChWz58J88dT4Nu44vIpbDwvSq2SmCbnaO_XZ_S5vAR6FvgDt0Th-8BKul-umcGy5JR46PA2tf5J5XRJaMvtKmYkTTN4L7nm3S7DPbsI4X0AxcBlVGMeSuSrgMUjDarjj2aJ0YK28goNrqqsXFyrWx";
    const imageResponse = await fetch(imageUrl);
    const arrayBuffer = await imageResponse.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const base64EncodeString = buffer.toString('base64');

    console.log("Image fetched, starting video generation...");

    let operation = await ai.models.generateVideos({
      model: 'veo-3.1-fast-generate-preview',
      prompt: 'A cinematic, subtle animation of the central blue and purple/pink waves. Create a slow, fluid, rhythmic ocean wave movement. It simulates a calm brain pulsation or deep thought signal pulsing gently from the center outwards. Liquid physics, not rigid. Seamless loop: the last frame must perfectly match the first frame. Zero camera movement, steady shot, no flickering.',
      image: {
        imageBytes: base64EncodeString,
        mimeType: 'image/jpeg',
      },
      config: {
        numberOfVideos: 1,
        resolution: '720p',
        aspectRatio: '16:9'
      }
    });

    console.log("Operation started, polling...");

    while (!operation.done) {
      await new Promise(resolve => setTimeout(resolve, 10000));
      operation = await ai.operations.getVideosOperation({operation: operation});
      console.log("Polling... done:", operation.done);
    }

    const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
    if (downloadLink) {
      console.log("Video generated! Downloading from:", downloadLink);
      const videoResponse = await fetch(downloadLink, {
        method: 'GET',
        headers: {
          'x-goog-api-key': apiKey,
        },
      });
      
      const videoBuffer = await videoResponse.arrayBuffer();
      fs.writeFileSync(path.join(process.cwd(), 'public', 'hero-video.mp4'), Buffer.from(videoBuffer));
      console.log("Video saved to public/hero-video.mp4");
    } else {
      console.error("No video URI in response", JSON.stringify(operation.response, null, 2));
    }
  } catch (error) {
    console.error("Error generating video:", error);
  }
}

generateVideo();
