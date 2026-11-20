using System;
using UnityEngine;
using TinyWheels.Gameplay;
using TinyWheels.Gameplay.Modes;
using TinyWheels.Vehicles;

namespace TinyWheels.Core
{
    public class LevelManager : MonoBehaviour
    {
        public static LevelManager Instance { get; private set; }

        [SerializeField] private RoadSegmentGenerator roadGenerator;
        [SerializeField] private Transform playerSpawnPoint;

        private IGameMode currentMode;
        private GameObject activePlayerObj;

        public IGameMode CurrentMode => currentMode;

        private void Awake()
        {
            Instance = this;
        }

        public void StartLevel(WorldType world, GameModeType modeType, VehicleId vehicleId)
        {
            // Clean up previous mode & vehicle
            if (currentMode != null)
            {
                currentMode.EndMode();
                if (currentMode is MonoBehaviour mb) Destroy(mb);
            }

            if (activePlayerObj != null)
            {
                Destroy(activePlayerObj);
            }

            // 1. Initialize Road Generator
            bool isSchoolBus = (modeType == GameModeType.SchoolBusAdventure);
            if (roadGenerator == null)
            {
                roadGenerator = FindFirstObjectByType<RoadSegmentGenerator>();
                if (roadGenerator == null)
                {
                    GameObject rgObj = new GameObject("RoadGenerator");
                    roadGenerator = rgObj.AddComponent<RoadSegmentGenerator>();
                }
            }
            roadGenerator.Initialize(world, isSchoolBus);

            // 2. Spawn Player Vehicle Model
            activePlayerObj = Procedural.VehicleMeshBuilder.CreateVehicleModel(vehicleId);
            activePlayerObj.name = "PlayerVehicle";
            activePlayerObj.tag = "Player";
            activePlayerObj.transform.position = (playerSpawnPoint != null) ? playerSpawnPoint.position : new Vector3(0f, 0.2f, 0f);

            var charController = activePlayerObj.AddComponent<CharacterController>();
            charController.center = new Vector3(0f, 0.8f, 0f);
            charController.radius = 0.9f;
            charController.height = 1.6f;

            var playerComp = activePlayerObj.AddComponent<PlayerVehicleController>();
            var vehicleData = VehicleSelectionManager.Instance != null ? VehicleSelectionManager.Instance.GetVehicleData(vehicleId) : null;
            var upgrade = SaveManager.Instance != null ? SaveManager.Instance.GetUpgradeData(vehicleId) : new VehicleUpgradeData();
            playerComp.Initialize(vehicleData, upgrade.speedLevel, upgrade.accelLevel, upgrade.handlingLevel);

            roadGenerator.SetPlayer(activePlayerObj.transform);

            // 3. Attach & Start Game Mode
            switch (modeType)
            {
                case GameModeType.SchoolBusAdventure:
                    currentMode = gameObject.AddComponent<SchoolBusMode>();
                    break;
                case GameModeType.EndlessCityDash:
                    currentMode = gameObject.AddComponent<EndlessDashMode>();
                    break;
                case GameModeType.MiniRacingChampionship:
                    currentMode = gameObject.AddComponent<MiniRacingMode>();
                    break;
            }

            currentMode.StartMode();
        }

        private void Update()
        {
            if (currentMode != null && GameManager.Instance != null && GameManager.Instance.CurrentState == GameState.Playing)
            {
                currentMode.UpdateMode(Time.deltaTime);
            }
        }
    }
}
