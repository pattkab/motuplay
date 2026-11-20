using System.Collections.Generic;
using UnityEngine;
using TinyWheels.Core;

namespace TinyWheels.Gameplay
{
    public class RoadSegment : MonoBehaviour
    {
        [SerializeField] private float segmentLength = 30f;
        public float SegmentLength => segmentLength;

        private readonly List<GameObject> spawnedItems = new List<GameObject>();

        public void RegisterSpawnedItem(GameObject item)
        {
            if (item != null && !spawnedItems.Contains(item))
            {
                spawnedItems.Add(item);
            }
        }

        public void ClearSpawnedItems()
        {
            foreach (var item in spawnedItems)
            {
                if (item != null)
                {
                    Destroy(item);
                }
            }
            spawnedItems.Clear();
        }

        private void OnDisable()
        {
            ClearSpawnedItems();
        }
    }
}
