using UnityEngine;
using TinyWheels.Core;
using TinyWheels.Vehicles;

namespace TinyWheels.Procedural
{
    public static class VehicleMeshBuilder
    {
        public static GameObject CreateVehicleModel(VehicleId id, Transform parent = null)
        {
            GameObject root = new GameObject(id.ToString() + "_Model");
            if (parent != null) root.transform.SetParent(parent, false);

            var visuals = root.AddComponent<VehicleVisuals>();
            GameObject bodyObj = new GameObject("Body");
            bodyObj.transform.SetParent(root.transform, false);
            visuals.SetBodyTransform(bodyObj.transform);

            // Create shared stylized materials
            Material bodyMat = new Material(Shader.Find("Universal Render Pipeline/Lit") ?? Shader.Find("Standard") ?? Shader.Find("Mobile/Diffuse"));
            Material wheelMat = new Material(Shader.Find("Universal Render Pipeline/Lit") ?? Shader.Find("Standard") ?? Shader.Find("Mobile/Diffuse"));
            wheelMat.color = new Color(0.18f, 0.18f, 0.2f);
            Material glassMat = new Material(Shader.Find("Universal Render Pipeline/Lit") ?? Shader.Find("Standard") ?? Shader.Find("Mobile/Diffuse"));
            glassMat.color = new Color(0.6f, 0.85f, 0.95f, 0.8f);
            Material whiteMat = new Material(Shader.Find("Universal Render Pipeline/Lit") ?? Shader.Find("Standard") ?? Shader.Find("Mobile/Diffuse"));
            whiteMat.color = Color.white;

            switch (id)
            {
                case VehicleId.SchoolBus:
                    BuildSchoolBus(bodyObj, visuals, bodyMat, wheelMat, glassMat);
                    break;
                case VehicleId.MiniSportsCar:
                    BuildSportsCar(bodyObj, visuals, bodyMat, wheelMat, glassMat);
                    break;
                case VehicleId.PoliceCar:
                    BuildPoliceCar(bodyObj, visuals, bodyMat, wheelMat, glassMat);
                    break;
                case VehicleId.FireTruck:
                    BuildFireTruck(bodyObj, visuals, bodyMat, wheelMat, glassMat);
                    break;
                case VehicleId.MonsterTruck:
                    BuildMonsterTruck(bodyObj, visuals, bodyMat, wheelMat, glassMat);
                    break;
                case VehicleId.Motorbike:
                    BuildMotorbike(bodyObj, visuals, bodyMat, wheelMat);
                    break;
                case VehicleId.TukTuk:
                    BuildTukTuk(bodyObj, visuals, bodyMat, wheelMat, glassMat);
                    break;
                case VehicleId.CityTaxi:
                    BuildCityTaxi(bodyObj, visuals, bodyMat, wheelMat, glassMat);
                    break;
                case VehicleId.IceCreamTruck:
                    BuildIceCreamTruck(bodyObj, visuals, bodyMat, wheelMat, glassMat);
                    break;
                case VehicleId.ElectricCar:
                    BuildElectricCar(bodyObj, visuals, bodyMat, wheelMat, glassMat);
                    break;
            }

            return root;
        }

