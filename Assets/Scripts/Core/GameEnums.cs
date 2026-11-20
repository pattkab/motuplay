namespace TinyWheels.Core
{
    public enum GameState
    {
        Boot,
        MainMenu,
        Garage,
        WorldSelect,
        Playing,
        Paused,
        MissionComplete,
        GameOver
    }

    public enum GameModeType
    {
        SchoolBusAdventure, // Mode A: Passenger pickup, school stops, route timer, 3 stars
        EndlessCityDash,    // Mode B: Procedural infinite driving, dynamic difficulty, high score
        MiniRacingChampionship // Mode C: 3-5 AI opponents, race tracks, trophies
    }

    public enum WorldType
    {
        HappyCity,       // World 1: Vibrant urban, school zones, crosswalks, traffic lights
        SunnyBeach,      // World 2: Coastal roads, palm trees, tunnels, seaside bridges
        MountainAdventure // World 3: Winding mountain roads, pines, rolling hills
    }

    public enum VehicleId
    {
        SchoolBus,
        MiniSportsCar,
        PoliceCar,
        FireTruck,
        MonsterTruck,
        Motorbike,
        TukTuk,
        CityTaxi,
        IceCreamTruck,
        ElectricCar
    }

    public enum PowerUpType
    {
        None,
        CoinMagnet,
        Shield,
        SpeedBoost,
        ScoreMultiplier
    }

    public enum ControlType
    {
        Swipe,
        Buttons,
        Tilt
    }
}
