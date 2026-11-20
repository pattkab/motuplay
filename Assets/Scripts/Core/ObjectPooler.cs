using System.Collections.Generic;
using UnityEngine;

namespace TinyWheels.Core
{
    public class ObjectPooler : MonoBehaviour
    {
        public static ObjectPooler Instance { get; private set; }

        private readonly Dictionary<string, Queue<GameObject>> poolDictionary = new Dictionary<string, Queue<GameObject>>();
        private readonly Dictionary<string, GameObject> prefabLookup = new Dictionary<string, GameObject>();

        private void Awake()
        {
            if (Instance != null)
            {
                Destroy(gameObject);
                return;
            }
            Instance = this;
        }

        public void RegisterPrefab(string poolKey, GameObject prefab, int initialSize = 10)
        {
            if (!prefabLookup.ContainsKey(poolKey))
            {
                prefabLookup[poolKey] = prefab;
                poolDictionary[poolKey] = new Queue<GameObject>();

                for (int i = 0; i < initialSize; i++)
                {
                    GameObject obj = Instantiate(prefab, transform);
                    obj.SetActive(false);
                    poolDictionary[poolKey].Enqueue(obj);
                }
            }
        }

        public GameObject Spawn(string poolKey, Vector3 position, Quaternion rotation)
        {
            if (!poolDictionary.ContainsKey(poolKey))
            {
                Debug.LogWarning("[ObjectPooler] Pool not found: " + poolKey);
                return null;
            }

            GameObject obj;
            if (poolDictionary[poolKey].Count > 0)
            {
                obj = poolDictionary[poolKey].Dequeue();
            }
            else
            {
                // Pool depleted, instantiate new item dynamically
                obj = Instantiate(prefabLookup[poolKey], transform);
            }

            obj.transform.position = position;
            obj.transform.rotation = rotation;
            obj.SetActive(true);
            return obj;
        }

        public void Despawn(string poolKey, GameObject obj)
        {
            obj.SetActive(false);
            if (!poolDictionary.ContainsKey(poolKey))
            {
                poolDictionary[poolKey] = new Queue<GameObject>();
            }
            poolDictionary[poolKey].Enqueue(obj);
        }
    }
}
