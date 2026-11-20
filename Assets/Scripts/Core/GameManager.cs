using System;
using System.Collections;
using UnityEngine;
using TinyWheels.Vehicles;
using TinyWheels.Gameplay.Modes;
using TinyWheels.UI;

namespace TinyWheels.Core
{
    public class GameManager : MonoBehaviour
    {
        public static GameManager Instance { get; private set; }

        [Header("State")]
        [SerializeField] private GameState currentState = GameState.Boot;
        public GameState CurrentState => currentState;

        [Header("Current Run Context")]
        public WorldType SelectedWorld = WorldType.HappyCity;
        public GameModeType SelectedMode = GameModeType.SchoolBusAdventure;
        public string CurrentLevelKey = "HappyCity_1";

        [Header("Camera")]
        [SerializeField] private Camera mainCamera;
        [SerializeField] private Vector3 cameraOffset = new Vector3(0f, 4.2f, -6.8f);
        [SerializeField] private float cameraPitch = 18f;
        [SerializeField] private float cameraFollowSharpness = 12f;

        private Vector3 screenShakeOffset = Vector3.zero;
        private float shakeDuration = 0f;
        private float shakeMagnitude = 0.2f;

        public event Action<GameState> OnStateChanged;

        private void Awake()
        {
            if (Instance != null)
            {
                Destroy(gameObject);
                return;
            }
            Instance = this;
            DontDestroyOnLoad(gameObject);

            if (mainCamera == null) mainCamera = Camera.main;
        }

        private void Start()
        {
            SetState(GameState.MainMenu);
        }

        public void SetState(GameState newState)
        {
            currentState = newState;
            Debug.Log($"[GameManager] Transitioned to: {newState}");

            if (newState == GameState.Paused)
            {
                Time.timeScale = 0f;
            }
            else
            {
                Time.timeScale = 1f;
            }

            OnStateChanged?.Invoke(newState);
        }

        public void StartGame(WorldType world, GameModeType mode)
        {
            SelectedWorld = world;
            SelectedMode = mode;
            VehicleId vehicle = SaveManager.Instance != null ? SaveManager.Instance.Data.currentVehicle : VehicleId.SchoolBus;

            if (LevelManager.Instance != null)
            {
                LevelManager.Instance.StartLevel(world, mode, vehicle);
            }

            SetState(GameState.Playing);

            // Hook mode finished event
            if (LevelManager.Instance != null && LevelManager.Instance.CurrentMode != null)
            {
                LevelManager.Instance.CurrentMode.OnModeFinished += HandleModeFinished;
            }

            if (PlayerVehicleController.Instance != null)
            {
                PlayerVehicleController.Instance.OnCrash += HandlePlayerCrash;
            }
        }

        public void QuickPlay()
        {
            // Rapid start in < 5 seconds!
            StartGame(WorldType.HappyCity, GameModeType.SchoolBusAdventure);
        }

        public void PauseGame()
        {
            if (currentState == GameState.Playing)
            {
                SetState(GameState.Paused);
            }
        }

        public void ResumeGame()
        {
            if (currentState == GameState.Paused)
            {
                SetState(GameState.Playing);
            }
        }

        public void RestartLevel()
        {
            StartGame(SelectedWorld, SelectedMode);
        }

        public void ReturnToMainMenu()
        {
            SetState(GameState.MainMenu);
        }

        private void HandleModeFinished(bool success, int stars, int coins)
        {
            if (LevelManager.Instance != null && LevelManager.Instance.CurrentMode != null)
            {
                LevelManager.Instance.CurrentMode.OnModeFinished -= HandleModeFinished;
            }

            if (success)
            {
                if (SaveManager.Instance != null)
                {
                    SaveManager.Instance.RecordLevelCompletion(CurrentLevelKey, stars, LevelManager.Instance.CurrentMode.CurrentScore);
                }
                if (CurrencyManager.Instance != null)
                {
                    CurrencyManager.Instance.AddCoins(coins);
                }
                if (AudioManager.Instance != null)
                {
                    AudioManager.Instance.PlayVictory();
                }
                SetState(GameState.MissionComplete);
            }
            else
            {
                SetState(GameState.GameOver);
            }
        }

        private void HandlePlayerCrash()
        {
            TriggerScreenShake(0.35f, 0.4f);
            SetState(GameState.GameOver);
        }

        public void TriggerScreenShake(float duration = 0.25f, float magnitude = 0.25f)
        {
            if (SaveManager.Instance != null && !SaveManager.Instance.Data.screenShakeEnabled)
            {
                return; // Disabled in user settings
            }
            shakeDuration = duration;
            shakeMagnitude = magnitude;
        }

        private void LateUpdate()
        {
            if (mainCamera == null)
            {
                mainCamera = Camera.main;
                if (mainCamera == null) return;
            }

            // Follow active player vehicle
            if (PlayerVehicleController.Instance != null && currentState == GameState.Playing)
            {
                Vector3 targetPos = PlayerVehicleController.Instance.transform.position + cameraOffset;
                // Update screen shake if active
                if (shakeDuration > 0f)
                {
                    shakeDuration -= Time.unscaledDeltaTime;
                    screenShakeOffset = UnityEngine.Random.insideUnitSphere * shakeMagnitude;
                }
                else
                {
                    screenShakeOffset = Vector3.zero;
                }

                targetPos += screenShakeOffset;
                mainCamera.transform.position = Vector3.Lerp(mainCamera.transform.position, targetPos, Time.deltaTime * cameraFollowSharpness);
                mainCamera.transform.rotation = Quaternion.Euler(cameraPitch, 0f, 0f);
            }
            else if (currentState == GameState.MainMenu || currentState == GameState.Garage)
            {
                // Smooth garage / menu camera framing
                mainCamera.transform.position = Vector3.Lerp(mainCamera.transform.position, new Vector3(0f, 2.5f, -5.5f), Time.deltaTime * 5f);
                mainCamera.transform.rotation = Quaternion.Euler(15f, 0f, 0f);
            }
        }
    }
}
