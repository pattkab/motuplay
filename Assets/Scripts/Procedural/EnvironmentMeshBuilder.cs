using UnityEngine;
using TinyWheels.Core;

namespace TinyWheels.Procedural
{
    public static class EnvironmentMeshBuilder
    {
        public static GameObject CreateRoadSegment(WorldType world, float length = 30f, float width = 10f)
        {
            GameObject segment = new GameObject("RoadSegment_" + world);

            // Asphalt road base
            Material roadMat = new Material(Shader.Find("Universal Render Pipeline/Lit") ?? Shader.Find("Standard") ?? Shader.Find("Mobile/Diffuse"));
            roadMat.color = new Color(0.22f, 0.24f, 0.28f); // Smooth asphalt
            GameObject asphalt = GameObject.CreatePrimitive(PrimitiveType.Cube);
            asphalt.name = "Asphalt";
            asphalt.transform.SetParent(segment.transform, false);
            asphalt.transform.localPosition = new Vector3(0f, -0.1f, length * 0.5f);
            asphalt.transform.localScale = new Vector3(width, 0.2f, length);
            asphalt.GetComponent<MeshRenderer>().material = roadMat;

            // Lane markings (dashed white lines for 3 lanes)
            Material lineMat = new Material(Shader.Find("Universal Render Pipeline/Lit") ?? Shader.Find("Standard") ?? Shader.Find("Mobile/Diffuse"));
            lineMat.color = new Color(0.95f, 0.95f, 0.95f);

            int dashes = (int)(length / 4f);
            for (int i = 0; i < dashes; i++)
            {
                float z = (i * 4f) + 1.5f;
                // Left divider
                CreateThinMarker("DashL", segment.transform, new Vector3(-1.3f, 0.02f, z), new Vector3(0.12f, 0.02f, 2f), lineMat);
                // Right divider
                CreateThinMarker("DashR", segment.transform, new Vector3(1.3f, 0.02f, z), new Vector3(0.12f, 0.02f, 2f), lineMat);
            }

            // Sidewalks & World Scenery
            Material curbMat = new Material(Shader.Find("Universal Render Pipeline/Lit") ?? Shader.Find("Standard") ?? Shader.Find("Mobile/Diffuse"));
            curbMat.color = new Color(0.8f, 0.82f, 0.85f);
            // Left Curb
            CreateThinMarker("CurbL", segment.transform, new Vector3(-(width * 0.5f + 0.6f), 0.15f, length * 0.5f), new Vector3(1.2f, 0.3f, length), curbMat);
            // Right Curb
            CreateThinMarker("CurbR", segment.transform, new Vector3(width * 0.5f + 0.6f, 0.15f, length * 0.5f), new Vector3(1.2f, 0.3f, length), curbMat);

            // Populate World Specific Scenery Props
            PopulateScenery(segment.transform, world, length, width);

            return segment;
        }

        private static void PopulateScenery(Transform parent, WorldType world, float length, float roadWidth)
        {
            float sideOffset = (roadWidth * 0.5f) + 2.5f;

            switch (world)
            {
                case WorldType.HappyCity:
                    BuildCityScenery(parent, length, sideOffset);
                    break;
                case WorldType.SunnyBeach:
                    BuildBeachScenery(parent, length, sideOffset);
                    break;
                case WorldType.MountainAdventure:
                    BuildMountainScenery(parent, length, sideOffset);
                    break;
            }
        }

        private static void BuildCityScenery(Transform parent, float length, float sideOffset)
        {
            Color[] buildingColors = {
                new Color(0.92f, 0.38f, 0.38f), // Coral Red
                new Color(0.38f, 0.72f, 0.92f), // Sky Blue
                new Color(0.95f, 0.82f, 0.35f), // Warm Yellow
                new Color(0.45f, 0.85f, 0.55f), // Mint Green
                new Color(0.75f, 0.55f, 0.90f)  // Lavender
            };

            for (float z = 5f; z < length; z += 12f)
            {
                // Left Building
                Color colorL = buildingColors[Random.Range(0, buildingColors.Length)];
                float heightL = Random.Range(6f, 14f);
                CreateBuilding("BuildingL", parent, new Vector3(-sideOffset - 3f, heightL * 0.5f, z), new Vector3(5f, heightL, 8f), colorL);

                // Right Building or City Tree
                if (Random.value > 0.4f)
                {
                    Color colorR = buildingColors[Random.Range(0, buildingColors.Length)];
                    float heightR = Random.Range(6f, 14f);
                    CreateBuilding("BuildingR", parent, new Vector3(sideOffset + 3f, heightR * 0.5f, z), new Vector3(5f, heightR, 8f), colorR);
                }
                else
                {
                    CreateStylizedTree("CityTreeR", parent, new Vector3(sideOffset + 1.2f, 0f, z));
                }
            }
        }

