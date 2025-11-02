import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useGameStore = create(
    persist(
        (set) => ({
            // --- Модуль Налаштувань ---
            settings: {
                pairsCount: 6,
                playerName: 'Гравець 1',
            },
            setSettings: (newSettings) => set({ settings: newSettings }),

            // --- Модуль Ігрової логіки ---
            gameStatus: 'idle',
            startTime: null,
            moves: 0,
            startGame: (settings) => {
                set({
                    settings,
                    gameStatus: 'playing',
                    startTime: new Date(),
                    moves: 0,
                });
            },
            incrementMoves: () => set((state) => ({ moves: state.moves + 1 })),
            // Цей екшен для перемоги
            finishGame: () => {
                set((state) => {
                    if (state.gameStatus !== 'playing') return {};
                    const endTime = new Date();
                    const newResult = {
                        id: Date.now(),
                        playerName: state.settings.playerName,
                        pairsCount: state.settings.pairsCount,
                        time: (endTime - state.startTime) / 1000,
                        moves: state.moves,
                        status: 'won', // Статус "перемога"
                    };
                    return {
                        gameStatus: 'finished',
                        results: [newResult, ...state.results],
                    };
                });
            },
            quitGame: () => {
                set((state) => {
                    if (state.gameStatus !== 'playing') return {};
                    const endTime = new Date();
                    const newResult = {
                        id: Date.now(),
                        playerName: state.settings.playerName,
                        pairsCount: state.settings.pairsCount,
                        time: (endTime - state.startTime) / 1000,
                        moves: state.moves,
                        status: 'quit', // Статус "програш/достроково"
                    };
                    return {
                        gameStatus: 'finished',
                        results: [newResult, ...state.results],
                    };
                });
            },
            // --- Модуль Результатів ---
            results: [],
            clearResults: () => set({ results: [] }),
        }),
        {
            name: 'memory-game-storage',
            partialize: (state) => ({ settings: state.settings, results: state.results }),
        }
    )
);