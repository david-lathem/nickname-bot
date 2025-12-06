import { GuildMember } from "discord.js";
import { createJoinEmbed } from "../../utils/components.js";

export default async (member: GuildMember) => {
  try {
    if (member.guild.id !== process.env.GUILD_ID) return;

    const { embed, row } = createJoinEmbed(member.guild);

    await member.send({ embeds: [embed], components: [row] });
  } catch (error) {
    console.error(error);
  }
};
