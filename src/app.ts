import express, {Express} from "express";
import {
    getAllPlayers,
    getPlayerById,
    getPlayerRating,
    getHealthStatus,
    PlayersCheck,
    HealthStatus
} from "./services/playerService";

const app: Express = express();

app.get("/api/v1/health", (req, res) => {
    const healthStatus = getHealthStatus();
    res.status(200).json(healthStatus);
});

app.get("/api/v1/players", (req, res) => {
    const players = getAllPlayers();
    const check: PlayersCheck = {
        count: players.length,
        players: players
    };

    res.status(200).json(check);
});

app.get("/api/v1/players/:id", (req, res) => {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
        res.status(400).json({error: "Player ID must be a number."});
        return;
    }

    const player = getPlayerById(id);

    if (!player) {
        res.status(404).json({error: "Player not found."});
        return;
    }

    res.status(200).json(player);
});

app.get("/api/v1/players/:id/rating", (req, res) => {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
        res.status(400).json({error: "Player ID must be a number."});
        return;
    }

    const ratingData = getPlayerRating(id);

    if (!ratingData) {
        res.status(404).json({error: "Player not found."});
        return;
    }

    res.status(200).json(ratingData);
});

export default app;