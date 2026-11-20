using UnityEngine;
using TinyWheels.Vehicles;

namespace TinyWheels.Gameplay
{
    public class Obstacle : MonoBehaviour
    {
        [SerializeField] private int damage = 1;
        [SerializeField] private bool isMoving = false;
        [SerializeField] private float moveSpeed = 4f;

        private void Update()
        {
            if (isMoving)
            {
                transform.Translate(Vector3.forward * (moveSpeed * Time.deltaTime), Space.World);
            }
        }

        private void OnTriggerEnter(Collider other)
        {
            if (other.CompareTag("Player") || other.GetComponent<PlayerVehicleController>() != null)
            {
                var player = other.GetComponent<PlayerVehicleController>() ?? other.GetComponentInParent<PlayerVehicleController>();
                if (player != null)
                {
                    player.TakeDamage(damage);
                }
            }
        }

        public static GameObject CreateObstacle(string type, Transform parent, Vector3 localPos)
        {
            GameObject obj;
            Material mat = new Material(Shader.Find("Universal Render Pipeline/Lit") ?? Shader.Find("Standard") ?? Shader.Find("Mobile/Diffuse"));

            if (type == "Cone")
            {
                obj = GameObject.CreatePrimitive(PrimitiveType.Cylinder);
                obj.name = "TrafficCone";
                obj.transform.SetParent(parent, false);
                obj.transform.localPosition = localPos + Vector3.up * 0.4f;
                obj.transform.localScale = new Vector3(0.5f, 0.4f, 0.5f);
                mat.color = new Color(0.98f, 0.45f, 0.1f); // Traffic safety orange
                obj.GetComponent<MeshRenderer>().material = mat;
            }
            else if (type == "Barrier")
            {
                obj = GameObject.CreatePrimitive(PrimitiveType.Cube);
                obj.name = "RoadBarrier";
                obj.transform.SetParent(parent, false);
                obj.transform.localPosition = localPos + Vector3.up * 0.5f;
                obj.transform.localScale = new Vector3(2.2f, 0.9f, 0.4f);
                mat.color = new Color(0.92f, 0.75f, 0.15f); // Hazard yellow
                obj.GetComponent<MeshRenderer>().material = mat;
            }
            else
            {
                // Compact Traffic Car Obstacle
                obj = GameObject.CreatePrimitive(PrimitiveType.Cube);
                obj.name = "TrafficCar";
                obj.transform.SetParent(parent, false);
                obj.transform.localPosition = localPos + Vector3.up * 0.6f;
                obj.transform.localScale = new Vector3(1.6f, 0.9f, 2.8f);
                mat.color = new Color(0.35f, 0.35f, 0.4f);
                obj.GetComponent<MeshRenderer>().material = mat;
            }

            obj.tag = "Obstacle";
            Collider col = obj.GetComponent<Collider>();
            if (col != null) col.isTrigger = true;

            var obsComp = obj.AddComponent<Obstacle>();
            return obj;
        }
    }
}