        private static void BuildSchoolBus(GameObject body, VehicleVisuals visuals, Material bodyMat, Material wheelMat, Material glassMat)
        {
            bodyMat.color = new Color(0.98f, 0.78f, 0.1f); // Cheerful school bus yellow

            // Main bus cabin
            var mainCabin = CreateCube("MainCabin", body.transform, new Vector3(0f, 0.95f, 0f), new Vector3(1.7f, 1.4f, 3.4f), bodyMat);
            // Front hood / engine block
            CreateCube("FrontHood", body.transform, new Vector3(0f, 0.65f, 1.95f), new Vector3(1.5f, 0.8f, 0.8f), bodyMat);
            // Front grill
            CreateCube("Grill", body.transform, new Vector3(0f, 0.55f, 2.36f), new Vector3(1.1f, 0.45f, 0.05f), wheelMat);
            // Windshield
            CreateCube("Windshield", body.transform, new Vector3(0f, 1.25f, 1.68f), new Vector3(1.4f, 0.65f, 0.1f), glassMat);
            // Side windows
            CreateCube("LeftWindows", body.transform, new Vector3(-0.86f, 1.25f, 0f), new Vector3(0.05f, 0.55f, 2.8f), glassMat);
            CreateCube("RightWindows", body.transform, new Vector3(0.86f, 1.25f, 0f), new Vector3(0.05f, 0.55f, 2.8f), glassMat);
            // Roof lights
            CreateCube("RoofLightL", body.transform, new Vector3(-0.6f, 1.7f, 1.6f), new Vector3(0.2f, 0.15f, 0.2f), wheelMat);
            CreateCube("RoofLightR", body.transform, new Vector3(0.6f, 1.7f, 1.6f), new Vector3(0.2f, 0.15f, 0.2f), wheelMat);

            // Wheels
            AddWheel(body, visuals, new Vector3(-0.95f, 0.35f, 1.3f), 0.7f, wheelMat);
            AddWheel(body, visuals, new Vector3(0.95f, 0.35f, 1.3f), 0.7f, wheelMat);
            AddWheel(body, visuals, new Vector3(-0.95f, 0.35f, -1.1f), 0.7f, wheelMat);
            AddWheel(body, visuals, new Vector3(0.95f, 0.35f, -1.1f), 0.7f, wheelMat);
        }

        private static void BuildSportsCar(GameObject body, VehicleVisuals visuals, Material bodyMat, Material wheelMat, Material glassMat)
        {
            bodyMat.color = new Color(0.92f, 0.18f, 0.18f); // Racing red

            // Low wedge chassis
            CreateCube("Chassis", body.transform, new Vector3(0f, 0.4f, 0f), new Vector3(1.6f, 0.45f, 3.2f), bodyMat);
            // Cockpit
            CreateCube("Cockpit", body.transform, new Vector3(0f, 0.75f, -0.2f), new Vector3(1.2f, 0.45f, 1.5f), glassMat);
            // Rear spoiler
            CreateCube("SpoilerWing", body.transform, new Vector3(0f, 0.95f, -1.5f), new Vector3(1.5f, 0.08f, 0.35f), bodyMat);
            CreateCube("SpoilerPostL", body.transform, new Vector3(-0.55f, 0.75f, -1.5f), new Vector3(0.08f, 0.35f, 0.08f), wheelMat);
            CreateCube("SpoilerPostR", body.transform, new Vector3(0.55f, 0.75f, -1.5f), new Vector3(0.08f, 0.35f, 0.08f), wheelMat);

            // Wheels
            AddWheel(body, visuals, new Vector3(-0.88f, 0.32f, 1.1f), 0.65f, wheelMat);
            AddWheel(body, visuals, new Vector3(0.88f, 0.32f, 1.1f), 0.65f, wheelMat);
            AddWheel(body, visuals, new Vector3(-0.88f, 0.35f, -1.05f), 0.7f, wheelMat);
            AddWheel(body, visuals, new Vector3(0.88f, 0.35f, -1.05f), 0.7f, wheelMat);
        }

