using UnityEngine;
using TinyWheels.Core;
using TinyWheels.Vehicles;

namespace TinyWheels.Gameplay.Collectibles
{
    public class Coin : MonoBehaviour
    {
        [SerializeField] private int coinValue = 1;
        [SerializeField] private float rotationSpeed = 180f;

        private void Update()
        {
            transform.Rotate(Vector3.up, rotationSpeed * Time.deltaTime, Space.World);
        }

        private void OnTriggerEnter(Collider other)
        {
            var player = other.GetComponent<PlayerVehicleController>() ?? other.GetComponentInParent<PlayerVehicleController>();
            if (player != null)
            {
                int multiplier = (int)player.ScoreMultiplier;
                int totalEarned = coinValue * multiplier;
                if (CurrencyManager.Instance != null)
                {
                    CurrencyManager.Instance.AddCoins(totalEarned);
                }
                player.OnCollectCoin();
                Destroy(gameObject);
            }
        }

        public static GameObject CreateCoin(Transform parent, Vector3 localPos)
        {
            GameObject coin = GameObject.CreatePrimitive(PrimitiveType.Cylinder);
            coin.name = "Coin";
            coin.transform.SetParent(parent, false);
            coin.transform.localPosition = localPos + Vector3.up * 0.7f;
            coin.transform.localRotation = Quaternion.Euler(90f, 0f, 0f);
            coin.transform.localScale = new Vector3(0.7f, 0.08f, 0.7f);

            Material mat = new Material(Shader.Find("Universal Render Pipeline/Lit") ?? Shader.Find("Standard") ?? Shader.Find("Mobile/Diffuse"));
            mat.color = new Color(1.0f, 0.85f, 0.12f); // Shimmering Gold
            coin.GetComponent<MeshRenderer>().material = mat;

            coin.tag = "Coin";
            Collider col = coin.GetComponent<Collider>();
            if (col != null) col.isTrigger = true;

            coin.AddComponent<Coin>();
            return coin;
        }
    }
}
