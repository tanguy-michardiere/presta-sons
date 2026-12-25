import { GatewayDispatchEvents } from "@discordjs/core";
import { updateGroups } from "../../global-state/groups";
import { createEventHandler } from "..";

export const handleGuildMemberUpdate = createEventHandler(
	GatewayDispatchEvents.GuildMemberUpdate,
	async ({ api, data }, { db, logger }) => {
		await updateGroups(data.guild_id, { api, db, logger });
	},
);
