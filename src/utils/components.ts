import {
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  EmbedBuilder,
  Guild,
  ModalBuilder,
  TextInputBuilder,
  TextInputStyle,
} from "discord.js";

export function createJoinEmbed(guild: Guild) {
  const embed = new EmbedBuilder()
    .setTitle(`📢 Announcement from ${guild.name}`)
    .setDescription(`Click the button below to set your in-game name.`)
    .setColor("#2b2d31");

  const button = new ButtonBuilder()
    .setCustomId("setup_ign")
    .setLabel("Setup")
    .setStyle(ButtonStyle.Primary);

  const row = new ActionRowBuilder<ButtonBuilder>().addComponents(button);

  return { embed, row };
}

export function createNameModal() {
  const modal = new ModalBuilder()
    .setCustomId("setup_name_modal")
    .setTitle("Set Your In-Game Name");

  const firstNameInput = new TextInputBuilder()
    .setCustomId("first_name")
    .setLabel("First Name")
    .setPlaceholder("Enter your first name")
    .setStyle(TextInputStyle.Short)
    .setRequired(true);

  const lastNameInput = new TextInputBuilder()
    .setCustomId("last_name")
    .setLabel("Last Name")
    .setPlaceholder("Enter your last name")
    .setStyle(TextInputStyle.Short)
    .setRequired(true);

  const firstRow = new ActionRowBuilder<TextInputBuilder>().addComponents(
    firstNameInput
  );
  const lastRow = new ActionRowBuilder<TextInputBuilder>().addComponents(
    lastNameInput
  );

  modal.addComponents(firstRow, lastRow);

  return modal;
}
