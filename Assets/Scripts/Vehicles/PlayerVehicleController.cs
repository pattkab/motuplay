using System;
using UnityEngine;
using TinyWheels.Core;

namespace TinyWheels.Vehicles
{
    [RequireComponent(typeof(CharacterController))]
    public class PlayerVehicleController : MonoBehaviour
    {
        public static PlayerVehicleController Instance { get; private set; }

        [Header("Vehicle Configuration")]
        [SerializeField] private VehicleData vehicleData;
        [SerializeField] private VehicleVisuals visuals;

        [Header("Lane Settings")]
        [SerializeField] private float laneWidth = 2.6f;
        [SerializeField] private int minLane = -1;
        [SerializeField] private int maxLane = 1;

        [Header("Movement State")]
        private int currentLane = 0;
        private float targetX = 0f;
        private float currentSpeed = 0f;
        private float targetMaxSpeed = 16f;
        private float acceleration = 12f;
        private float laneChangeSpeed = 14f;

        [Header("Stats & Health")]
        private int maxHealth = 3;
        private int currentHealth = 3;
        private bool isInvincible = false;
        private float invincibilityTimer = 0f;

        [Header("Power-Ups")]
        private PowerUpType activePowerUp = PowerUpType.None;
        private float powerUpDurationRemaining = 0f;
        private bool hasShield = false;
        private bool hasMagnet = false;
        private float magnetRadius = 8f;
        private float scoreMultiplier = 1f;

        [Header("Input Handling")]
        private Vector2 touchStartPos;
        private bool isSwiping = false;
        private const float MIN_SWIPE_DISTANCE = 35f;

        private CharacterController characterController;
        private bool isControlActive = false;

        public event Action<int, int> OnHealthChanged; // current, max
        public event Action<PowerUpType, float> OnPowerUpStateChanged; // type, remaining time
        public event Action OnCrash;

        public float CurrentSpeed => currentSpeed;
        public int CurrentHealth => currentHealth;
        public int MaxHealth => maxHealth;
        public PowerUpType ActivePowerUp => activePowerUp;
        public float PowerUpTimeRemaining => powerUpDurationRemaining;
        public bool HasMagnet => hasMagnet;
        public float ScoreMultiplier => scoreMultiplier;

        private void Awake()
        {
            Instance = this;
            characterController = GetComponent<CharacterController>();
            if (visuals == null) visuals = GetComponentInChildren<VehicleVisuals>();
        }

        public void Initialize(VehicleData data, int speedLevel, int accelLevel, int handlingLevel)
        {
            vehicleData = data;
            if (data != null)
            {
                targetMaxSpeed = data.GetSpeed(speedLevel);
                acceleration = data.GetAcceleration(accelLevel);
                laneChangeSpeed = data.GetLaneChangeSpeed(handlingLevel);
                maxHealth = data.GetMaxHealth(handlingLevel);
            }
            else
            {
                targetMaxSpeed = 16f;
                acceleration = 12f;
                laneChangeSpeed = 14f;
                maxHealth = 3;
            }

            currentHealth = maxHealth;
            currentLane = 0;
            targetX = 0f;
            currentSpeed = 0f;
            activePowerUp = PowerUpType.None;
            hasShield = false;
            hasMagnet = false;
            scoreMultiplier = 1f;
            isInvincible = false;
            isControlActive = true;

            OnHealthChanged?.Invoke(currentHealth, maxHealth);
        }

        public void SetControlActive(bool active)
        {
            isControlActive = active;
            if (!active)
            {
                currentSpeed = 0f;
            }
        }

        private void Update()
        {
            if (!isControlActive) return;

            HandleInput();
            UpdateMovement();
            UpdatePowerUps();
            UpdateInvincibility();
        }

        private void HandleInput()
        {
            // Keyboard (Editor / Standalone / Desktop)
            if (Input.GetKeyDown(KeyCode.A) || Input.GetKeyDown(KeyCode.LeftArrow))
            {
                ChangeLane(-1);
            }
            else if (Input.GetKeyDown(KeyCode.D) || Input.GetKeyDown(KeyCode.RightArrow))
            {
                ChangeLane(1);
            }
            else if (Input.GetKeyDown(KeyCode.H))
            {
                Honk();
            }

            // Mobile Touch / Swipe
            if (Input.touchCount > 0)
            {
                Touch touch = Input.GetTouch(0);
                if (touch.phase == TouchPhase.Began)
                {
                    touchStartPos = touch.position;
                    isSwiping = true;
                }
                else if (touch.phase == TouchPhase.Ended && isSwiping)
                {
                    Vector2 delta = touch.position - touchStartPos;
                    if (delta.magnitude >= MIN_SWIPE_DISTANCE)
                    {
                        if (Mathf.Abs(delta.x) > Mathf.Abs(delta.y))
                        {
                            if (delta.x > 0) ChangeLane(1);
                            else ChangeLane(-1);
                        }
                    }
                    isSwiping = false;
                }
            }
        }

