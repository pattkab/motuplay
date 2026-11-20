using System;
using UnityEngine;

namespace TinyWheels.Core
{
    public class CurrencyManager : MonoBehaviour
    {
        public static CurrencyManager Instance { get; private set; }

        public event Action<int> OnCoinsChanged;

        public int Coins
        {
            get
            {
                if (SaveManager.Instance != null && SaveManager.Instance.Data != null)
                {
                    return SaveManager.Instance.Data.coins;
                }
                return 0;
            }
        }

        private void Awake()
        {
            if (Instance != null)
            {
                Destroy(gameObject);
                return;
            }
            Instance = this;
            DontDestroyOnLoad(gameObject);
        }

        public bool CanAfford(int amount)
        {
            return Coins >= amount;
        }

        public void AddCoins(int amount)
        {
            if (amount <= 0) return;
            if (SaveManager.Instance != null && SaveManager.Instance.Data != null)
            {
                SaveManager.Instance.Data.coins += amount;
                SaveManager.Instance.Save();
                OnCoinsChanged?.Invoke(SaveManager.Instance.Data.coins);
            }
        }

        public bool SpendCoins(int amount)
        {
            if (amount <= 0) return true;
            if (!CanAfford(amount)) return false;

            if (SaveManager.Instance != null && SaveManager.Instance.Data != null)
            {
                SaveManager.Instance.Data.coins -= amount;
                SaveManager.Instance.Save();
                OnCoinsChanged?.Invoke(SaveManager.Instance.Data.coins);
                return true;
            }
            return false;
        }
    }
}
