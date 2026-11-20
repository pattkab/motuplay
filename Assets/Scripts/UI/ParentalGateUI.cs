using System;
using UnityEngine;
using UnityEngine.UI;

namespace TinyWheels.UI
{
    public class ParentalGateUI : MonoBehaviour
    {
        [SerializeField] private GameObject dialogRoot;
        [SerializeField] private Text questionText;
        [SerializeField] private InputField answerInput;
        [SerializeField] private Text errorText;

        private int correctAnswer = 0;
        private Action onPassedCallback;

        private void Awake()
        {
            if (dialogRoot != null) dialogRoot.SetActive(false);
        }

        public void OpenGate(Action onPassed)
        {
            onPassedCallback = onPassed;

            // Generate child-safe multiplication challenge (e.g. 7 x 8 = ?)
            int num1 = UnityEngine.Random.Range(6, 12);
            int num2 = UnityEngine.Random.Range(6, 12);
            correctAnswer = num1 * num2;

            if (questionText != null)
            {
                questionText.text = $"Parental Verification\nPlease solve to continue:\n{num1} × {num2} = ?";
            }

            if (answerInput != null)
            {
                answerInput.text = "";
                answerInput.ActivateInputField();
            }

            if (errorText != null) errorText.text = "";
            if (dialogRoot != null) dialogRoot.SetActive(true);
        }

        public void OnSubmitAnswer()
        {
            if (answerInput != null && int.TryParse(answerInput.text.Trim(), out int submitted))
            {
                if (submitted == correctAnswer)
                {
                    Close();
                    onPassedCallback?.Invoke();
                }
                else
                {
                    if (errorText != null) errorText.text = "Incorrect answer. Please try again.";
                }
            }
            else
            {
                if (errorText != null) errorText.text = "Please enter a valid number.";
            }
        }

        public void Close()
        {
            if (dialogRoot != null) dialogRoot.SetActive(false);
            onPassedCallback = null;
        }
    }
}
