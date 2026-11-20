using System;
using System.Collections.Generic;
using UnityEngine;
using TinyWheels.Core;

namespace TinyWheels.Vehicles
{
    public class VehicleSelectionManager : MonoBehaviour
    {
        public static VehicleSelectionManager Instance { get; private set; }

        [SerializeField] private List<VehicleData> vehicleCatalog = new List<VehicleData>();
        [SerializeField] private Transform vehicleDisplayPivot;

        private int currentIndex = 0;
        private GameObject currentDisplayModel;

        public event Action<VehicleData, bool, VehicleUpgradeData> OnVehicleInspected;

        public VehicleData CurrentVehicleData => (vehicleCatalog != null && currentIndex >= 0 && currentIndex < vehicleCatalog.Count) ? vehicleCatalog[currentIndex] : null;

        private void Awake()
        {
            if (Instance != null)
            {
                Destroy(gameObject);
                return;
            }
            Instance = this;
            EnsureCatalogInitialized();
        }

        private void EnsureCatalogInitialized()
        {
            if (vehicleCatalog == null || vehicleCatalog.Count == 0)
            {
                vehicleCatalog = new List<VehicleData>();
                // Initialize default catalog definitions
                foreach (VehicleId vId in Enum.GetValues(typeof(VehicleId)))
                {
                    var data = ScriptableObject.CreateInstance<VehicleData>();
                    data.vehicleId = vId;
                    data.displayName = FormatVehicleName(vId);
                    data.isUnlockedByDefault = (vId == VehicleId.SchoolBus);
                    data.unlockCost = GetDefaultUnlockCost(vId);
                    AssignDefaultStats(data, vId);
                    vehicleCatalog.Add(data);
                }
            }
        }

        private string FormatVehicleName(VehicleId id)
        {
            switch (id)
            {
                case VehicleId.SchoolBus: return "Sunny School Bus";
                case VehicleId.MiniSportsCar: return "Turbo Sports Car";
                case VehicleId.PoliceCar: return "Cruiser 99";
                case VehicleId.FireTruck: return "Rescue Engine";
                case VehicleId.MonsterTruck: return "Big Wheeler";
                case VehicleId.Motorbike: return "Speedy Scooter";
                case VehicleId.TukTuk: return "City Tuk-Tuk";
                case VehicleId.CityTaxi: return "Metro Cab";
                case VehicleId.IceCreamTruck: return "Sweet Treats Van";
                case VehicleId.ElectricCar: return "Volt GT";
                default: return id.ToString();
            }
        }

        private int GetDefaultUnlockCost(VehicleId id)
        {
            switch (id)
            {
                case VehicleId.SchoolBus: return 0;
                case VehicleId.CityTaxi: return 250;
                case VehicleId.Motorbike: return 400;
                case VehicleId.TukTuk: return 500;
                case VehicleId.MiniSportsCar: return 750;
                case VehicleId.IceCreamTruck: return 900;
                case VehicleId.PoliceCar: return 1200;
                case VehicleId.FireTruck: return 1500;
                case VehicleId.MonsterTruck: return 2000;
                case VehicleId.ElectricCar: return 2500;
                default: return 500;
            }
        }

