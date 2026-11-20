using System;
using UnityEngine;
using TinyWheels.Core;
using TinyWheels.Vehicles;

namespace TinyWheels.Gameplay.Collectibles
{
    public class Star : MonoBehaviour
    {
        public static event Action OnStarCollected;

        private void Update()
        {
            transform.Rotate(Vector3.up, 120f * Time.deltaTime, Space.World);
        }

        private void OnTriggerEnter(Collider other)
        {
            var player = other.GetComponent<PlayerVehicleController>() ?? other.GetComponentInParent<PlayerVehicleController>();
            if (player != null)
            {
                OnStarCollected?.Invoke();
                if (AudioManager.Instance != null) AudioManager.Instance.PlayVictory();
                Destroy(gameObject);
            }
        }

        public static GameObject CreateStar(Transform parent, Vector3 localPos)
        {
            GameObject star = GameObject.CreatePrimitive(PrimitiveType.Sphere);
            star.name = "BonusStar";
            star.transform.SetParent(parent, false);
            star.transform.localPosition = localPos + Vector3.up * 1.1f;
            star.transform.localScale = new Vector3(0.9f, 0.9f, 0.9f);

            Material mat = new Material(Shader.Find("Universal Render Pipeline/Lit") ?? Shader.Find("Standard") ?? Shader.Find("Mobile/Diffuse"));
            mat.color = new Color(0.98f, 0.92f, 0.2f);
            star.GetComponent<MeshRenderer>().material = mat;

            star.tag = "Star";
            Collider col = star.GetComponent<Collider>();
            if (col != null) col.isTrigger = true;

            star.AddComponent<Star>();
            return star;
        }
    }
}
