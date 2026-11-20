using System;
using UnityEngine;
using TinyWheels.Core;
using TinyWheels.Gameplay.Collectibles;

namespace TinyWheels.Gameplay.Modes
{
    public class SchoolBusMode : MonoBehaviour, IGameMode
    {
        [SerializeField] private int targetBusStops = 3;
        [SerializeField] private float timeLimit = 60f;

        private int stopsReached = 0;
        private float timeRemaining = 0f;
        private int collisionCount = 0;
        private bool isRunning = false;
        private bool isComplete = false;
        private bool isFailed = false;

        public bool IsComplete => isComplete;
        public bool IsFailed => isFailed;
        public int CurrentScore => stopsReached * 500 + (int)(timeRemaining * 10);
        public int StarsEarned { get; private set; }
        public string ObjectiveDescription => $"School Stops: {stopsReached}/{targetBusStops} | Time: {Mathf.CeilToInt(timeRemaining)}s";

        public event Action<bool, int, int> OnModeFinished;

        public void StartMode()
        {
            stopsReached = 0;
            collisionCount = 0;
            timeRemaining = timeLimit;
            isRunning = true;
            isComplete = false;
            isFailed = false;
            StarsEarned = 0;

            BusStopZone.OnPassengerPickedUp += HandlePassengerPickedUp;
        }

        public void RegisterCollision()
        {
            collisionCount++;
        }

        private void HandlePassengerPickedUp()
        {
            if (!isRunning) return;

            stopsReached++;
            if (stopsReached >= targetBusStops)
            {
                CompleteMode(true);
            }
        }

        public void UpdateMode(float dt)
        {
            if (!isRunning) return;

            timeRemaining -= dt;
            if (timeRemaining <= 0f)
            {
                timeRemaining = 0f;
                // If reached at least 1 stop, partial success or timeout
                if (stopsReached >= targetBusStops)
                {
                    CompleteMode(true);
                }
                else
                {
                    CompleteMode(false);
                }
            }
        }

        public void EndMode()
        {
            isRunning = false;
            BusStopZone.OnPassengerPickedUp -= HandlePassengerPickedUp;
        }

        private void CompleteMode(bool success)
        {
            if (!isRunning) return;
            isRunning = false;
            BusStopZone.OnPassengerPickedUp -= HandlePassengerPickedUp;

            if (success)
            {
                isComplete = true;
                // Star calculation:
                // 1 Star: Reaching all stops
                // 2 Stars: Reaching all stops + time remaining > 15s
                // 3 Stars: Reaching all stops + zero collisions + time remaining > 15s
                StarsEarned = 1;
                if (timeRemaining > 15f) StarsEarned++;
                if (collisionCount == 0 && timeRemaining > 10f) StarsEarned++;

                int coinReward = 50 + (StarsEarned * 25);
                OnModeFinished?.Invoke(true, StarsEarned, coinReward);
            }
            else
            {
                isFailed = true;
                StarsEarned = 0;
                OnModeFinished?.Invoke(false, 0, 10);
            }
        }
    }
}
