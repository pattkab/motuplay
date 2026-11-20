using System;
using UnityEngine;

namespace TinyWheels.Procedural
{
    public static class AudioClipGenerator
    {
        public static AudioClip GenerateCoinClip()
        {
            int sampleRate = 44100;
            float duration = 0.22f;
            int totalSamples = (int)(sampleRate * duration);
            float[] samples = new float[totalSamples];

            for (int i = 0; i < totalSamples; i++)
            {
                float t = (float)i / sampleRate;
                float freq = t < 0.1f ? 987.77f : 1318.51f; // B5 to E6 chime
                float env = 1.0f - (t / duration);
                samples[i] = Mathf.Sin(2 * Mathf.PI * freq * t) * env * 0.4f;
            }

            AudioClip clip = AudioClip.Create("CoinPickup", totalSamples, 1, sampleRate, false);
            clip.SetData(samples, 0);
            return clip;
        }

        public static AudioClip GenerateHornClip()
        {
            int sampleRate = 44100;
            float duration = 0.35f;
            int totalSamples = (int)(sampleRate * duration);
            float[] samples = new float[totalSamples];

            for (int i = 0; i < totalSamples; i++)
            {
                float t = (float)i / sampleRate;
                float env = 1f;
                if (t > 0.12f && t < 0.16f) env = 0f; // Gap between two beeps
                else if (t > 0.28f) env = Mathf.Max(0, 1f - (t - 0.28f) / 0.07f);

                float wave1 = Mathf.Sin(2 * Mathf.PI * 440f * t);
                float wave2 = Mathf.Sin(2 * Mathf.PI * 554.37f * t); // Major third chord
                samples[i] = (wave1 + wave2) * 0.25f * env;
            }

            AudioClip clip = AudioClip.Create("VehicleHorn", totalSamples, 1, sampleRate, false);
            clip.SetData(samples, 0);
            return clip;
        }

        public static AudioClip GenerateBumpClip()
        {
            int sampleRate = 44100;
            float duration = 0.25f;
            int totalSamples = (int)(sampleRate * duration);
            float[] samples = new float[totalSamples];

            for (int i = 0; i < totalSamples; i++)
            {
                float t = (float)i / sampleRate;
                float freq = Mathf.Lerp(160f, 40f, t / duration);
                float env = Mathf.Exp(-t * 14f);
                float noise = (UnityEngine.Random.value * 2f - 1f) * 0.15f;
                samples[i] = (Mathf.Sin(2 * Mathf.PI * freq * t) + noise) * env * 0.5f;
            }

            AudioClip clip = AudioClip.Create("ObstacleBump", totalSamples, 1, sampleRate, false);
            clip.SetData(samples, 0);
            return clip;
        }

        public static AudioClip GeneratePowerUpClip()
        {
            int sampleRate = 44100;
            float duration = 0.45f;
            int totalSamples = (int)(sampleRate * duration);
            float[] samples = new float[totalSamples];

            for (int i = 0; i < totalSamples; i++)
            {
                float t = (float)i / sampleRate;
                float freq = Mathf.Lerp(300f, 900f, t / duration);
                float env = Mathf.Sin(t / duration * Mathf.PI);
                samples[i] = Mathf.Sin(2 * Mathf.PI * freq * t) * env * 0.35f;
            }

            AudioClip clip = AudioClip.Create("PowerUpWhoosh", totalSamples, 1, sampleRate, false);
            clip.SetData(samples, 0);
            return clip;
        }

        public static AudioClip GenerateVictoryClip()
        {
            int sampleRate = 44100;
            float duration = 0.8f;
            int totalSamples = (int)(sampleRate * duration);
            float[] samples = new float[totalSamples];

            float[] notes = { 523.25f, 659.25f, 783.99f, 1046.50f }; // C5, E5, G5, C6
            float noteDur = duration / notes.Length;

            for (int i = 0; i < totalSamples; i++)
            {
                float t = (float)i / sampleRate;
                int noteIdx = Mathf.Clamp((int)(t / noteDur), 0, notes.Length - 1);
                float localT = t - (noteIdx * noteDur);
                float env = 1f - (localT / noteDur);
                samples[i] = Mathf.Sin(2 * Mathf.PI * notes[noteIdx] * t) * env * 0.4f;
            }

            AudioClip clip = AudioClip.Create("VictoryFanfare", totalSamples, 1, sampleRate, false);
            clip.SetData(samples, 0);
            return clip;
        }

        public static AudioClip GenerateClickClip()
        {
            int sampleRate = 44100;
            float duration = 0.05f;
            int totalSamples = (int)(sampleRate * duration);
            float[] samples = new float[totalSamples];

            for (int i = 0; i < totalSamples; i++)
            {
                float t = (float)i / sampleRate;
                float env = 1f - (t / duration);
                samples[i] = Mathf.Sin(2 * Mathf.PI * 1200f * t) * env * 0.25f;
            }

            AudioClip clip = AudioClip.Create("UIClick", totalSamples, 1, sampleRate, false);
            clip.SetData(samples, 0);
            return clip;
        }

        public static AudioClip GenerateBackgroundMusicLoop()
        {
            int sampleRate = 22050; // Optimized sample rate for mobile memory
            float duration = 8.0f; // 8-second upbeat cheerful loop
            int totalSamples = (int)(sampleRate * duration);
            float[] samples = new float[totalSamples];

            // 120 BPM = 2 beats per second = 16 beats total
            float beatDur = 0.5f;
            float[] melodyNotes = {
                523.25f, 0f, 659.25f, 523.25f, 783.99f, 0f, 659.25f, 0f,
                587.33f, 0f, 698.46f, 587.33f, 523.25f, 659.25f, 783.99f, 1046.50f
            };

            for (int i = 0; i < totalSamples; i++)
            {
                float t = (float)i / sampleRate;
                int beatIdx = (int)(t / beatDur) % melodyNotes.Length;
                float beatLocalT = t % beatDur;

                float sampleVal = 0f;
                float freq = melodyNotes[beatIdx];
                if (freq > 0f)
                {
                    float noteEnv = Mathf.Exp(-beatLocalT * 6f);
                    sampleVal += Mathf.Sin(2 * Mathf.PI * freq * t) * noteEnv * 0.18f;
                }

                // Bass rhythm on eighth notes
                float bassFreq = (beatIdx % 4 == 0) ? 130.81f : 164.81f; // C3, E3
                float bassEnv = Mathf.Exp(-(t % 0.25f) * 8f);
                sampleVal += Mathf.Sin(2 * Mathf.PI * bassFreq * t) * bassEnv * 0.12f;

                samples[i] = Mathf.Clamp(sampleVal, -0.9f, 0.9f);
            }

            AudioClip clip = AudioClip.Create("BGM_CheerfulRush", totalSamples, 1, sampleRate, false);
            clip.SetData(samples, 0);
            return clip;
        }
    }
}
