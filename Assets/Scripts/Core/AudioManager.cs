using UnityEngine;
using TinyWheels.Procedural;

namespace TinyWheels.Core
{
    public class AudioManager : MonoBehaviour
    {
        public static AudioManager Instance { get; private set; }

        [Header("Audio Sources")]
        [SerializeField] private AudioSource sfxSource;
        [SerializeField] private AudioSource musicSource;
        [SerializeField] private AudioSource engineSource;

        [Header("Audio Clips")]
        [SerializeField] private AudioClip coinClip;
        [SerializeField] private AudioClip hornClip;
        [SerializeField] private AudioClip bumpClip;
        [SerializeField] private AudioClip powerUpClip;
        [SerializeField] private AudioClip victoryClip;
        [SerializeField] private AudioClip clickClip;
        [SerializeField] private AudioClip bgmLoop;

        private void Awake()
        {
            if (Instance != null)
            {
                Destroy(gameObject);
                return;
            }
            Instance = this;
            DontDestroyOnLoad(gameObject);
            InitializeSources();
            EnsureClips();
        }

        private void Start()
        {
            ApplySavedVolumes();
            PlayMusic();
        }

        private void InitializeSources()
        {
            if (sfxSource == null)
            {
                GameObject sfxObj = new GameObject("SFX_Source");
                sfxObj.transform.SetParent(transform);
                sfxSource = sfxObj.AddComponent<AudioSource>();
                sfxSource.playOnAwake = false;
            }

            if (musicSource == null)
            {
                GameObject musicObj = new GameObject("Music_Source");
                musicObj.transform.SetParent(transform);
                musicSource = musicObj.AddComponent<AudioSource>();
                musicSource.loop = true;
                musicSource.playOnAwake = false;
            }

            if (engineSource == null)
            {
                GameObject engObj = new GameObject("Engine_Source");
                engObj.transform.SetParent(transform);
                engineSource = engObj.AddComponent<AudioSource>();
                engineSource.loop = true;
                engineSource.playOnAwake = false;
            }
        }

        private void EnsureClips()
        {
            if (coinClip == null) coinClip = AudioClipGenerator.GenerateCoinClip();
            if (hornClip == null) hornClip = AudioClipGenerator.GenerateHornClip();
            if (bumpClip == null) bumpClip = AudioClipGenerator.GenerateBumpClip();
            if (powerUpClip == null) powerUpClip = AudioClipGenerator.GeneratePowerUpClip();
            if (victoryClip == null) victoryClip = AudioClipGenerator.GenerateVictoryClip();
            if (clickClip == null) clickClip = AudioClipGenerator.GenerateClickClip();
            if (bgmLoop == null) bgmLoop = AudioClipGenerator.GenerateBackgroundMusicLoop();
        }

        public void ApplySavedVolumes()
        {
            if (SaveManager.Instance != null && SaveManager.Instance.Data != null)
            {
                SetSfxVolume(SaveManager.Instance.Data.sfxVolume);
                SetMusicVolume(SaveManager.Instance.Data.musicVolume);
            }
            else
            {
                SetSfxVolume(1.0f);
                SetMusicVolume(0.8f);
            }
        }

        public void SetMusicVolume(float volume)
        {
            if (musicSource != null) musicSource.volume = Mathf.Clamp01(volume);
        }

        public void SetSfxVolume(float volume)
        {
            if (sfxSource != null) sfxSource.volume = Mathf.Clamp01(volume);
            if (engineSource != null) engineSource.volume = Mathf.Clamp01(volume) * 0.4f;
        }

        public void PlayMusic()
        {
            if (musicSource != null && bgmLoop != null && !musicSource.isPlaying)
            {
                musicSource.clip = bgmLoop;
                musicSource.Play();
            }
        }

        public void StopMusic()
        {
            if (musicSource != null) musicSource.Stop();
        }

        public void PlayCoin()
        {
            PlaySFX(coinClip, 0.9f);
        }

        public void PlayHorn()
        {
            PlaySFX(hornClip, 1.0f);
        }

        public void PlayBump()
        {
            PlaySFX(bumpClip, 1.0f);
        }

        public void PlayPowerUp()
        {
            PlaySFX(powerUpClip, 1.0f);
        }

        public void PlayVictory()
        {
            PlaySFX(victoryClip, 1.0f);
        }

        public void PlayClick()
        {
            PlaySFX(clickClip, 0.7f);
        }

        public void UpdateEnginePitch(float speedRatio)
        {
            if (engineSource != null)
            {
                engineSource.pitch = Mathf.Lerp(0.8f, 1.6f, speedRatio);
            }
        }

        private void PlaySFX(AudioClip clip, float volumeScale = 1.0f)
        {
            if (sfxSource != null && clip != null)
            {
                sfxSource.PlayOneShot(clip, volumeScale);
            }
        }
    }
}
