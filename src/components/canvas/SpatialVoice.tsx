"use client";

import { useThree } from "@react-three/fiber";
import { useEffect } from "react";
import { AudioListener, PositionalAudio } from "three";
import { EYE_HEIGHT } from "./Player";
import { setSpatialOutput } from "@/services/tts/speech";

/** Puts an AudioListener on the camera and a PositionalAudio that the TTS manager moves onto the part being explained. */
export function SpatialVoice() {
  const camera = useThree((s) => s.camera);
  const scene = useThree((s) => s.scene);

  useEffect(() => {
    const listener = new AudioListener();
    camera.add(listener);
    const audio = new PositionalAudio(listener);
    audio.setRefDistance(1.5);
    audio.setRolloffFactor(0.6); // stays clearly audible anywhere in the room
    scene.add(audio);
    const placeAt = (id: string | null) => {
      const part = id ? scene.getObjectByName(id) : undefined;
      if (part) part.getWorldPosition(audio.position);
      else audio.position.set(0, EYE_HEIGHT, 0); // heart centre
    };
    setSpatialOutput({ audio, placeAt });

    // Browsers start AudioContexts suspended until a user gesture.
    const resume = () => void listener.context.resume();
    window.addEventListener("pointerdown", resume);
    window.addEventListener("keydown", resume);
    return () => {
      window.removeEventListener("pointerdown", resume);
      window.removeEventListener("keydown", resume);
      setSpatialOutput(null);
      if (audio.isPlaying) audio.stop();
      scene.remove(audio);
      camera.remove(listener);
    };
  }, [camera, scene]);

  return null;
}