        private static void BuildPoliceCar(GameObject body, VehicleVisuals visuals, Material bodyMat, Material wheelMat, Material glassMat)
        {
            bodyMat.color = new Color(0.12f, 0.18f, 0.35f); // Deep police blue

            CreateCube("Chassis", body.transform, new Vector3(0f, 0.5f, 0f), new Vector3(1.6f, 0.55f, 3.0f), bodyMat);
            CreateCube("Cabin", body.transform, new Vector3(0f, 0.95f, -0.1f), new Vector3(1.3f, 0.55f, 1.6f), glassMat);
            // Lightbar
            Material redLight = new Material(bodyMat); redLight.color = Color.red;
            Material blueLight = new Material(bodyMat); blueLight.color = Color.cyan;
            CreateCube("LightRed", body.transform, new Vector3(-0.35f, 1.3f, -0.1f), new Vector3(0.35f, 0.15f, 0.2f), redLight);
            CreateCube("LightBlue", body.transform, new Vector3(0.35f, 1.3f, -0.1f), new Vector3(0.35f, 0.15f, 0.2f), blueLight);

            AddWheel(body, visuals, new Vector3(-0.88f, 0.32f, 1.0f), 0.65f, wheelMat);
            AddWheel(body, visuals, new Vector3(0.88f, 0.32f, 1.0f), 0.65f, wheelMat);
            AddWheel(body, visuals, new Vector3(-0.88f, 0.32f, -1.0f), 0.65f, wheelMat);
            AddWheel(body, visuals, new Vector3(0.88f, 0.32f, -1.0f), 0.65f, wheelMat);
        }

        private static void BuildFireTruck(GameObject body, VehicleVisuals visuals, Material bodyMat, Material wheelMat, Material glassMat)
        {
            bodyMat.color = new Color(0.85f, 0.12f, 0.12f);

            CreateCube("Cabin", body.transform, new Vector3(0f, 0.9f, 1.2f), new Vector3(1.7f, 1.1f, 1.4f), bodyMat);
            CreateCube("BackBody", body.transform, new Vector3(0f, 0.85f, -0.6f), new Vector3(1.65f, 1.0f, 2.2f), bodyMat);
            CreateCube("Windshield", body.transform, new Vector3(0f, 1.1f, 1.88f), new Vector3(1.4f, 0.55f, 0.08f), glassMat);
            // Ladder
            Material silverMat = new Material(bodyMat); silverMat.color = new Color(0.85f, 0.85f, 0.85f);
            CreateCube("Ladder", body.transform, new Vector3(0f, 1.5f, -0.4f), new Vector3(0.9f, 0.12f, 2.4f), silverMat);

            AddWheel(body, visuals, new Vector3(-0.95f, 0.38f, 1.2f), 0.75f, wheelMat);
            AddWheel(body, visuals, new Vector3(0.95f, 0.38f, 1.2f), 0.75f, wheelMat);
            AddWheel(body, visuals, new Vector3(-0.95f, 0.38f, -0.4f), 0.75f, wheelMat);
            AddWheel(body, visuals, new Vector3(0.95f, 0.38f, -0.4f), 0.75f, wheelMat);
            AddWheel(body, visuals, new Vector3(-0.95f, 0.38f, -1.3f), 0.75f, wheelMat);
            AddWheel(body, visuals, new Vector3(0.95f, 0.38f, -1.3f), 0.75f, wheelMat);
        }

        private static void BuildMonsterTruck(GameObject body, VehicleVisuals visuals, Material bodyMat, Material wheelMat, Material glassMat)
        {
            bodyMat.color = new Color(0.18f, 0.72f, 0.22f); // Neon green

            CreateCube("Body", body.transform, new Vector3(0f, 1.2f, 0f), new Vector3(1.6f, 0.75f, 2.8f), bodyMat);
            CreateCube("Cabin", body.transform, new Vector3(0f, 1.75f, -0.1f), new Vector3(1.3f, 0.55f, 1.4f), glassMat);
            // High suspension lift frame
            CreateCube("Frame", body.transform, new Vector3(0f, 0.65f, 0f), new Vector3(1.1f, 0.45f, 2.2f), wheelMat);

            // Giant Monster Wheels
            AddWheel(body, visuals, new Vector3(-1.15f, 0.55f, 1.0f), 1.1f, wheelMat);
            AddWheel(body, visuals, new Vector3(1.15f, 0.55f, 1.0f), 1.1f, wheelMat);
            AddWheel(body, visuals, new Vector3(-1.15f, 0.55f, -1.0f), 1.1f, wheelMat);
            AddWheel(body, visuals, new Vector3(1.15f, 0.55f, -1.0f), 1.1f, wheelMat);
        }

