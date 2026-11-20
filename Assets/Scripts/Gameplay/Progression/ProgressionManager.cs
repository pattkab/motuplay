using System;
using System.Collections.Generic;
using UnityEngine;
using TinyWheels.Core;

namespace TinyWheels.Gameplay.Progression
{
    public class ProgressionManager : MonoBehaviour
    {
        public static ProgressionManager Instance { get; private set; }

        private readonly List<MissionData> allMissions = new List<MissionData>();

        public List<MissionData> AllMissions => allMissions;

        private void Awake()
        {
            if (Instance != null)
            {
                Destroy(gameObject);
                return;
            }
            Instance = this;
            Build30Missions();
        }

        private void Build30Missions()
        {
            allMissions.Clear();

            // 10 Missions for World 1: Happy City
            for (int i = 1; i <= 10; i++)
            {
                GameModeType mode = (i % 3 == 1) ? GameModeType.SchoolBusAdventure : (i % 3 == 2 ? GameModeType.EndlessCityDash : GameModeType.MiniRacingChampionship);
                MissionType mType = (mode == GameModeType.SchoolBusAdventure) ? MissionType.ReachBusStops : (mode == GameModeType.EndlessCityDash ? MissionType.CollectCoins : MissionType.WinRaceTop3);
                int target = (mType == MissionType.ReachBusStops) ? (2 + (i / 3)) : ((mType == MissionType.CollectCoins) ? (20 + i * 5) : 3);

                allMissions.Add(new MissionData
                {
                    missionId = $"HappyCity_{i}",
                    title = $"City Mission {i}",
                    description = GetMissionDesc(mType, target),
                    world = WorldType.HappyCity,
                    mode = mode,
                    type = mType,
                    targetAmount = target,
                    rewardCoins = 40 + (i * 10),
                    starRequirement = (i - 1) * 2
                });
            }

            // 10 Missions for World 2: Sunny Beach
            for (int i = 1; i <= 10; i++)
            {
                GameModeType mode = (i % 3 == 1) ? GameModeType.EndlessCityDash : (i % 3 == 2 ? GameModeType.MiniRacingChampionship : GameModeType.SchoolBusAdventure);
                MissionType mType = (mode == GameModeType.SchoolBusAdventure) ? MissionType.ReachBusStops : (mode == GameModeType.EndlessCityDash ? MissionType.SurviveDistance : MissionType.WinRaceTop3);
                int target = (mType == MissionType.SurviveDistance) ? (200 + i * 50) : ((mType == MissionType.ReachBusStops) ? 3 : 2);

                allMissions.Add(new MissionData
                {
                    missionId = $"SunnyBeach_{i}",
                    title = $"Beach Cruise {i}",
                    description = GetMissionDesc(mType, target),
                    world = WorldType.SunnyBeach,
                    mode = mode,
                    type = mType,
                    targetAmount = target,
                    rewardCoins = 60 + (i * 12),
                    starRequirement = 15 + (i - 1) * 2
                });
            }

            // 10 Missions for World 3: Mountain Adventure
            for (int i = 1; i <= 10; i++)
            {
                GameModeType mode = (i % 3 == 1) ? GameModeType.MiniRacingChampionship : (i % 3 == 2 ? GameModeType.SchoolBusAdventure : GameModeType.EndlessCityDash);
                MissionType mType = (mode == GameModeType.MiniRacingChampionship) ? MissionType.WinRaceTop3 : (mode == GameModeType.SchoolBusAdventure ? MissionType.FinishNoCollisions : MissionType.CollectCoins);
                int target = (mType == MissionType.CollectCoins) ? (40 + i * 8) : 1;

                allMissions.Add(new MissionData
                {
                    missionId = $"Mountain_{i}",
                    title = $"Mountain Run {i}",
                    description = GetMissionDesc(mType, target),
                    world = WorldType.MountainAdventure,
                    mode = mode,
                    type = mType,
                    targetAmount = target,
                    rewardCoins = 80 + (i * 15),
                    starRequirement = 35 + (i - 1) * 2
                });
            }
        }

        private string GetMissionDesc(MissionType type, int target)
        {
            switch (type)
            {
                case MissionType.CollectCoins: return $"Collect {target} coins during the run";
                case MissionType.ReachBusStops: return $"Pick up passengers at {target} school stops";
                case MissionType.SurviveDistance: return $"Drive {target} meters safely without crashing";
                case MissionType.WinRaceTop3: return $"Finish in the Top {target} of the championship";
                case MissionType.FinishNoCollisions: return "Complete the course with zero obstacle collisions";
                default: return "Complete the course";
            }
        }

        public bool IsWorldUnlocked(WorldType world)
        {
            int totalStars = SaveManager.Instance != null && SaveManager.Instance.Data != null ? SaveManager.Instance.Data.starsTotal : 0;
            switch (world)
            {
                case WorldType.HappyCity: return true; // Always unlocked
                case WorldType.SunnyBeach: return totalStars >= 15;
                case WorldType.MountainAdventure: return totalStars >= 35;
                default: return true;
            }
        }

        public MissionData GetDailyChallenge()
        {
            int dayOfYear = DateTime.UtcNow.DayOfYear;
            int idx = dayOfYear % allMissions.Count;
            return allMissions[idx];
        }
    }
}
