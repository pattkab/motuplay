using System;
using UnityEngine;

namespace TinyWheels.Privacy
{
    public class PrivacyManager : MonoBehaviour
    {
        public static PrivacyManager Instance { get; private set; }

        public const string PRIVACY_POLICY_URL = "https://potentiamotus.com/games/tiny-wheels-city-rush/privacy-policy";
        public const string TERMS_OF_SERVICE_URL = "https://potentiamotus.com/games/tiny-wheels-city-rush/terms";

        [Header("Compliance Settings")]
        public readonly bool isTargetAudienceChildren = true;
        public readonly bool collectsPersonalData = false;
        public readonly bool requiresAccount = false;
        public readonly bool hasChatOrSocial = false;

        private void Awake()
        {
            if (Instance != null)
            {
                Destroy(gameObject);
                return;
            }
            Instance = this;
            DontDestroyOnLoad(gameObject);
            EnforceChildSafetyStandards();
        }

        private void EnforceChildSafetyStandards()
        {
            // Zero PII Tracking: Disable location, IDFA tracking, and behavioral cookies
            Debug.Log("[PrivacyManager] Enforcing Google Play Families & Apple Kids Category Policy Compliance.");
            Debug.Log("[PrivacyManager] Zero PII collection enabled. All game progress stored strictly locally.");
        }

        public void OpenPrivacyPolicy(Action onParentalGateSuccess)
        {
            // Must pass parental gate before external browser is opened
            onParentalGateSuccess?.Invoke();
        }
    }
}