        private static void BuildMotorbike(GameObject body, VehicleVisuals visuals, Material bodyMat, Material wheelMat)
        {
            bodyMat.color = new Color(0.95f, 0.45f, 0.1f); // Vibrant orange

            CreateCube("Frame", body.transform, new Vector3(0f, 0.6f, 0f), new Vector3(0.45f, 0.5f, 1.8f), bodyMat);
            CreateCube("Seat", body.transform, new Vector3(0f, 0.8f, -0.3f), new Vector3(0.4f, 0.15f, 0.7f), wheelMat);
            CreateCube("Handlebar", body.transform, new Vector3(0f, 1.05f, 0.55f), new Vector3(0.95f, 0.08f, 0.08f), wheelMat);

            AddWheel(body, visuals, new Vector3(0f, 0.35f, 0.8f), 0.7f, wheelMat);
            AddWheel(body, visuals, new Vector3(0f, 0.35f, -0.8f), 0.7f, wheelMat);
        }

        private static void BuildTukTuk(GameObject body, VehicleVisuals visuals, Material bodyMat, Material wheelMat, Material glassMat)
        {
            bodyMat.color = new Color(0.15f, 0.65f, 0.75f); // Cyan

            CreateCube("Chassis", body.transform, new Vector3(0f, 0.5f, 0f), new Vector3(1.4f, 0.4f, 2.4f), bodyMat);
            CreateCube("RoofCanopy", body.transform, new Vector3(0f, 1.45f, -0.1f), new Vector3(1.35f, 0.1f, 2.0f), bodyMat);
            CreateCube("Windshield", body.transform, new Vector3(0f, 0.95f, 0.85f), new Vector3(1.1f, 0.65f, 0.08f), glassMat);

            // Three wheels (1 front, 2 rear)
            AddWheel(body, visuals, new Vector3(0f, 0.3f, 0.95f), 0.6f, wheelMat);
            AddWheel(body, visuals, new Vector3(-0.75f, 0.3f, -0.85f), 0.6f, wheelMat);
            AddWheel(body, visuals, new Vector3(0.75f, 0.3f, -0.85f), 0.6f, wheelMat);
        }

        private static void BuildCityTaxi(GameObject body, VehicleVisuals visuals, Material bodyMat, Material wheelMat, Material glassMat)
        {
            bodyMat.color = new Color(0.96f, 0.76f, 0.12f); // Taxi Yellow

            CreateCube("Chassis", body.transform, new Vector3(0f, 0.5f, 0f), new Vector3(1.6f, 0.5f, 3.0f), bodyMat);
            CreateCube("Cabin", body.transform, new Vector3(0f, 0.95f, -0.1f), new Vector3(1.3f, 0.5f, 1.6f), glassMat);
            // Taxi Roof Sign
            CreateCube("TaxiSign", body.transform, new Vector3(0f, 1.3f, -0.1f), new Vector3(0.5f, 0.18f, 0.22f), wheelMat);

            AddWheel(body, visuals, new Vector3(-0.88f, 0.32f, 1.0f), 0.65f, wheelMat);
            AddWheel(body, visuals, new Vector3(0.88f, 0.32f, 1.0f), 0.65f, wheelMat);
            AddWheel(body, visuals, new Vector3(-0.88f, 0.32f, -1.0f), 0.65f, wheelMat);
            AddWheel(body, visuals, new Vector3(0.88f, 0.32f, -1.0f), 0.65f, wheelMat);
        }

