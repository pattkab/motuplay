using System;
using UnityEngine;
using TinyWheels.Core;
using TinyWheels.Vehicles;

namespace TinyWheels.Gameplay.Modes
{
    public class EndlessDashMode : MonoBehaviour, IGameMode
    {
        private float distanceTraveled = 0f;
        private int coinsCollected = 0;
        private bool isRunning = false;
        private bool isFailed = false;

        public bool IsComplete => false; // Endless until crash
        public bool IsFailed => isFailed;
        public int CurrentScore => (int)distanceTraveled + (coinsCollected * 10);
        public int StarsEarned => (CurrentScore >= 1000) ? 3 : ((CurrentScore >= 500) ? 2 : 1);
        public string ObjectiveDescription => $"Distance: {Mathf.FloorToInt(distanceTraveled)}m | Score: {CurrentScore}";

        public event Action<bool, int, int> OnModeFinished;

        public void StartMode()
        {
            distanceTraveled = 0f;
            coinsCollected = 0;
            isRunning = true;
            isFailed = false;

            if (PlayerVehicleController.Instance != null)
            {
                PlayerVehicleController.Instance.OnCrash += HandlePlayerCrash;
            }
        }

        public void UpdateMode(float dt)
        {
            if (!isRunning) return;

            if (PlayerVehicleController.Instance != null)
            {
                distanceTraveled += PlayerVehicleController.Instance.CurrentSpeed * dt;
            }
        }

        public void RegisterCoin()
        {
            coinsCollected++;
        }

        private void HandlePlayerCrash()
        {
            if (!isRunning) return;
            isRunning = false;
            isFailed = true;

            int finalScore = CurrentScore;
            // Check & update high score
            if (SaveManager.Instance != null && SaveManager.Instance.Data != null)
            {
                if (finalScore > SaveManager.Instance.Data.endlessHighScore)
                {
                    SaveManager.Instance.Data.endlessHighScore = finalScore;
                    SaveManager.Instance.Save();
                }
            }

            int coinBonus = Mathf.Max(10, coinsCollected + (int)(distanceTraveled * 0.05f));
            OnModeFinished?.Invoke(false, StarsEarned, coinBonus);
        }

        public void EndMode()
        {
            isRunning = false;
            if (PlayerVehicleController.Instance != null)
            {
                PlayerVehicleController.Instance.OnCrash -= HandlePlayerCrash;
            }
        }
    }
}
