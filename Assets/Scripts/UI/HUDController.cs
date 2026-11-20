using UnityEngine;
using UnityEngine.UI;
using TinyWheels.Core;
using TinyWheels.Vehicles;

namespace TinyWheels.UI
{
    public class HUDController : MonoBehaviour
    {
        [Header("HUD Displays")]
        [SerializeField] private Text coinsText;
        [SerializeField] private Text objectiveText;
        [SerializeField] private Text healthText;
        [SerializeField] private Slider powerUpSlider;
        [SerializeField] private Text powerUpText;
        [SerializeField] private GameObject onScreenControlsPanel;

        private void Start()
        {
            if (CurrencyManager.Instance != null)
            {
                CurrencyManager.Instance.OnCoinsChanged += UpdateCoins;
                UpdateCoins(CurrencyManager.Instance.Coins);
            }

            if (powerUpSlider != null) powerUpSlider.gameObject.SetActive(false);
        }

        private void OnDestroy()
        {
            if (CurrencyManager.Instance != null)
            {
                CurrencyManager.Instance.OnCoinsChanged -= UpdateCoins;
            }
        }

        private void Update()
        {
            // Update live objective from LevelManager current mode
            if (LevelManager.Instance != null && LevelManager.Instance.CurrentMode != null && objectiveText != null)
            {
                objectiveText.text = LevelManager.Instance.CurrentMode.ObjectiveDescription;
            }

            // Update live health and powerup status
            if (PlayerVehicleController.Instance != null)
            {
                if (healthText != null)
                {
                    string hearts = "";
                    for (int i = 0; i < PlayerVehicleController.Instance.CurrentHealth; i++) hearts += "❤️ ";
                    healthText.text = hearts;
                }

                if (PlayerVehicleController.Instance.ActivePowerUp != PowerUpType.None)
                {
                    if (powerUpSlider != null)
                    {
                        powerUpSlider.gameObject.SetActive(true);
                        powerUpSlider.value = PlayerVehicleController.Instance.PowerUpTimeRemaining / 8.0f;
                    }
                    if (powerUpText != null)
                    {
                        powerUpText.text = PlayerVehicleController.Instance.ActivePowerUp.ToString();
                    }
                }
                else
                {
                    if (powerUpSlider != null) powerUpSlider.gameObject.SetActive(false);
                }
            }
        }

        private void UpdateCoins(int coins)
        {
            if (coinsText != null)
            {
                coinsText.text = $"🪙 {coins}";
            }
        }

        public void OnLeftButtonPressed()
        {
            if (PlayerVehicleController.Instance != null)
            {
                PlayerVehicleController.Instance.ChangeLane(-1);
            }
        }

        public void OnRightButtonPressed()
        {
            if (PlayerVehicleController.Instance != null)
            {
                PlayerVehicleController.Instance.ChangeLane(1);
            }
        }

        public void OnHornButtonPressed()
        {
            if (PlayerVehicleController.Instance != null)
            {
                PlayerVehicleController.Instance.Honk();
            }
        }

        public void OnPausePressed()
        {
            if (GameManager.Instance != null)
            {
                GameManager.Instance.PauseGame();
            }
        }
    }
}
