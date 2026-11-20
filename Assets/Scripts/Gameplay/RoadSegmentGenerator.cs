using System.Collections.Generic;
using UnityEngine;
using TinyWheels.Core;
using TinyWheels.Procedural;
using TinyWheels.Gameplay.Collectibles;

namespace TinyWheels.Gameplay
{
    public class RoadSegmentGenerator : MonoBehaviour
    {
        public static RoadSegmentGenerator Instance { get; private set; }

        [Header("Settings")]
        [SerializeField] private WorldType currentWorld = WorldType.HappyCity;
        [SerializeField] private float segmentLength = 30f;
        [SerializeField] private int activeSegmentsCount = 6;
        [SerializeField] private float laneWidth = 2.6f;

        private readonly List<RoadSegment> activeSegments = new List<RoadSegment>();
        private float currentZ = 0f;
        private Transform playerTransform;
        private bool isSpawningBusStops = false;
        private int busStopInterval = 3;
        private int segmentsSpawned = 0;

        private void Awake()
        {
            Instance = this;
        }

        public void Initialize(WorldType world, bool busStopsActive = false)
        {
            currentWorld = world;
            isSpawningBusStops = busStopsActive;
            segmentsSpawned = 0;

            // Clear any previous segments
            foreach (var seg in activeSegments)
            {
                if (seg != null) Destroy(seg.gameObject);
            }
            activeSegments.Clear();
            currentZ = 0f;

            // Pre-warm initial runway (first 2 segments have no obstacles for smooth start)
            for (int i = 0; i < activeSegmentsCount; i++)
            {
                SpawnNextSegment(hasObstacles: (i >= 2));
            }
        }

        public void SetPlayer(Transform player)
        {
            playerTransform = player;
        }

        private void Update()
        {
            if (playerTransform == null) return;

            // If player has moved past the first segment, recycle it to the front
            if (activeSegments.Count > 0 && playerTransform.position.z > activeSegments[0].transform.position.z + segmentLength)
            {
                RoadSegment oldSeg = activeSegments[0];
                activeSegments.RemoveAt(0);
                Destroy(oldSeg.gameObject);

                SpawnNextSegment(hasObstacles: true);
            }
        }

        private void SpawnNextSegment(bool hasObstacles)
        {
            GameObject segmentObj = EnvironmentMeshBuilder.CreateRoadSegment(currentWorld, segmentLength);
            segmentObj.transform.position = new Vector3(0f, 0f, currentZ);
            segmentObj.transform.SetParent(transform);

            var roadComp = segmentObj.AddComponent<RoadSegment>();
            activeSegments.Add(roadComp);
            segmentsSpawned++;

            if (hasObstacles)
            {
                PopulateSegmentContents(roadComp, currentZ);
            }

            currentZ += segmentLength;
        }

        private void PopulateSegmentContents(RoadSegment segment, float baseZ)
        {
            // Spawn Bus Stop if in School Bus Adventure mode
            if (isSpawningBusStops && segmentsSpawned % busStopInterval == 0)
            {
                GameObject stop = BusStopZone.CreateBusStop(segment.transform, new Vector3(laneWidth, 0f, segmentLength * 0.5f));
                segment.RegisterSpawnedItem(stop);
                return; // Leave bus stop segment clear of hazards for safe passenger pickup!
            }

            // Guaranteed Solvable Obstacle Layout
            // Choose 1 or 2 lanes to block, leaving at least 1 lane completely free
            int freeLane = Random.Range(-1, 2); // Guaranteed safe lane (-1, 0, or 1)

            for (int lane = -1; lane <= 1; lane++)
            {
                float x = lane * laneWidth;
                if (lane != freeLane)
                {
                    // 70% chance to spawn an obstacle in blocked lanes
                    if (Random.value < 0.75f)
                    {
                        string obsType = Random.value < 0.6f ? "Cone" : (Random.value < 0.85f ? "Barrier" : "Car");
                        GameObject obs = Obstacle.CreateObstacle(obsType, segment.transform, new Vector3(x, 0f, segmentLength * 0.45f));
                        segment.RegisterSpawnedItem(obs);
                    }
                }
                else
                {
                    // Safe lane gets Coins or Power-ups!
                    if (Random.value < 0.2f)
                    {
                        // Spawn Power-Up
                        PowerUpType pType = (PowerUpType)Random.Range(1, 5);
                        GameObject pUp = PowerUp.CreatePowerUp(pType, segment.transform, new Vector3(x, 0f, segmentLength * 0.5f));
                        segment.RegisterSpawnedItem(pUp);
                    }
                    else
                    {
                        // Trail of 3 coins
                        for (int c = 0; c < 3; c++)
                        {
                            float zOffset = (segmentLength * 0.3f) + (c * 3.5f);
                            GameObject coin = Coin.CreateCoin(segment.transform, new Vector3(x, 0f, zOffset));
                            segment.RegisterSpawnedItem(coin);
                        }
                    }
                }
            }
        }
    }
}
