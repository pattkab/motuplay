using System;
using UnityEngine;
using TinyWheels.Core;

namespace TinyWheels.Gameplay.Progression
{
    public enum MissionType
    {
        CollectCoins,
        ReachBusStops,
        SurviveDistance,
        WinRaceTop3,
        FinishNoCollisions
    }

    [Serializable]
    public class MissionData
    {
        public string missionId;
        public string title;
        public string description;
        public WorldType world;
        public GameModeType mode;
        public MissionType type;
        public int targetAmount;
        public int rewardCoins;
        public int starRequirement;
    }
}
