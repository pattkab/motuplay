using System;
using System.Collections.Generic;
using UnityEngine;
using TinyWheels.Core;

namespace TinyWheels.Vehicles
{
    [CreateAssetMenu(fileName = "VehicleData", menuName = "TinyWheels/VehicleData")]
    public class VehicleData : ScriptableObject
    {
        public VehicleId vehicleId;
        public string displayName;
        [TextArea] public string description;
        public int unlockCost;
        public bool isUnlockedByDefault;

        [Header("Base Stats (1-10 Scale)")]
        [Range(1f, 10f)] public float baseSpeed = 5f;
        [Range(1f, 10f)] public float baseAcceleration = 5f;
        [Range(1f, 10f)] public float baseHandling = 5f;
        [Range(1, 5)] public int baseHealth = 3;

        [Header("Visuals")]
        public Color primaryColor = Color.yellow;
        public List<Color> availableColors = new List<Color>();

        public float GetSpeed(int upgradeLevel)
        {
            // Level 1-5 gives +8% speed per level
            return 12f + (baseSpeed * 1.2f) + ((upgradeLevel - 1) * 1.5f);
        }

        public float GetAcceleration(int upgradeLevel)
        {
            return 8f + (baseAcceleration * 1.0f) + ((upgradeLevel - 1) * 1.2f);
        }

        public float GetLaneChangeSpeed(int upgradeLevel)
        {
            return 9f + (baseHandling * 0.8f) + ((upgradeLevel - 1) * 1.0f);
        }

        public int GetMaxHealth(int upgradeLevel)
        {
            return baseHealth + ((upgradeLevel >= 3) ? 1 : 0);
        }
    }
}
