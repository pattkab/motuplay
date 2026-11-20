using UnityEngine;
using UnityEngine.UI;
using TinyWheels.Core;
using TinyWheels.Vehicles;

namespace TinyWheels.UI
{
    public class GarageUI : MonoBehaviour
    {
        [Header("Vehicle Info")]
        [SerializeField] private Text vehicleNameText;
        [SerializeField] private Text vehicleDescText;
        [SerializeField] private Slider speedSlider;
        [SerializeField] private Slider accelSlider;
        [SerializeField] private Slider handlingSlider;

        [Header("Action Buttons")]
        [SerializeField] private Button equipButton;
        [SerializeField] private Text equipButtonText;
        [SerializeField] private Button unlockButton;
        [SerializeField] private Text unlockButtonText;
        [SerializeField] private Text coinsText;

        [Header("Upgrade Buttons")]
        [SerializeField] private Button upgradeSpeedButton;
        [SerializeField] private Button upgradeAccelButton;
        [SerializeField] private Button upgradeHandlingButton;

        private void OnEnable()
        {
            if (VehicleSelectionManager.Instance != null)
            {
                VehicleSelectionManager.Instance.OnVehicleInspected += UpdateVehicleDisplay;
                VehicleSelectionManager.Instance.RefreshInspection();
            }

            if (CurrencyManager.Instance != null)
            {
                CurrencyManager.Instance.OnCoinsChanged += UpdateCoins;
                UpdateCoins(CurrencyManager.Instance.Coins);
            }
        }

        private void OnDisable()
        {
            if (VehicleSelectionManager.Instance != null)
            {
                VehicleSelectionManager.Instance.OnVehicleInspected -= UpdateVehicleDisplay;
            }
            if (CurrencyManager.Instance != null)
            {
                CurrencyManager.Instance.OnCoinsChanged -= UpdateCoins;
            }
        }

        private void UpdateCoins(int coins)
        {
            if (coinsText != null) coinsText.text = $"🪙 {coins}";
        }

        private void UpdateVehicleDisplay(VehicleData data, bool isUnlocked, VehicleUpgradeData upgrade)
        {
            if (data == null) return;

            if (vehicleNameText != null) vehicleNameText.text = data.displayName;
            if (vehicleDescText != null) vehicleDescText.text = data.description;

            if (speedSlider != null) speedSlider.value = (data.baseSpeed + upgrade.speedLevel) / 15f;
            if (accelSlider != null) accelSlider.value = (data.baseAcceleration + upgrade.accelLevel) / 15f;
            if (handlingSlider != null) handlingSlider.value = (data.baseHandling + upgrade.handlingLevel) / 15f;

            bool isEquipped = SaveManager.Instance != null && SaveManager.Instance.Data.currentVehicle == data.vehicleId;

            if (unlockButton != null)
            {
                unlockButton.gameObject.SetActive(!isUnlocked);
                if (unlockButtonText != null) unlockButtonText.text = $"Unlock (🪙 {data.unlockCost})";
                unlockButton.interactable = CurrencyManager.Instance != null && CurrencyManager.Instance.CanAfford(data.unlockCost);
            }

            if (equipButton != null)
            {
                equipButton.gameObject.SetActive(isUnlocked);
                if (equipButtonText != null) equipButtonText.text = isEquipped ? "Equipped" : "Equip";
                equipButton.interactable = !isEquipped;
            }
        }

        public void OnNextVehicle()
        {
            if (VehicleSelectionManager.Instance != null)
            {
                VehicleSelectionManager.Instance.SelectNext();
                if (AudioManager.Instance != null) AudioManager.Instance.PlayClick();
            }
        }

        public void OnPreviousVehicle()
        {
            if (VehicleSelectionManager.Instance != null)
            {
                VehicleSelectionManager.Instance.SelectPrevious();
                if (AudioManager.Instance != null) AudioManager.Instance.PlayClick();
            }
        }

        public void OnUnlockClicked()
        {
            if (VehicleSelectionManager.Instance != null && VehicleSelectionManager.Instance.TryUnlockCurrent())
            {
                if (AudioManager.Instance != null) AudioManager.Instance.PlayVictory();
            }
        }

        public void OnEquipClicked()
        {
            if (VehicleSelectionManager.Instance != null)
            {
                VehicleSelectionManager.Instance.EquipCurrent();
                if (AudioManager.Instance != null) AudioManager.Instance.PlayClick();
            }
        }

        public void OnUpgradeSpeed()
        {
            if (VehicleSelectionManager.Instance != null && VehicleSelectionManager.Instance.TryUpgradeStat("Speed"))
            {
                if (AudioManager.Instance != null) AudioManager.Instance.PlayVictory();
            }
        }

        public void OnUpgradeAccel()
        {
            if (VehicleSelectionManager.Instance != null && VehicleSelectionManager.Instance.TryUpgradeStat("Accel"))
            {
                if (AudioManager.Instance != null) AudioManager.Instance.PlayVictory();
            }
        }

        public void OnUpgradeHandling()
        {
            if (VehicleSelectionManager.Instance != null && VehicleSelectionManager.Instance.TryUpgradeStat("Handling"))
            {
                if (AudioManager.Instance != null) AudioManager.Instance.PlayVictory();
            }
        }

        public void OnBackClicked()
        {
            if (GameManager.Instance != null)
            {
                GameManager.Instance.ReturnToMainMenu();
            }
        }
    }
}
