import { GatewayDispatchEvents } from "@discordjs/core";
import { updateGroups } from "../../global-state/groups";
import { createEventHandler } from "..";

export const handleGuildMemberRemove = createEventHandler(
	GatewayDispatchEvents.GuildMemberRemove,
	async ({ api, data }, { db, logger }) => {
		await updateGroups(data.guild_id, { api, db, logger });
	},
);
