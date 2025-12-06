import { BaseInteraction, GuildMember, MessageFlags } from "discord.js";
import { handleInteractionError } from "../../utils/interaction.js";

export default async (interaction: BaseInteraction) => {
  try {
    if (!interaction.isModalSubmit()) return;
    if (interaction.customId !== "setup_name_modal") return;

    const firstName = interaction.fields.getTextInputValue("first_name");
    const lastName = interaction.fields.getTextInputValue("last_name");

    const guild = interaction.client.guilds.cache.get(process.env.GUILD_ID);

    if (!guild) throw new Error("Something went wrong, contact the admins");

    const member = await guild.members.fetch(interaction.user.id);

    const discordName = member.displayName;
    const newNickname = `${firstName} ${lastName} [${discordName}]`;

    await member.setNickname(newNickname);

    await interaction.reply({
      content: `✅ Your in-game name has been set to **${newNickname}**`,
      flags: MessageFlags.Ephemeral,
    });
  } catch (error) {
    if (error instanceof Error) handleInteractionError(interaction, error);
  }
};
