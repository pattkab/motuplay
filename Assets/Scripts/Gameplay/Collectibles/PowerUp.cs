using UnityEngine;
using TinyWheels.Core;
using TinyWheels.Vehicles;

namespace TinyWheels.Gameplay.Collectibles
{
    public class PowerUp : MonoBehaviour
    {
        [SerializeField] private PowerUpType type = PowerUpType.CoinMagnet;
        [SerializeField] private float duration = 8.0f;
        [SerializeField] private float rotationSpeed = 100f;

        private void Update()
        {
            transform.Rotate(Vector3.up, rotationSpeed * Time.deltaTime, Space.World);
            // Gentle hovering bob
            float bobY = Mathf.Sin(Time.time * 3f) * 0.15f;
            transform.localPosition = new Vector3(transform.localPosition.x, 0.9f + bobY, transform.localPosition.z);
        }

        private void OnTriggerEnter(Collider other)
        {
            var player = other.GetComponent<PlayerVehicleController>() ?? other.GetComponentInParent<PlayerVehicleController>();
            if (player != null)
            {
                player.ActivatePowerUp(type, duration);
                Destroy(gameObject);
            }
        }

        public static GameObject CreatePowerUp(PowerUpType pType, Transform parent, Vector3 localPos)
        {
            GameObject pUp = GameObject.CreatePrimitive(PrimitiveType.Sphere);
            pUp.name = "PowerUp_" + pType;
            pUp.transform.SetParent(parent, false);
            pUp.transform.localPosition = localPos + Vector3.up * 0.9f;
            pUp.transform.localScale = new Vector3(0.9f, 0.9f, 0.9f);

            Material mat = new Material(Shader.Find("Universal Render Pipeline/Lit") ?? Shader.Find("Standard") ?? Shader.Find("Mobile/Diffuse"));
            switch (pType)
            {
                case PowerUpType.CoinMagnet:
                    mat.color = new Color(0.95f, 0.25f, 0.25f); // Red magnet
                    break;
                case PowerUpType.Shield:
                    mat.color = new Color(0.25f, 0.75f, 0.95f); // Cyan shield
                    break;
                case PowerUpType.SpeedBoost:
                    mat.color = new Color(1.0f, 0.6f, 0.1f); // Orange boost
                    break;
                case PowerUpType.ScoreMultiplier:
                    mat.color = new Color(0.85f, 0.35f, 0.95f); // Purple multiplier
                    break;
            }
            pUp.GetComponent<MeshRenderer>().material = mat;

            pUp.tag = "PowerUp";
            Collider col = pUp.GetComponent<Collider>();
            if (col != null) col.isTrigger = true;

            var comp = pUp.AddComponent<PowerUp>();
            comp.type = pType;
            return pUp;
        }
    }
}
