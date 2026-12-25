import { ComponentType } from "@discordjs/core";
import { z } from "zod";
import { APIEmbedSchema } from "../../../schemas/api-embed";
import { SnowflakeSchema } from "../../../schemas/snowflake";
import { Status } from "../../../utils/embed/status";

export const SurveyButtonComponentInteractionData = z.object({
	id: SnowflakeSchema,
	token: z.string(),
	channel_id: SnowflakeSchema,
	guild_id: SnowflakeSchema,
	message: z.object({
		embeds: z.tuple([APIEmbedSchema]),
	}),
	member: z.object({ user: z.object({ id: SnowflakeSchema }) }),
	data: z.object({
		component_type: z.literal(ComponentType.Button),
		custom_id: z.enum(Status),
	}),
});
export type SurveyButtonComponentInteractionData = z.infer<
	typeof SurveyButtonComponentInteractionData
>;
