using System;
using UnityEngine;
using TinyWheels.Core;
using TinyWheels.Vehicles;

namespace TinyWheels.Gameplay.Collectibles
{
    public class BusStopZone : MonoBehaviour
    {
        public static event Action OnPassengerPickedUp;

        private bool hasTriggered = false;

        private void OnTriggerEnter(Collider other)
        {
            if (hasTriggered) return;

            var player = other.GetComponent<PlayerVehicleController>() ?? other.GetComponentInParent<PlayerVehicleController>();
            if (player != null)
            {
                hasTriggered = true;
                OnPassengerPickedUp?.Invoke();
                if (AudioManager.Instance != null)
                {
                    AudioManager.Instance.PlayVictory();
                }

                // Visual feedback: animate shelter light or scale
                transform.localScale = Vector3.one * 1.2f;
            }
        }

        public static GameObject CreateBusStop(Transform parent, Vector3 localPos)
        {
            GameObject busStop = new GameObject("BusStop_Zone");
            busStop.transform.SetParent(parent, false);
            busStop.transform.localPosition = localPos;

            // Stop Shelter
            GameObject shelter = GameObject.CreatePrimitive(PrimitiveType.Cube);
            shelter.transform.SetParent(busStop.transform, false);
            shelter.transform.localPosition = new Vector3(2.2f, 1.2f, 0f);
            shelter.transform.localScale = new Vector3(1.2f, 2.4f, 4.0f);
            Material shelterMat = new Material(Shader.Find("Standard") ?? Shader.Find("Mobile/Diffuse"));
            shelterMat.color = new Color(0.92f, 0.45f, 0.2f);
            shelter.GetComponent<MeshRenderer>().material = shelterMat;

            // Trigger Zone on the road
            GameObject trigger = GameObject.CreatePrimitive(PrimitiveType.Cube);
            trigger.transform.SetParent(busStop.transform, false);
            trigger.transform.localPosition = new Vector3(0f, 0.05f, 0f);
            trigger.transform.localScale = new Vector3(2.6f, 0.1f, 5.0f);
            Material zoneMat = new Material(Shader.Find("Standard") ?? Shader.Find("Mobile/Diffuse"));
            zoneMat.color = new Color(0.2f, 0.85f, 0.35f, 0.5f); // Bright green zone
            trigger.GetComponent<MeshRenderer>().material = zoneMat;

            trigger.tag = "BusStop";
            Collider col = trigger.GetComponent<Collider>();
            if (col != null) col.isTrigger = true;

            trigger.AddComponent<BusStopZone>();
            return busStop;
        }
    }
}
