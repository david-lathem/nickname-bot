import { BaseInteraction } from "discord.js";
import { handleInteractionError } from "../../utils/interaction.js";
import { createNameModal } from "../../utils/components.js";

export default async (interaction: BaseInteraction) => {
  try {
    if (!interaction.isButton()) return;

    const { customId } = interaction;

    if (customId !== "setup_ign") return;

    const modal = createNameModal();

    await interaction.showModal(modal);
  } catch (error) {
    if (error instanceof Error) handleInteractionError(interaction, error);
  }
};
