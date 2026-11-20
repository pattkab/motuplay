using System;
using UnityEngine;
using TinyWheels.Core;

namespace TinyWheels.Monetization
{
    public class MonetizationManager : MonoBehaviour
    {
        public static MonetizationManager Instance { get; private set; }

        [SerializeField] private AdsService adsService;
        [SerializeField] private PurchaseService purchaseService;

        public IAdsService Ads => adsService;
        public IPurchaseService Purchases => purchaseService;

        private void Awake()
        {
            if (Instance != null)
            {
                Destroy(gameObject);
                return;
            }
            Instance = this;
            DontDestroyOnLoad(gameObject);

            if (adsService == null) adsService = gameObject.AddComponent<AdsService>();
            if (purchaseService == null) purchaseService = gameObject.AddComponent<PurchaseService>();

            adsService.Initialize(false); // Compliance default: disabled
            purchaseService.Initialize();
        }
    }
}
