"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Team = void 0;
const mongoose_1 = require("mongoose");
const teamSchema = new mongoose_1.Schema({
    name: { type: String, required: true },
    captain: { type: String, required: true },
    members: [{ type: String }],
    goal: String,
    createdAt: { type: Date, default: Date.now }
});
exports.Team = (0, mongoose_1.model)('Team', teamSchema);
