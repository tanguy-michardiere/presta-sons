import { GatewayDispatchEvents } from "@discordjs/core";
import { updateGroups } from "../../global-state/groups";
import { createEventHandler } from "..";

export const handleGuildRoleUpdate = createEventHandler(
	GatewayDispatchEvents.GuildRoleUpdate,
	async ({ api, data }, { db, logger }) => {
		await updateGroups(data.guild_id, { api, db, logger });
	},
);