        private static void BuildIceCreamTruck(GameObject body, VehicleVisuals visuals, Material bodyMat, Material wheelMat, Material glassMat)
        {
            bodyMat.color = new Color(0.98f, 0.92f, 0.96f); // Soft pastel pink/white

            CreateCube("Cabin", body.transform, new Vector3(0f, 0.85f, 1.1f), new Vector3(1.6f, 1.0f, 1.2f), bodyMat);
            CreateCube("VanBody", body.transform, new Vector3(0f, 1.05f, -0.5f), new Vector3(1.65f, 1.35f, 2.2f), bodyMat);
            CreateCube("Windshield", body.transform, new Vector3(0f, 1.05f, 1.68f), new Vector3(1.3f, 0.5f, 0.08f), glassMat);
            // Giant Ice cream cone on roof!
            Material coneMat = new Material(bodyMat); coneMat.color = new Color(0.95f, 0.45f, 0.65f); // Strawberry pink
            CreateCube("IceCreamProp", body.transform, new Vector3(0f, 1.9f, -0.5f), new Vector3(0.6f, 0.6f, 0.6f), coneMat);

            AddWheel(body, visuals, new Vector3(-0.9f, 0.35f, 1.0f), 0.7f, wheelMat);
            AddWheel(body, visuals, new Vector3(0.9f, 0.35f, 1.0f), 0.7f, wheelMat);
            AddWheel(body, visuals, new Vector3(-0.9f, 0.35f, -1.0f), 0.7f, wheelMat);
            AddWheel(body, visuals, new Vector3(0.9f, 0.35f, -1.0f), 0.7f, wheelMat);
        }

        private static void BuildElectricCar(GameObject body, VehicleVisuals visuals, Material bodyMat, Material wheelMat, Material glassMat)
        {
            bodyMat.color = new Color(0.15f, 0.85f, 0.95f); // Electric cyan

            CreateCube("SleekChassis", body.transform, new Vector3(0f, 0.45f, 0f), new Vector3(1.6f, 0.45f, 3.2f), bodyMat);
            CreateCube("GlassDome", body.transform, new Vector3(0f, 0.85f, -0.1f), new Vector3(1.25f, 0.5f, 1.8f), glassMat);

            AddWheel(body, visuals, new Vector3(-0.88f, 0.32f, 1.05f), 0.65f, wheelMat);
            AddWheel(body, visuals, new Vector3(0.88f, 0.32f, 1.05f), 0.65f, wheelMat);
            AddWheel(body, visuals, new Vector3(-0.88f, 0.32f, -1.05f), 0.65f, wheelMat);
            AddWheel(body, visuals, new Vector3(0.88f, 0.32f, -1.05f), 0.65f, wheelMat);
        }

        private static GameObject CreateCube(string name, Transform parent, Vector3 localPos, Vector3 localScale, Material mat)
        {
            GameObject obj = GameObject.CreatePrimitive(PrimitiveType.Cube);
            obj.name = name;
            obj.transform.SetParent(parent, false);
            obj.transform.localPosition = localPos;
            obj.transform.localScale = localScale;
            if (obj.GetComponent<Collider>() != null) Object.Destroy(obj.GetComponent<Collider>());
            if (mat != null) obj.GetComponent<MeshRenderer>().material = mat;
            return obj;
        }

        private static void AddWheel(GameObject body, VehicleVisuals visuals, Vector3 localPos, float diameter, Material mat)
        {
            GameObject wheel = GameObject.CreatePrimitive(PrimitiveType.Cylinder);
            wheel.name = "Wheel";
            wheel.transform.SetParent(body.transform, false);
            wheel.transform.localPosition = localPos;
            wheel.transform.localRotation = Quaternion.Euler(0f, 0f, 90f);
            wheel.transform.localScale = new Vector3(diameter, 0.22f, diameter);
            if (wheel.GetComponent<Collider>() != null) Object.Destroy(wheel.GetComponent<Collider>());
            if (mat != null) wheel.GetComponent<MeshRenderer>().material = mat;

            visuals.RegisterWheel(wheel.transform);
        }
    }
}
