export interface Player {
    id: number;
    name: string;
    wins: number;
    losses: number;
    totalScore: number;
}

export interface PerformanceRating {
    id: number;
    name: string;
    rating: number;
    totalGames: number;
}

export interface HealthStatus {
    status: string;
    uptime: number;
    timestamp: string;
    version: string;
}

export interface PlayersCheck {
    count: number;
    players: Player[];
}

const players: Player[] = [
    {id: 1, name: "ShadowStrike", wins: 15, losses: 5, totalScore: 28500},
    {id: 2, name: "NoobMaster", wins: 3, losses: 12, totalScore: 4200},
    {id: 3, name: "ProGamer99", wins: 0, losses: 0, totalScore: 0}
];

export const getAllPlayers = (): Player[] => {
    return players;
};

export const getPlayerById = (id: number): Player | null => {
    const player = players.find(p => p.id === id);
    if (player) {
        return player;
    }
    else {
        return null;
    }
};

export const calculateRating = (player: Player): number => {
    const totalGames = player.wins + player.losses;

    if (totalGames === 0) {
        return 0;
    }

    const rating = (player.wins / totalGames) * 100 + (player.totalScore / totalGames);

    return Math.round(rating * 100) /100;
};

export const getPlayerRating = (id: number): PerformanceRating | null => {
    const player = getPlayerById(id);

    if (!player) {
        return null;
    }

    const rating = calculateRating(player);
    const totalGames = player.wins + player.losses;

    return {
        id: player.id,
        name: player.name,
        rating: rating,
        totalGames: totalGames
    };
};

export const getHealthStatus = (): HealthStatus => {
    return {
        status: "OK",
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        version: "1.0.0"
    };
};