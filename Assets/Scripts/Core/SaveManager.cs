using System;
using System.Collections.Generic;
using UnityEngine;

namespace TinyWheels.Core
{
    [Serializable]
    public class PlayerSaveData
    {
        public int coins = 100;
        public int starsTotal = 0;
        public VehicleId currentVehicle = VehicleId.SchoolBus;
        public List<string> unlockedVehicles = new List<string>() { VehicleId.SchoolBus.ToString() };
        public List<VehicleUpgradeData> vehicleUpgrades = new List<VehicleUpgradeData>();
        public List<LevelScoreData> levelScores = new List<LevelScoreData>();
        public int endlessHighScore = 0;
        public bool hasRemovedAds = false;
        public float musicVolume = 0.8f;
        public float sfxVolume = 1.0f;
        public bool screenShakeEnabled = true;
        public ControlType controlType = ControlType.Swipe;
        public int lastDailyRewardDay = -1;
        public int dailyStreak = 0;
    }

    [Serializable]
    public class VehicleUpgradeData
    {
        public string vehicleId;
        public int speedLevel = 1;
        public int accelLevel = 1;
        public int handlingLevel = 1;
        public int colorIndex = 0;
    }

    [Serializable]
    public class LevelScoreData
    {
        public string levelKey; // e.g. "HappyCity_1"
        public int starsEarned = 0;
        public int highScore = 0;
        public bool completed = false;
    }

    public class SaveManager : MonoBehaviour
    {
        private const string SAVE_KEY = "TinyWheels_SaveData_v1";
        public static SaveManager Instance { get; private set; }

        public PlayerSaveData Data { get; private set; }

        private void Awake()
        {
            if (Instance != null && Instance != deathInstance)
            {
                Destroy(gameObject);
                return;
            }
            Instance = this;
            DontDestroyOnLoad(gameObject);
            Load();
        }

        private static SaveManager deathInstance = null;

        public void Load()
        {
            if (PlayerPrefs.HasKey(SAVE_KEY))
            {
                try
                {
                    string json = PlayerPrefs.GetString(SAVE_KEY);
                    Data = JsonUtility.FromJson<PlayerSaveData>(json);
                }
                catch (Exception e)
                {
                    Debug.LogWarning("[SaveManager] Error loading save data: " + e.Message + ". Creating fresh save.");
                    Data = new PlayerSaveData();
                }
            }
            else
            {
                Data = new PlayerSaveData();
                Save();
            }

            if (Data.unlockedVehicles == null || Data.unlockedVehicles.Count == 0)
            {
                Data.unlockedVehicles = new List<string> { VehicleId.SchoolBus.ToString() };
            }
        }

        public void Save()
        {
            if (Data == null) Data = new PlayerSaveData();
            string json = JsonUtility.ToJson(Data);
            PlayerPrefs.SetString(SAVE_KEY, json);
            PlayerPrefs.Save();
        }

        public bool IsVehicleUnlocked(VehicleId id)
        {
            return Data.unlockedVehicles.Contains(id.ToString());
        }

        public void UnlockVehicle(VehicleId id)
        {
            if (!IsVehicleUnlocked(id))
            {
                Data.unlockedVehicles.Add(id.ToString());
                Save();
            }
        }

        public VehicleUpgradeData GetUpgradeData(VehicleId id)
        {
            string key = id.ToString();
            var found = Data.vehicleUpgrades.Find(u => u.vehicleId == key);
            if (found == null)
            {
                found = new VehicleUpgradeData { vehicleId = key };
                Data.vehicleUpgrades.Add(found);
            }
            return found;
        }

        public LevelScoreData GetLevelScore(string levelKey)
        {
            var found = Data.levelScores.Find(l => l.levelKey == levelKey);
            if (found == null)
            {
                found = new LevelScoreData { levelKey = levelKey, starsEarned = 0, completed = false };
                Data.levelScores.Add(found);
            }
            return found;
        }

        public void RecordLevelCompletion(string levelKey, int stars, int score)
        {
            var level = GetLevelScore(levelKey);
            level.completed = true;
            if (stars > level.starsEarned) level.starsEarned = stars;
            if (score > level.highScore) level.highScore = score;

            // Recalculate total stars
            int total = 0;
            foreach (var l in Data.levelScores)
            {
                total += l.starsEarned;
            }
            Data.starsTotal = total;
            Save();
        }
    }
}
