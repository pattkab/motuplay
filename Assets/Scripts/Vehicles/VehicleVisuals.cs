using System.Collections.Generic;
using UnityEngine;

namespace TinyWheels.Vehicles
{
    public class VehicleVisuals : MonoBehaviour
    {
        [Header("Wheel Transforms")]
        [SerializeField] private List<Transform> wheels = new List<Transform>();
        [SerializeField] private Transform vehicleBody;

        [Header("Renderers")]
        [SerializeField] private List<MeshRenderer> primaryBodyRenderers = new List<MeshRenderer>();

        [Header("Particles")]
        [SerializeField] private ParticleSystem exhaustParticles;
        [SerializeField] private ParticleSystem coinSparkleParticles;
        [SerializeField] private GameObject shieldVisual;

        private float currentRollAngle = 0f;
        private Vector3 initialBodyScale;

        private void Awake()
        {
            if (vehicleBody != null)
            {
                initialBodyScale = vehicleBody.localScale;
            }
            else
            {
                initialBodyScale = Vector3.one;
            }

            if (shieldVisual != null) shieldVisual.SetActive(false);
        }

        public void RegisterWheel(Transform wheelTransform)
        {
            if (!wheels.Contains(wheelTransform))
            {
                wheels.Add(wheelTransform);
            }
        }

        public void SetBodyTransform(Transform body)
        {
            vehicleBody = body;
            initialBodyScale = body.localScale;
        }

        public void SetPrimaryColor(Color color)
        {
            foreach (var r in primaryBodyRenderers)
            {
                if (r != null)
                {
                    r.material.color = color;
                }
            }
        }

        public void UpdateVisuals(float currentForwardSpeed, float laneChangeVelocity, float deltaTime)
        {
            // Spin wheels according to forward movement
            float rotationAmount = (currentForwardSpeed / 0.35f) * Mathf.Rad2Deg * deltaTime;
            foreach (var wheel in wheels)
            {
                if (wheel != null)
                {
                    wheel.Rotate(Vector3.right, rotationAmount, Space.Self);
                }
            }

            // Tilt body when changing lanes (arcade suspension roll)
            if (vehicleBody != null)
            {
                float targetRoll = -Mathf.Clamp(laneChangeVelocity * 3.5f, -12f, 12f);
                currentRollAngle = Mathf.Lerp(currentRollAngle, targetRoll, deltaTime * 10f);
                vehicleBody.localRotation = Quaternion.Euler(0f, 0f, currentRollAngle);
            }
        }

        public void PlayCoinSparkle()
        {
            if (coinSparkleParticles != null)
            {
                coinSparkleParticles.Play();
            }
        }

        public void SetShieldActive(bool active)
        {
            if (shieldVisual != null)
            {
                shieldVisual.SetActive(active);
            }
        }

        public void TriggerSquashAndStretch()
        {
            if (vehicleBody != null)
            {
                // Squash momentarily on impact
                vehicleBody.localScale = new Vector3(initialBodyScale.x * 1.25f, initialBodyScale.y * 0.75f, initialBodyScale.z * 0.9f);
                CancelInvoke(nameof(ResetScale));
                Invoke(nameof(ResetScale), 0.15f);
            }
        }

        private void ResetScale()
        {
            if (vehicleBody != null)
            {
                vehicleBody.localScale = initialBodyScale;
            }
        }
    }
}
