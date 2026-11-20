using UnityEngine;
using UnityEngine.UI;
using TinyWheels.Core;

namespace TinyWheels.UI
{
    public class MissionResultUI : MonoBehaviour
    {
        [SerializeField] private Text titleText;
        [SerializeField] private Text starsText;
        [SerializeField] private Text coinsEarnedText;
        [SerializeField] private Button nextLevelButton;
        [SerializeField] private Button retryButton;
        [SerializeField] private Button homeButton;

        public void DisplayResult(bool success, int stars, int coins)
        {
            gameObject.SetActive(true);

            if (titleText != null)
            {
                titleText.text = success ? "MISSION COMPLETE!" : "TRY AGAIN!";
            }

            if (starsText != null)
            {
                string starsDisplay = "";
                for (int i = 0; i < stars; i++) starsDisplay += "⭐ ";
                if (stars == 0) starsDisplay = "—";
                starsText.text = starsDisplay;
            }

            if (coinsEarnedText != null)
            {
                coinsEarnedText.text = $"+ 🪙 {coins}";
            }

            if (nextLevelButton != null)
            {
                nextLevelButton.gameObject.SetActive(success);
            }
        }

        public void OnNextLevelClicked()
        {
            gameObject.SetActive(false);
            if (GameManager.Instance != null)
            {
                GameManager.Instance.RestartLevel();
            }
        }

        public void OnRetryClicked()
        {
            gameObject.SetActive(false);
            if (GameManager.Instance != null)
            {
                GameManager.Instance.RestartLevel();
            }
        }

        public void OnHomeClicked()
        {
            gameObject.SetActive(false);
            if (GameManager.Instance != null)
            {
                GameManager.Instance.ReturnToMainMenu();
            }
        }
    }
}
