using System;
using System.Collections.Generic;

namespace TinyWheels.Monetization
{
    [Serializable]
    public class ProductInfo
    {
        public string productId;
        public string title;
        public string priceString;
        public string description;
        public bool isConsumable;
    }

    public interface IPurchaseService
    {
        bool IsInitialized { get; }
        List<ProductInfo> Products { get; }
        void Initialize();
        void PurchaseProduct(string productId, Action<bool, string> onComplete);
        void RestorePurchases(Action<bool, string> onComplete);
    }
}
