import type { APIEmbed as RawAPIEmbed } from "@discordjs/core";
import { EmbedType } from "@discordjs/core";
import z from "zod";
import { APIEmbedFieldSchema } from "./api-embed-field";

export const APIEmbedSchema = z.object({
	title: z.optional(z.string().max(256)),
	type: z.optional(z.enum(EmbedType)),
	url: z.optional(z.string()),
	fields: z.optional(z.array(APIEmbedFieldSchema)),
});
type APIEmbed = z.infer<typeof APIEmbedSchema>;

// test that a RawAPIEmbed is assignable to a variable of type APIEmbed
function _test1(a: RawAPIEmbed) {
	test2(a);
}
function test2(_a: APIEmbed) {}
