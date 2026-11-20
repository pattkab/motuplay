using UnityEngine;
using UnityEngine.UI;
using TinyWheels.Core;
using TinyWheels.Privacy;
using TinyWheels.Monetization;

namespace TinyWheels.UI
{
    public class SettingsUI : MonoBehaviour
    {
        [SerializeField] private Slider musicSlider;
        [SerializeField] private Slider sfxSlider;
        [SerializeField] private Toggle screenShakeToggle;
        [SerializeField] private ParentalGateUI parentalGate;

        private void OnEnable()
        {
            if (SaveManager.Instance != null && SaveManager.Instance.Data != null)
            {
                if (musicSlider != null) musicSlider.value = SaveManager.Instance.Data.musicVolume;
                if (sfxSlider != null) sfxSlider.value = SaveManager.Instance.Data.sfxVolume;
                if (screenShakeToggle != null) screenShakeToggle.isOn = SaveManager.Instance.Data.screenShakeEnabled;
            }
        }

        public void OnMusicSliderChanged(float val)
        {
            if (SaveManager.Instance != null && SaveManager.Instance.Data != null)
            {
                SaveManager.Instance.Data.musicVolume = val;
                SaveManager.Instance.Save();
            }
            if (AudioManager.Instance != null) AudioManager.Instance.SetMusicVolume(val);
        }

        public void OnSfxSliderChanged(float val)
        {
            if (SaveManager.Instance != null && SaveManager.Instance.Data != null)
            {
                SaveManager.Instance.Data.sfxVolume = val;
                SaveManager.Instance.Save();
            }
            if (AudioManager.Instance != null) AudioManager.Instance.SetSfxVolume(val);
        }

        public void OnScreenShakeToggled(bool isOn)
        {
            if (SaveManager.Instance != null && SaveManager.Instance.Data != null)
            {
                SaveManager.Instance.Data.screenShakeEnabled = isOn;
                SaveManager.Instance.Save();
            }
        }

        public void OnPrivacyPolicyClicked()
        {
            if (parentalGate != null)
            {
                parentalGate.OpenGate(() =>
                {
                    Application.OpenURL(PrivacyManager.PRIVACY_POLICY_URL);
                });
            }
            else
            {
                Application.OpenURL(PrivacyManager.PRIVACY_POLICY_URL);
            }
        }

        public void OnRestorePurchasesClicked()
        {
            if (MonetizationManager.Instance != null && MonetizationManager.Instance.Purchases != null)
            {
                MonetizationManager.Instance.Purchases.RestorePurchases((success, msg) =>
                {
                    Debug.Log($"[SettingsUI] Restore purchases result: {msg}");
                });
            }
        }

        public void OnCloseClicked()
        {
            gameObject.SetActive(false);
        }
    }
}
