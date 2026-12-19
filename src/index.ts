import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event('member_joined_channel', async ({ event, say }) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say (`welcome to my channel, <@${event.user}>! :)`)
        }
    });

    app.message(/^(hi|hey|hello)\s+finn\b/i, async ({ message, context, say}) => {
        const reply = context.matches?.[1] ?? 'hi';

        if (message.subtype === undefined) {
            await say(`${reply} <@${message.user}>!`);
        }
    });

    await app.start(process.env.PORT || 3000);

    app.logger.info("Finn welcomer is running!");
})();