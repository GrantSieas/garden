# My 2027 garden

Each priority is a plant. Water it on the days you do it, and it grows.

## Use it on an iPhone

1. Open the site in Safari.
2. Tap Share, then **Add to Home Screen**.
3. Open it from the icon before planting anything. The Home Screen app keeps its own data.

## Your data

Plants and notes are stored only on your device. Use **Backup** at the bottom of the garden now and then.
If you turn on reminders, the reminder time, any message you write and your notification address are saved in this repository's `GARDEN_REMINDER_SETUP` secret.

## Files

- `index.html`: the whole app
- `sw.js`: offline support and notifications
- `messages.js`: what the reminders say
- `.github/`: the scheduled reminder sender

## Reliable timing

GitHub's own schedule can start late, so an outside timer (cron-job.org) also starts the reminder sender every 15 minutes.
Both can run: the sender remembers when it last ran, so a reminder is not sent twice.
