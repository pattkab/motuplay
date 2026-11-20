using System;
using System.Collections.Generic;
using UnityEngine;
using TinyWheels.Core;
using TinyWheels.Vehicles;
using TinyWheels.Procedural;

namespace TinyWheels.Gameplay.Modes
{
    public class MiniRacingMode : MonoBehaviour, IGameMode
    {
        [SerializeField] private float raceDistance = 450f;
        [SerializeField] private int opponentCount = 3;

        private readonly List<AIVehicleController> opponents = new List<AIVehicleController>();
        private bool isRacing = false;
        private bool isComplete = false;
        private bool isFailed = false;
        private int currentPosition = 1;

        public bool IsComplete => isComplete;
        public bool IsFailed => isFailed;
        public int CurrentScore => (4 - currentPosition) * 1000;
        public int StarsEarned => (currentPosition == 1) ? 3 : ((currentPosition <= 3) ? 2 : 1);
        public string ObjectiveDescription => $"Race Position: {GetPositionString(currentPosition)} | Goal: {Mathf.Max(0, (int)(raceDistance - GetPlayerZ()))}m";

        public event Action<bool, int, int> OnModeFinished;

        public void StartMode()
        {
            isRacing = true;
            isComplete = false;
            isFailed = false;
            opponents.Clear();

            // Spawn AI Opponents with different stylized vehicles!
            VehicleId[] aiVehicles = { VehicleId.MiniSportsCar, VehicleId.PoliceCar, VehicleId.ElectricCar, VehicleId.CityTaxi };
            int[] startingLanes = { -1, 1, 0 };

            for (int i = 0; i < opponentCount; i++)
            {
                VehicleId vId = aiVehicles[i % aiVehicles.Length];
                GameObject aiObj = VehicleMeshBuilder.CreateVehicleModel(vId, transform);
                aiObj.name = "AI_Opponent_" + i;
                float startZ = (i * 4f) + 5f;
                aiObj.transform.position = new Vector3(startingLanes[i % 3] * 2.6f, 0f, startZ);

                var aiComp = aiObj.AddComponent<AIVehicleController>();
                aiComp.Initialize(startingLanes[i % 3], 0.95f + (i * 0.05f));
                opponents.Add(aiComp);
            }
        }

        public void UpdateMode(float dt)
        {
            if (!isRacing) return;

            float playerZ = GetPlayerZ();

            // Calculate current race position
            int pos = 1;
            foreach (var ai in opponents)
            {
                if (ai != null && ai.transform.position.z > playerZ)
                {
                    pos++;
                }
            }
            currentPosition = pos;

            // Check if player passed finish line
            if (playerZ >= raceDistance)
            {
                FinishRace();
            }
        }

        private float GetPlayerZ()
        {
            return PlayerVehicleController.Instance != null ? PlayerVehicleController.Instance.transform.position.z : 0f;
        }

        private string GetPositionString(int pos)
        {
            switch (pos)
            {
                case 1: return "1st 🏆";
                case 2: return "2nd 🥈";
                case 3: return "3rd 🥉";
                default: return $"{pos}th";
            }
        }

        private void FinishRace()
        {
            if (!isRacing) return;
            isRacing = false;
            isComplete = (currentPosition <= 3);
            isFailed = (currentPosition > 3);

            foreach (var ai in opponents)
            {
                if (ai != null) ai.StopRacing();
            }

            int reward = (currentPosition == 1) ? 150 : (currentPosition <= 3 ? 80 : 30);
            OnModeFinished?.Invoke(isComplete, StarsEarned, reward);
        }

        public void EndMode()
        {
            isRacing = false;
            foreach (var ai in opponents)
            {
                if (ai != null) Destroy(ai.gameObject);
            }
            opponents.Clear();
        }
    }
}
