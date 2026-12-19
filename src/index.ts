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
            await say (`welcome to my channel, <@${event.user}>! you should try saying 'hi finn', 'hey finn', or 'hello finn' to me! you can also use '/quote' to make me say something else! :)`)
        }
    });

    app.message(/^(hi|hey|hello)\s+finn\b/i, async ({ message, context, say}) => {
        const reply = context.matches?.[1] ?? 'hi';

        if (message.subtype === undefined) {
            await say(`${reply} <@${message.user}>!`);
        }
    });

    const quotes = [
        'im finn the human! mathematical!',
        'im finn the human, and my best friend is jake the dog!',
        'lets always be stupid, forever',
        'im finn mertens!',
        'um... im finn the human',
        'i am finn the hero!',
        'ill slay anything thats evil!',
        'eat my sword, ice king!',
        'stealing is wrong, doofus',
        'im no wuss! im the hero around these parts!',
        'hey, want to do the science dance with me?',
        'this was our adventure time - finn',
        'oh my glob, i love you!',
        'mathematical!',
        'algebraic!',
        'what time is it?',
        'i feel radder, faster... more adequate!',
        'names finn. finn the human. you may have heard of me.',
        'homies help homies. always.',
        'aw slaps, this is gonna be fun!'
    ];

    app.command('/quote', async ({ ack, respond }) => {
        await ack();

        const randomQuote = quotes[Math.floor(Math.random() * quotes.length)] ??
        'im finn the human! mathematical!';

        await respond(randomQuote);
    });

    await app.start(process.env.PORT || 3000);

    app.logger.info("Finn welcomer is running!");
})();