        private static void BuildBeachScenery(Transform parent, float length, float sideOffset)
        {
            Material sandMat = new Material(Shader.Find("Universal Render Pipeline/Lit") ?? Shader.Find("Standard") ?? Shader.Find("Mobile/Diffuse"));
            sandMat.color = new Color(0.95f, 0.88f, 0.65f); // Warm beach sand

            // Sand shoulders
            CreateThinMarker("SandL", parent, new Vector3(-sideOffset - 4f, -0.05f, length * 0.5f), new Vector3(10f, 0.15f, length), sandMat);
            CreateThinMarker("SandR", parent, new Vector3(sideOffset + 4f, -0.05f, length * 0.5f), new Vector3(10f, 0.15f, length), sandMat);

            for (float z = 6f; z < length; z += 14f)
            {
                CreatePalmTree("PalmTreeL", parent, new Vector3(-sideOffset - 2.5f, 0f, z));
                if (Random.value > 0.5f)
                {
                    CreateBeachUmbrella("UmbrellaR", parent, new Vector3(sideOffset + 2.5f, 0f, z));
                }
                else
                {
                    CreatePalmTree("PalmTreeR", parent, new Vector3(sideOffset + 2.5f, 0f, z));
                }
            }
        }

        private static void BuildMountainScenery(Transform parent, float length, float sideOffset)
        {
            Material grassMat = new Material(Shader.Find("Universal Render Pipeline/Lit") ?? Shader.Find("Standard") ?? Shader.Find("Mobile/Diffuse"));
            grassMat.color = new Color(0.35f, 0.65f, 0.32f);

            for (float z = 4f; z < length; z += 10f)
            {
                // Pine Trees & Boulders
                CreatePineTree("PineL", parent, new Vector3(-sideOffset - 2f, 0f, z));
                CreatePineTree("PineR", parent, new Vector3(sideOffset + 2f, 0f, z + 3f));

                if (Random.value > 0.6f)
                {
                    CreateRock("RockL", parent, new Vector3(-sideOffset - 4f, 0.8f, z + 2f));
                }
            }
        }

        public static GameObject CreateBuilding(string name, Transform parent, Vector3 pos, Vector3 scale, Color color)
        {
            GameObject b = GameObject.CreatePrimitive(PrimitiveType.Cube);
            b.name = name;
            b.transform.SetParent(parent, false);
            b.transform.localPosition = pos;
            b.transform.localScale = scale;
            Material mat = new Material(Shader.Find("Universal Render Pipeline/Lit") ?? Shader.Find("Standard") ?? Shader.Find("Mobile/Diffuse"));
            mat.color = color;
            b.GetComponent<MeshRenderer>().material = mat;
            return b;
        }

        public static GameObject CreateStylizedTree(string name, Transform parent, Vector3 pos)
        {
            GameObject tree = new GameObject(name);
            tree.transform.SetParent(parent, false);
            tree.transform.localPosition = pos;

            // Trunk
            GameObject trunk = GameObject.CreatePrimitive(PrimitiveType.Cylinder);
            trunk.transform.SetParent(tree.transform, false);
            trunk.transform.localPosition = new Vector3(0f, 0.75f, 0f);
            trunk.transform.localScale = new Vector3(0.35f, 0.75f, 0.35f);
            Material trunkMat = new Material(Shader.Find("Standard") ?? Shader.Find("Mobile/Diffuse"));
            trunkMat.color = new Color(0.45f, 0.28f, 0.15f);
            trunk.GetComponent<MeshRenderer>().material = trunkMat;

            // Foliage sphere
            GameObject leaves = GameObject.CreatePrimitive(PrimitiveType.Sphere);
            leaves.transform.SetParent(tree.transform, false);
            leaves.transform.localPosition = new Vector3(0f, 2.2f, 0f);
            leaves.transform.localScale = new Vector3(1.8f, 1.8f, 1.8f);
            Material foliageMat = new Material(Shader.Find("Standard") ?? Shader.Find("Mobile/Diffuse"));
            foliageMat.color = new Color(0.28f, 0.75f, 0.32f);
            leaves.GetComponent<MeshRenderer>().material = foliageMat;

            return tree;
        }

        public static GameObject CreatePalmTree(string name, Transform parent, Vector3 pos)
        {
            GameObject palm = new GameObject(name);
            palm.transform.SetParent(parent, false);
            palm.transform.localPosition = pos;

            // Slanted Trunk
            GameObject trunk = GameObject.CreatePrimitive(PrimitiveType.Cylinder);
            trunk.transform.SetParent(palm.transform, false);
            trunk.transform.localPosition = new Vector3(0f, 1.5f, 0f);
            trunk.transform.localRotation = Quaternion.Euler(6f, 0f, 0f);
            trunk.transform.localScale = new Vector3(0.3f, 1.5f, 0.3f);
            Material trunkMat = new Material(Shader.Find("Standard") ?? Shader.Find("Mobile/Diffuse"));
            trunkMat.color = new Color(0.55f, 0.4f, 0.25f);
            trunk.GetComponent<MeshRenderer>().material = trunkMat;

            // Palm Canopy
            GameObject canopy = GameObject.CreatePrimitive(PrimitiveType.Cylinder);
            canopy.transform.SetParent(palm.transform, false);
            canopy.transform.localPosition = new Vector3(0f, 3.1f, 0.2f);
            canopy.transform.localScale = new Vector3(2.6f, 0.1f, 2.6f);
            Material palmMat = new Material(Shader.Find("Standard") ?? Shader.Find("Mobile/Diffuse"));
            palmMat.color = new Color(0.2f, 0.78f, 0.3f);
            canopy.GetComponent<MeshRenderer>().material = palmMat;

            return palm;
        }