        public void ChangeLane(int direction)
        {
            int targetLane = Mathf.Clamp(currentLane + direction, minLane, maxLane);
            if (targetLane != currentLane)
            {
                currentLane = targetLane;
                targetX = currentLane * laneWidth;
            }
        }

        public void Honk()
        {
            if (AudioManager.Instance != null)
            {
                AudioManager.Instance.PlayHorn();
            }
        }

        private void UpdateMovement()
        {
            float dt = Time.deltaTime;

            // Forward Acceleration
            float maxSpeedWithBoost = (activePowerUp == PowerUpType.SpeedBoost) ? targetMaxSpeed * 1.35f : targetMaxSpeed;
            currentSpeed = Mathf.MoveTowards(currentSpeed, maxSpeedWithBoost, acceleration * dt);

            // Smooth Horizontal Lane Interpolation
            float newX = Mathf.MoveTowards(transform.position.x, targetX, laneChangeSpeed * dt);
            float horizontalVelocity = (newX - transform.position.x) / Mathf.Max(dt, 0.001f);

            // Apply movement through CharacterController
            Vector3 moveDelta = new Vector3(newX - transform.position.x, 0f, currentSpeed * dt);
            characterController.Move(moveDelta);

            // Update Audio & Visuals
            if (AudioManager.Instance != null)
            {
                AudioManager.Instance.UpdateEnginePitch(currentSpeed / targetMaxSpeed);
            }

            if (visuals != null)
            {
                visuals.UpdateVisuals(currentSpeed, horizontalVelocity, dt);
            }
        }

        private void UpdatePowerUps()
        {
            if (activePowerUp != PowerUpType.None)
            {
                powerUpDurationRemaining -= Time.deltaTime;
                OnPowerUpStateChanged?.Invoke(activePowerUp, powerUpDurationRemaining);

                if (powerUpDurationRemaining <= 0f)
                {
                    DeactivatePowerUp();
                }
            }

            // Coin Magnet effect: pull nearby coins toward vehicle
            if (hasMagnet)
            {
                Collider[] hits = Physics.OverlapSphere(transform.position, magnetRadius);
                foreach (var hit in hits)
                {
                    if (hit.CompareTag("Coin"))
                    {
                        Vector3 dir = (transform.position - hit.transform.position).normalized;
                        hit.transform.position += dir * 20f * Time.deltaTime;
                    }
                }
            }
        }

        public void ActivatePowerUp(PowerUpType type, float duration = 8.0f)
        {
            activePowerUp = type;
            powerUpDurationRemaining = duration;

            hasShield = (type == PowerUpType.Shield);
            hasMagnet = (type == PowerUpType.CoinMagnet);
            scoreMultiplier = (type == PowerUpType.ScoreMultiplier) ? 2.0f : 1.0f;

            if (visuals != null)
            {
                visuals.SetShieldActive(hasShield);
            }

            if (AudioManager.Instance != null)
            {
                AudioManager.Instance.PlayPowerUp();
            }

            OnPowerUpStateChanged?.Invoke(activePowerUp, powerUpDurationRemaining);
        }

        private void DeactivatePowerUp()
        {
            activePowerUp = PowerUpType.None;
            hasShield = false;
            hasMagnet = false;
            scoreMultiplier = 1.0f;

            if (visuals != null)
            {
                visuals.SetShieldActive(false);
            }

            OnPowerUpStateChanged?.Invoke(PowerUpType.None, 0f);
        }

        private void UpdateInvincibility()
        {
            if (isInvincible)
            {
                invincibilityTimer -= Time.deltaTime;
                if (invincibilityTimer <= 0f)
                {
                    isInvincible = false;
                }
            }
        }

        public void TakeDamage(int damage = 1)
        {
            if (isInvincible) return;

            // Shield absorbs damage completely
            if (hasShield)
            {
                DeactivatePowerUp();
                TriggerInvincibility(1.0f);
                if (AudioManager.Instance != null) AudioManager.Instance.PlayBump();
                return;
            }

            currentHealth -= damage;
            if (visuals != null) visuals.TriggerSquashAndStretch();
            if (AudioManager.Instance != null) AudioManager.Instance.PlayBump();

            OnHealthChanged?.Invoke(currentHealth, maxHealth);

            // Arcade recovery: brief slowdown and bounce
            currentSpeed = Mathf.Max(currentSpeed * 0.4f, 4f);
            TriggerInvincibility(1.5f);

            if (currentHealth <= 0)
            {
                isControlActive = false;
                OnCrash?.Invoke();
            }
        }

        private void TriggerInvincibility(float duration)
        {
            isInvincible = true;
            invincibilityTimer = duration;
        }

        public void OnCollectCoin()
        {
            if (visuals != null) visuals.PlayCoinSparkle();
            if (AudioManager.Instance != null) AudioManager.Instance.PlayCoin();
        }
    }
}
