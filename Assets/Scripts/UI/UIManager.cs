using UnityEngine;
using UnityEngine.UI;
using TinyWheels.Core;

namespace TinyWheels.UI
{
    public class UIManager : MonoBehaviour
    {
        public static UIManager Instance { get; private set; }

        [Header("Views")]
        [SerializeField] private GameObject homeScreen;
        [SerializeField] private GameObject hudScreen;
        [SerializeField] private GameObject garageScreen;
        [SerializeField] private GameObject pauseDialog;
        [SerializeField] private MissionResultUI resultDialog;
        [SerializeField] private SettingsUI settingsDialog;
        [SerializeField] private ParentalGateUI parentalGateDialog;

        [Header("Home Screen UI")]
        [SerializeField] private Text homeCoinsText;
        [SerializeField] private Text homeStarsText;

        private void Awake()
        {
            if (Instance != null)
            {
                Destroy(gameObject);
                return;
            }
            Instance = this;
        }

        private void Start()
        {
            if (GameManager.Instance != null)
            {
                GameManager.Instance.OnStateChanged += HandleGameStateChanged;
            }

            if (CurrencyManager.Instance != null)
            {
                CurrencyManager.Instance.OnCoinsChanged += UpdateHomeCoins;
                UpdateHomeCoins(CurrencyManager.Instance.Coins);
            }

            ApplySafeArea();
            ShowHomeScreen();
        }

        private void Update()
        {
            // Android Back Button Navigation
            if (Input.GetKeyDown(KeyCode.Escape))
            {
                HandleAndroidBackButton();
            }
        }

        private void HandleAndroidBackButton()
        {
            if (parentalGateDialog != null && parentalGateDialog.gameObject.activeSelf)
            {
                parentalGateDialog.Close();
                return;
            }

            if (settingsDialog != null && settingsDialog.gameObject.activeSelf)
            {
                settingsDialog.OnCloseClicked();
                return;
            }

            if (GameManager.Instance != null)
            {
                if (GameManager.Instance.CurrentState == GameState.Playing)
                {
                    GameManager.Instance.PauseGame();
                }
                else if (GameManager.Instance.CurrentState == GameState.Paused)
                {
                    GameManager.Instance.ResumeGame();
                }
                else if (GameManager.Instance.CurrentState == GameState.Garage)
                {
                    GameManager.Instance.ReturnToMainMenu();
                }
            }
        }

        private void ApplySafeArea()
        {
            Rect safeArea = Screen.safeArea;
            RectTransform rt = GetComponent<RectTransform>();
            if (rt != null)
            {
                Vector2 minAnchor = safeArea.position;
                Vector2 maxAnchor = minAnchor + safeArea.size;
                minAnchor.x /= Screen.width;
                minAnchor.y /= Screen.height;
                maxAnchor.x /= Screen.width;
                maxAnchor.y /= Screen.height;
                rt.anchorMin = minAnchor;
                rt.anchorMax = maxAnchor;
            }
        }

        private void HandleGameStateChanged(GameState state)
        {
            switch (state)
            {
                case GameState.MainMenu:
                    ShowHomeScreen();
                    break;
                case GameState.Playing:
                    ShowHUD();
                    break;
                case GameState.Garage:
                    ShowGarage();
                    break;
                case GameState.Paused:
                    if (pauseDialog != null) pauseDialog.SetActive(true);
                    break;
                case GameState.MissionComplete:
                    if (pauseDialog != null) pauseDialog.SetActive(false);
                    if (resultDialog != null && LevelManager.Instance != null && LevelManager.Instance.CurrentMode != null)
                    {
                        resultDialog.DisplayResult(true, LevelManager.Instance.CurrentMode.StarsEarned, LevelManager.Instance.CurrentMode.CurrentScore / 10);
                    }
                    break;
                case GameState.GameOver:
                    if (pauseDialog != null) pauseDialog.SetActive(false);
                    if (resultDialog != null)
                    {
                        resultDialog.DisplayResult(false, 0, 10);
                    }
                    break;
            }
        }

        public void ShowHomeScreen()
        {
            SetAllInactive();
            if (homeScreen != null) homeScreen.SetActive(true);
            UpdateHomeStats();
        }

        public void ShowHUD()
        {
            SetAllInactive();
            if (hudScreen != null) hudScreen.SetActive(true);
        }

        public void ShowGarage()
        {
            SetAllInactive();
            if (garageScreen != null) garageScreen.SetActive(true);
        }

        private void SetAllInactive()
        {
            if (homeScreen != null) homeScreen.SetActive(false);
            if (hudScreen != null) hudScreen.SetActive(false);
            if (garageScreen != null) garageScreen.SetActive(false);
            if (pauseDialog != null) pauseDialog.SetActive(false);
            if (resultDialog != null) resultDialog.gameObject.SetActive(false);
        }

        private void UpdateHomeStats()
        {
            if (CurrencyManager.Instance != null) UpdateHomeCoins(CurrencyManager.Instance.Coins);
            if (homeStarsText != null && SaveManager.Instance != null && SaveManager.Instance.Data != null)
            {
                homeStarsText.text = $"⭐ {SaveManager.Instance.Data.starsTotal}";
            }
        }

        private void UpdateHomeCoins(int coins)
        {
            if (homeCoinsText != null) homeCoinsText.text = $"🪙 {coins}";
        }

        // Button Click Handlers
        public void OnPlayClicked()
        {
            if (GameManager.Instance != null)
            {
                GameManager.Instance.QuickPlay();
            }
        }

        public void OnGarageClicked()
        {
            if (GameManager.Instance != null)
            {
                GameManager.Instance.SetState(GameState.Garage);
            }
        }

        public void OnSettingsClicked()
        {
            if (settingsDialog != null)
            {
                settingsDialog.gameObject.SetActive(true);
            }
        }

        public void OnShopClicked()
        {
            // Protected with Parental Gate for child safety compliance
            if (parentalGateDialog != null)
            {
                parentalGateDialog.OpenGate(() =>
                {
                    Debug.Log("[UIManager] Parental gate verified. Accessing parent-approved shop catalog.");
                    // Open store / IAP menu
                });
            }
        }

        public void OnResumeClicked()
        {
            if (GameManager.Instance != null)
            {
                GameManager.Instance.ResumeGame();
            }
        }

        public void OnRestartClicked()
        {
            if (GameManager.Instance != null)
            {
                GameManager.Instance.RestartLevel();
            }
        }

        public void OnExitToMenuClicked()
        {
            if (GameManager.Instance != null)
            {
                GameManager.Instance.ReturnToMainMenu();
            }
        }
    }
}