        public static GameObject CreatePineTree(string name, Transform parent, Vector3 pos)
        {
            GameObject pine = new GameObject(name);
            pine.transform.SetParent(parent, false);
            pine.transform.localPosition = pos;

            // Trunk
            GameObject trunk = GameObject.CreatePrimitive(PrimitiveType.Cylinder);
            trunk.transform.SetParent(pine.transform, false);
            trunk.transform.localPosition = new Vector3(0f, 0.6f, 0f);
            trunk.transform.localScale = new Vector3(0.3f, 0.6f, 0.3f);
            Material trunkMat = new Material(Shader.Find("Standard") ?? Shader.Find("Mobile/Diffuse"));
            trunkMat.color = new Color(0.38f, 0.22f, 0.12f);
            trunk.GetComponent<MeshRenderer>().material = trunkMat;

            // Pine Cones / Pyramid layers
            Material pineMat = new Material(Shader.Find("Standard") ?? Shader.Find("Mobile/Diffuse"));
            pineMat.color = new Color(0.18f, 0.52f, 0.25f);

            GameObject layer1 = GameObject.CreatePrimitive(PrimitiveType.Cylinder);
            layer1.transform.SetParent(pine.transform, false);
            layer1.transform.localPosition = new Vector3(0f, 1.4f, 0f);
            layer1.transform.localScale = new Vector3(1.8f, 0.5f, 1.8f);
            layer1.GetComponent<MeshRenderer>().material = pineMat;

            GameObject layer2 = GameObject.CreatePrimitive(PrimitiveType.Cylinder);
            layer2.transform.SetParent(pine.transform, false);
            layer2.transform.localPosition = new Vector3(0f, 2.1f, 0f);
            layer2.transform.localScale = new Vector3(1.2f, 0.5f, 1.2f);
            layer2.GetComponent<MeshRenderer>().material = pineMat;

            return pine;
        }

        public static GameObject CreateBeachUmbrella(string name, Transform parent, Vector3 pos)
        {
            GameObject obj = new GameObject(name);
            obj.transform.SetParent(parent, false);
            obj.transform.localPosition = pos;

            GameObject pole = GameObject.CreatePrimitive(PrimitiveType.Cylinder);
            pole.transform.SetParent(obj.transform, false);
            pole.transform.localPosition = new Vector3(0f, 1.0f, 0f);
            pole.transform.localScale = new Vector3(0.08f, 1.0f, 0.08f);

            GameObject top = GameObject.CreatePrimitive(PrimitiveType.Cylinder);
            top.transform.SetParent(obj.transform, false);
            top.transform.localPosition = new Vector3(0f, 2.0f, 0f);
            top.transform.localScale = new Vector3(1.6f, 0.08f, 1.6f);
            Material mat = new Material(Shader.Find("Standard") ?? Shader.Find("Mobile/Diffuse"));
            mat.color = new Color(0.95f, 0.3f, 0.3f);
            top.GetComponent<MeshRenderer>().material = mat;

            return obj;
        }

        public static GameObject CreateRock(string name, Transform parent, Vector3 pos)
        {
            GameObject rock = GameObject.CreatePrimitive(PrimitiveType.Dodecahedron ?? PrimitiveType.Sphere);
            rock.name = name;
            rock.transform.SetParent(parent, false);
            rock.transform.localPosition = pos;
            rock.transform.localScale = new Vector3(1.4f, 1.1f, 1.3f);
            Material mat = new Material(Shader.Find("Standard") ?? Shader.Find("Mobile/Diffuse"));
            mat.color = new Color(0.55f, 0.56f, 0.58f);
            rock.GetComponent<MeshRenderer>().material = mat;
            return rock;
        }

        private static GameObject CreateThinMarker(string name, Transform parent, Vector3 pos, Vector3 scale, Material mat)
        {
            GameObject obj = GameObject.CreatePrimitive(PrimitiveType.Cube);
            obj.name = name;
            obj.transform.SetParent(parent, false);
            obj.transform.localPosition = pos;
            obj.transform.localScale = scale;
            if (obj.GetComponent<Collider>() != null) Object.Destroy(obj.GetComponent<Collider>());
            if (mat != null) obj.GetComponent<MeshRenderer>().material = mat;
            return obj;
        }
    }
}