        private void AssignDefaultStats(VehicleData data, VehicleId id)
        {
            switch (id)
            {
                case VehicleId.SchoolBus:
                    data.baseSpeed = 5f; data.baseAcceleration = 4f; data.baseHandling = 5f; data.baseHealth = 4;
                    data.primaryColor = new Color(0.98f, 0.78f, 0.1f);
                    break;
                case VehicleId.MiniSportsCar:
                    data.baseSpeed = 8.5f; data.baseAcceleration = 8f; data.baseHandling = 7.5f; data.baseHealth = 2;
                    data.primaryColor = new Color(0.92f, 0.18f, 0.18f);
                    break;
                case VehicleId.PoliceCar:
                    data.baseSpeed = 7.5f; data.baseAcceleration = 7f; data.baseHandling = 7f; data.baseHealth = 3;
                    data.primaryColor = new Color(0.12f, 0.18f, 0.35f);
                    break;
                case VehicleId.FireTruck:
                    data.baseSpeed = 5.5f; data.baseAcceleration = 4.5f; data.baseHandling = 4.5f; data.baseHealth = 5;
                    data.primaryColor = new Color(0.85f, 0.12f, 0.12f);
                    break;
                case VehicleId.MonsterTruck:
                    data.baseSpeed = 6.5f; data.baseAcceleration = 6f; data.baseHandling = 6f; data.baseHealth = 5;
                    data.primaryColor = new Color(0.18f, 0.72f, 0.22f);
                    break;
                case VehicleId.Motorbike:
                    data.baseSpeed = 7f; data.baseAcceleration = 8.5f; data.baseHandling = 9f; data.baseHealth = 1;
                    data.primaryColor = new Color(0.95f, 0.45f, 0.1f);
                    break;
                case VehicleId.TukTuk:
                    data.baseSpeed = 4.5f; data.baseAcceleration = 6f; data.baseHandling = 8f; data.baseHealth = 2;
                    data.primaryColor = new Color(0.15f, 0.65f, 0.75f);
                    break;
                case VehicleId.CityTaxi:
                    data.baseSpeed = 6.5f; data.baseAcceleration = 6.5f; data.baseHandling = 6.5f; data.baseHealth = 3;
                    data.primaryColor = new Color(0.96f, 0.76f, 0.12f);
                    break;
                case VehicleId.IceCreamTruck:
                    data.baseSpeed = 5f; data.baseAcceleration = 4.5f; data.baseHandling = 5f; data.baseHealth = 4;
                    data.primaryColor = new Color(0.95f, 0.85f, 0.95f);
                    break;
                case VehicleId.ElectricCar:
                    data.baseSpeed = 9f; data.baseAcceleration = 9.5f; data.baseHandling = 8.5f; data.baseHealth = 3;
                    data.primaryColor = new Color(0.15f, 0.85f, 0.95f);
                    break;
            }
        }

        public VehicleData GetVehicleData(VehicleId id)
        {
            EnsureCatalogInitialized();
            return vehicleCatalog.Find(v => v.vehicleId == id);
        }

        public void SelectNext()
        {
            currentIndex = (currentIndex + 1) % vehicleCatalog.Count;
            RefreshInspection();
        }

        public void SelectPrevious()
        {
            currentIndex = (currentIndex - 1 + vehicleCatalog.Count) % vehicleCatalog.Count;
            RefreshInspection();
        }

        public void RefreshInspection()
        {
            var data = CurrentVehicleData;
            if (data == null) return;

            bool isUnlocked = SaveManager.Instance != null && SaveManager.Instance.IsVehicleUnlocked(data.vehicleId);
            var upgrade = SaveManager.Instance != null ? SaveManager.Instance.GetUpgradeData(data.vehicleId) : new VehicleUpgradeData();

            OnVehicleInspected?.Invoke(data, isUnlocked, upgrade);
        }

        public bool TryUnlockCurrent()
        {
            var data = CurrentVehicleData;
            if (data == null) return false;

            if (CurrencyManager.Instance != null && CurrencyManager.Instance.SpendCoins(data.unlockCost))
            {
                SaveManager.Instance.UnlockVehicle(data.vehicleId);
                RefreshInspection();
                return true;
            }
            return false;
        }

        public void EquipCurrent()
        {
            var data = CurrentVehicleData;
            if (data == null) return;

            if (SaveManager.Instance != null && SaveManager.Instance.IsVehicleUnlocked(data.vehicleId))
            {
                SaveManager.Instance.Data.currentVehicle = data.vehicleId;
                SaveManager.Instance.Save();
                RefreshInspection();
            }
        }

        public bool TryUpgradeStat(string statType)
        {
            var data = CurrentVehicleData;
            if (data == null) return false;

            var upgrade = SaveManager.Instance.GetUpgradeData(data.vehicleId);
            int currentLevel = (statType == "Speed") ? upgrade.speedLevel : (statType == "Accel" ? upgrade.accelLevel : upgrade.handlingLevel);

            if (currentLevel >= 5) return false; // Max level

            int upgradeCost = 150 * currentLevel;
            if (CurrencyManager.Instance != null && CurrencyManager.Instance.SpendCoins(upgradeCost))
            {
                if (statType == "Speed") upgrade.speedLevel++;
                else if (statType == "Accel") upgrade.accelLevel++;
                else upgrade.handlingLevel++;

                SaveManager.Instance.Save();
                RefreshInspection();
                return true;
            }
            return false;
        }
    }
}
