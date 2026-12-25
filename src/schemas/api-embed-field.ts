import type { APIEmbedField as RawAPIEmbedField } from "@discordjs/core";
import z from "zod";

export const APIEmbedFieldSchema = z.object({
	name: z.string(),
	value: z.string(),
	inline: z.optional(z.boolean()),
});
type APIEmbedField = z.infer<typeof APIEmbedFieldSchema>;

// test that a RawAPIEmbedField is assignable to a variable of type APIEmbedField
function _test1(a: RawAPIEmbedField) {
	test2(a);
}
function test2(_a: APIEmbedField) {}
