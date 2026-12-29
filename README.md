# Access Bell 0.1

**[Go on air](https://waypostmaster.github.io/access-bell/)** · [Download the offline HTML](https://github.com/waypostmaster/access-bell/releases/download/v0.1.0/Access-Bell-0.1.html)

It’s late in Belle River, Ontario. You’re the Director. Astra Bell has one hand on the fader and the other one much too close to the stationery cupboard.

> **You** — What if we gave the duck a desk?<br>
> **Bell** — He’d need a little swivel chair.<br>
> …How wide is he?

Try **I was kidding**. Open **F4** to see how much paperwork you just created. You can cancel the project by saying **Stop**.

## A night at the station

| Try | What happens |
| --- | --- |
| Say three without an E | A little French goes a long way. |
| I remember my first radio | Open **F2** and see how Bell turns “my” into “your”. |
| My mother plays piano | Look in **F3**, close it, then type **…**. |
| Tell me a story | Ask her to go on. |
| GOTO 10 | Find out what happens at line 30. |

The function keys have matching buttons. **F1** gives you a tip. **Esc** closes a panel. **Reset** starts another call.

## What stays on your desk

Bell is a fictional radio host with scripted replies. The page uses no microphone, account, model, analytics or chat backend. The host receives ordinary page requests when you visit online. The app keeps your conversation in this tab’s memory. Reset or reload to clear it. **Save .txt** writes a form containing your original idea to your device. Check it before sharing.

For an offline copy, download the HTML file and open it in a browser. Everything it needs is inside it.

Bell cannot call anyone, assess a crisis or provide emergency help. Some distress phrases pause the comedy and show a fixed message. The script can miss things. For the resources mentioned in the app, see [Canada’s 9-8-8](https://988.ca/), the [US 988 Lifeline](https://988lifeline.org/) and [Find A Helpline](https://findahelpline.com/).

## How the desk works

The dialogue lives in `bell.js` and the imaginary production department in `producer.js`. The interface, pixel portrait and template live in `desk.js`, `portrait.js` and `desk.html`. Run `node build.cjs` to recreate `docs/index.html` and `node test.cjs` to check the dialogue. With Python Playwright and Google Chrome installed, `python check.py` tests the offline interface at five screen sizes.

A higher keyword rank wins. The first matching pattern for that keyword supplies the reply. A star captures text, `(2)` reuses a capture after pronoun changes, and a leading dollar sign files a reply for later. Bell has six slips of paper. She can misread jokes, names and negation.

## Credits

A Deckwave FM experiment. Bell’s release number is 0.1. The interpreter is [Norbert Landsteiner’s ElizaBot 1.1](https://www.masswerk.at/elizabot/), based on Joseph Weizenbaum’s [ELIZA](https://elizagen.org/original-eliza.html). The original library is included unchanged. See [NOTICE.md](NOTICE.md).
