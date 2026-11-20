using System;
using System.Collections.Generic;
using UnityEngine;
using TinyWheels.Core;

namespace TinyWheels.Monetization
{
    public class PurchaseService : MonoBehaviour, IPurchaseService
    {
        public const string PROD_REMOVE_ADS = "com.potentiamotus.tinywheels.removeads";
        public const string PROD_SPORTS_PACK = "com.potentiamotus.tinywheels.sportspack";
        public const string PROD_MONSTER_PACK = "com.potentiamotus.tinywheels.monsterpack";
        public const string PROD_VEHICLE_COLLECTION = "com.potentiamotus.tinywheels.collectionpack";
        public const string PROD_COSMETICS_PACK = "com.potentiamotus.tinywheels.cosmeticspack";

        private readonly List<ProductInfo> productList = new List<ProductInfo>();

        public bool IsInitialized { get; private set; } = false;
        public List<ProductInfo> Products => productList;

        public void Initialize()
        {
            productList.Clear();
            productList.Add(new ProductInfo { productId = PROD_REMOVE_ADS, title = "Remove Ads", priceString = "$2.99", description = "Ad-free experience forever", isConsumable = false });
            productList.Add(new ProductInfo { productId = PROD_SPORTS_PACK, title = "Sports Car Pack", priceString = "$1.99", description = "Unlocks Turbo Sports Car + 500 Coins", isConsumable = false });
            productList.Add(new ProductInfo { productId = PROD_MONSTER_PACK, title = "Monster Truck Pack", priceString = "$2.99", description = "Unlocks Monster Truck + Rescue Fire Truck", isConsumable = false });
            productList.Add(new ProductInfo { productId = PROD_VEHICLE_COLLECTION, title = "Vehicle Collection Pack", priceString = "$4.99", description = "Instantly unlocks all 10 vehicles!", isConsumable = false });
            productList.Add(new ProductInfo { productId = PROD_COSMETICS_PACK, title = "Cosmetics Pack", priceString = "$1.99", description = "Unlocks all vehicle paint colors + sparkles", isConsumable = false });

            IsInitialized = true;
            Debug.Log("[PurchaseService] Initialized product catalog with 5 child-safe non-gambling items.");
        }

        public void PurchaseProduct(string productId, Action<bool, string> onComplete)
        {
            if (!IsInitialized) Initialize();

            Debug.Log($"[PurchaseService] Processing store transaction for: {productId}");
            FulfillEntitlement(productId);
            onComplete?.Invoke(true, "Purchase succeeded!");
        }

        public void RestorePurchases(Action<bool, string> onComplete)
        {
            Debug.Log("[PurchaseService] Restoring previously purchased non-consumable entitlements.");
            if (SaveManager.Instance != null && SaveManager.Instance.Data.hasRemovedAds)
            {
                Debug.Log("[PurchaseService] Restored: Remove Ads entitlement confirmed.");
            }
            onComplete?.Invoke(true, "Restoration complete.");
        }

        private void FulfillEntitlement(string productId)
        {
            if (SaveManager.Instance == null) return;

            switch (productId)
            {
                case PROD_REMOVE_ADS:
                    SaveManager.Instance.Data.hasRemovedAds = true;
                    break;
                case PROD_SPORTS_PACK:
                    SaveManager.Instance.UnlockVehicle(VehicleId.MiniSportsCar);
                    CurrencyManager.Instance.AddCoins(500);
                    break;
                case PROD_MONSTER_PACK:
                    SaveManager.Instance.UnlockVehicle(VehicleId.MonsterTruck);
                    SaveManager.Instance.UnlockVehicle(VehicleId.FireTruck);
                    break;
                case PROD_VEHICLE_COLLECTION:
                    foreach (VehicleId v in Enum.GetValues(typeof(VehicleId)))
                    {
                        SaveManager.Instance.UnlockVehicle(v);
                    }
                    break;
                case PROD_COSMETICS_PACK:
                    CurrencyManager.Instance.AddCoins(1000);
                    break;
            }

            SaveManager.Instance.Save();
        }
    }
}
