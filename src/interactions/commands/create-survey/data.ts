import { ApplicationCommandOptionType, ApplicationCommandType, ChannelType } from "@discordjs/core";
import { z } from "zod";
import { createSurveyCommandMessages } from "../../../messages";
import { SnowflakeSchema } from "../../../schemas/snowflake";

export const CreateSurveyCommandData = z.object({
	id: SnowflakeSchema,
	token: z.string(),
	application_id: SnowflakeSchema,
	guild_id: SnowflakeSchema,
	channel: z.object({
		id: SnowflakeSchema,
		type: z.enum(ChannelType),
	}),
	member: z.object({ user: z.object({ id: SnowflakeSchema }) }),
	data: z
		.object({
			type: z.literal(ApplicationCommandType.ChatInput),
			name: z.literal(createSurveyCommandMessages.commandName),
			options: z.optional(
				z.array(
					z.union([
						z.object({
							name: z.literal(createSurveyCommandMessages.nameOptionName),
							type: z.literal(ApplicationCommandOptionType.String),
							value: z.string(),
						}),
						z.object({
							name: z.literal(createSurveyCommandMessages.threadOptionName),
							type: z.literal(ApplicationCommandOptionType.Channel),
							value: SnowflakeSchema,
						}),
					]),
				),
			),
			resolved: z.object({
				channels: z.record(SnowflakeSchema, z.object({ id: SnowflakeSchema })),
			}),
		})
		.refine((val) => {
			const threadSnowflake = val.options?.find(
				(option) => option.name === createSurveyCommandMessages.threadOptionName,
			)?.value;
			return (
				threadSnowflake === undefined ||
				(val.resolved !== undefined && threadSnowflake in val.resolved.channels)
			);
		}),
});
export type CreateSurveyCommandData = z.infer<typeof CreateSurveyCommandData>;
