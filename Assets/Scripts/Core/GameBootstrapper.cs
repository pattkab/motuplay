using UnityEngine;
using UnityEngine.UI;
using UnityEngine.EventSystems;
using TinyWheels.Vehicles;
using TinyWheels.Gameplay;
using TinyWheels.Gameplay.Progression;
using TinyWheels.Monetization;
using TinyWheels.Privacy;
using TinyWheels.UI;

namespace TinyWheels.Core
{
    public class GameBootstrapper : MonoBehaviour
    {
        [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.AfterSceneLoad)]
        private static void OnGameLaunched()
        {
            if (FindFirstObjectByType<GameBootstrapper>() == null && GameManager.Instance == null)
            {
                GameObject boot = new GameObject("GameBootstrapper");
                boot.AddComponent<GameBootstrapper>();
            }
        }

        private void Awake()
        {
            EnsureSystems();
        }

        private void EnsureSystems()
        {
            // 1. Camera & Lighting
            if (Camera.main == null)
            {
                GameObject camObj = new GameObject("Main Camera");
                var cam = camObj.AddComponent<Camera>();
                cam.clearFlags = CameraClearFlags.Skybox;
                cam.backgroundColor = new Color(0.45f, 0.75f, 0.95f);
                camObj.tag = "MainCamera";
                camObj.transform.position = new Vector3(0f, 4.2f, -6.8f);
                camObj.transform.rotation = Quaternion.Euler(18f, 0f, 0f);
            }

            if (FindFirstObjectByType<Light>() == null)
            {
                GameObject lightObj = new GameObject("Directional Light");
                var l = lightObj.AddComponent<Light>();
                l.type = LightType.Directional;
                l.color = new Color(1.0f, 0.96f, 0.88f);
                l.intensity = 1.15f;
                lightObj.transform.rotation = Quaternion.Euler(50f, -30f, 0f);
            }

            // 2. Event System
            if (FindFirstObjectByType<EventSystem>() == null)
            {
                GameObject esObj = new GameObject("EventSystem");
                esObj.AddComponent<EventSystem>();
                esObj.AddComponent<StandaloneInputModule>();
            }

            // 3. Core Singletons
            if (SaveManager.Instance == null)
            {
                GameObject sm = new GameObject("SaveManager");
                sm.AddComponent<SaveManager>();
            }

            if (CurrencyManager.Instance == null)
            {
                GameObject cm = new GameObject("CurrencyManager");
                cm.AddComponent<CurrencyManager>();
            }

            if (AudioManager.Instance == null)
            {
                GameObject am = new GameObject("AudioManager");
                am.AddComponent<AudioManager>();
            }

            if (VehicleSelectionManager.Instance == null)
            {
                GameObject vm = new GameObject("VehicleSelectionManager");
                vm.AddComponent<VehicleSelectionManager>();
            }

            if (ProgressionManager.Instance == null)
            {
                GameObject pm = new GameObject("ProgressionManager");
                pm.AddComponent<ProgressionManager>();
            }

            if (PrivacyManager.Instance == null)
            {
                GameObject pvm = new GameObject("PrivacyManager");
                pvm.AddComponent<PrivacyManager>();
            }

            if (MonetizationManager.Instance == null)
            {
                GameObject mm = new GameObject("MonetizationManager");
                mm.AddComponent<MonetizationManager>();
            }

            if (RoadSegmentGenerator.Instance == null)
            {
                GameObject rg = new GameObject("RoadSegmentGenerator");
                rg.AddComponent<RoadSegmentGenerator>();
            }

            if (LevelManager.Instance == null)
            {
                GameObject lm = new GameObject("LevelManager");
                lm.AddComponent<LevelManager>();
            }

            if (GameManager.Instance == null)
            {
                GameObject gm = new GameObject("GameManager");
                gm.AddComponent<GameManager>();
            }

            Debug.Log("[GameBootstrapper] All core systems verified and initialized.");
        }
    }
}
