using System;

namespace TinyWheels.Gameplay.Modes
{
    public interface IGameMode
    {
        void StartMode();
        void UpdateMode(float dt);
        void EndMode();
        bool IsComplete { get; }
        bool IsFailed { get; }
        int CurrentScore { get; }
        int StarsEarned { get; }
        string ObjectiveDescription { get; }
        event Action<bool, int, int> OnModeFinished; // success, stars, coins
    }
}
