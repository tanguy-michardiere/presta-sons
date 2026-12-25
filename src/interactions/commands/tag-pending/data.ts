import { ApplicationCommandType } from "@discordjs/core";
import { z } from "zod";
import { tagPendingCommandMessages } from "../../../messages";
import { APIEmbedSchema } from "../../../schemas/api-embed";
import { SnowflakeSchema } from "../../../schemas/snowflake";

export const TagPendingCommandData = z.object({
	id: SnowflakeSchema,
	token: z.string(),
	application_id: SnowflakeSchema,
	guild_id: SnowflakeSchema,
	member: z.object({ user: z.object({ id: SnowflakeSchema }) }),
	data: z
		.object({
			type: z.literal(ApplicationCommandType.Message),
			name: z.literal(tagPendingCommandMessages.commandName),
			target_id: SnowflakeSchema,
			resolved: z.object({
				messages: z.record(
					SnowflakeSchema,
					z.object({
						id: SnowflakeSchema,
						author: z.object({ id: SnowflakeSchema }),
						embeds: z.array(APIEmbedSchema),
					}),
				),
			}),
		})
		.refine((val) => val.target_id in val.resolved.messages),
});
export type TagPendingCommandData = z.infer<typeof TagPendingCommandData>;
