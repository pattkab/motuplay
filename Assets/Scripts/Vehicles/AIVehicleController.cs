using UnityEngine;
using TinyWheels.Core;

namespace TinyWheels.Vehicles
{
    public class AIVehicleController : MonoBehaviour
    {
        [SerializeField] private VehicleVisuals visuals;
        [SerializeField] private float baseSpeed = 14.5f;
        [SerializeField] private float laneWidth = 2.6f;

        private int currentLane = 0;
        private float targetX = 0f;
        private float currentSpeed = 0f;
        private float laneChangeTimer = 0f;
        private bool isRacing = false;

        private void Awake()
        {
            if (visuals == null) visuals = GetComponentInChildren<VehicleVisuals>();
        }

        public void Initialize(int startingLane, float speedModifier = 1.0f)
        {
            currentLane = startingLane;
            targetX = currentLane * laneWidth;
            transform.position = new Vector3(targetX, transform.position.y, transform.position.z);
            currentSpeed = baseSpeed * speedModifier;
            isRacing = true;
            laneChangeTimer = Random.Range(2f, 5f);
        }

        private void Update()
        {
            if (!isRacing) return;

            float dt = Time.deltaTime;

            // Rubber-banding AI speed based on Player distance
            if (PlayerVehicleController.Instance != null)
            {
                float distToPlayer = transform.position.z - PlayerVehicleController.Instance.transform.position.z;
                if (distToPlayer > 20f)
                {
                    // Slow down slightly if too far ahead
                    currentSpeed = Mathf.MoveTowards(currentSpeed, baseSpeed * 0.9f, dt * 2f);
                }
                else if (distToPlayer < -15f)
                {
                    // Speed up slightly if falling behind
                    currentSpeed = Mathf.MoveTowards(currentSpeed, baseSpeed * 1.15f, dt * 3f);
                }
                else
                {
                    currentSpeed = Mathf.MoveTowards(currentSpeed, baseSpeed, dt);
                }
            }

            // AI Lane Decision Logic
            laneChangeTimer -= dt;
            if (laneChangeTimer <= 0f)
            {
                laneChangeTimer = Random.Range(3f, 7f);
                // Check if obstacle ahead
                RaycastHit hit;
                bool obstacleAhead = Physics.Raycast(transform.position + Vector3.up * 0.5f, Vector3.forward, out hit, 15f);
                if (obstacleAhead && hit.collider.CompareTag("Obstacle"))
                {
                    // Switch to an adjacent lane
                    int dir = (currentLane == 0) ? (Random.value > 0.5f ? 1 : -1) : -currentLane;
                    ChangeLane(dir);
                }
                else if (Random.value < 0.35f)
                {
                    // Random tactical lane shift
                    int targetDir = (currentLane == 0) ? (Random.value > 0.5f ? 1 : -1) : 0;
                    if (targetDir != currentLane)
                    {
                        currentLane = targetDir;
                        targetX = currentLane * laneWidth;
                    }
                }
            }

            // Move Forward
            float newZ = transform.position.z + currentSpeed * dt;
            float newX = Mathf.MoveTowards(transform.position.x, targetX, 10f * dt);
            float hVel = (newX - transform.position.x) / Mathf.Max(dt, 0.001f);

            transform.position = new Vector3(newX, transform.position.y, newZ);

            if (visuals != null)
            {
                visuals.UpdateVisuals(currentSpeed, hVel, dt);
            }
        }

        public void ChangeLane(int dir)
        {
            currentLane = Mathf.Clamp(currentLane + dir, -1, 1);
            targetX = currentLane * laneWidth;
        }

        public void StopRacing()
        {
            isRacing = false;
        }
    }
}
