# Director voice app

The owner's proposal, 2026-12-23. Builds on the [Director role](director-role.md) idea's "Voice" section.

## The feel

It should feel like walking into a colleague's cubicle, or hopping on a video call with them. The owner drops in and
just starts talking. They can think out loud, pause and change their mind, and the conversation carries on.

## Why

The owner wants to start the day by talking with the Director, as on a call. The Director already manages the other
agent sessions. Today there is no spoken way to hear how work is going or to clear the questions waiting for the owner.

## What changes

A voice app that runs on Ubuntu and connects the owner to the Director.

- **Hands-free conversation:** the owner starts the call once. After that it hears when they begin and finish
  speaking, with no button for each turn.
- **Interruption:** the owner can cut in while it is speaking.
- **Briefing:** the call opens with how many questions are waiting, then goes through them one at a time.
- **Confirmation:** it repeats each decision back and sends it only after the owner agrees.
- **Status and direction:** the owner can ask what the teams are working on and give new instructions.
- **Mute:** the owner can stop it listening without ending the call.
- **Spoken style:** replies are short, with detail when asked for.

## Constraints

- The Director remains the only agent the owner talks to, in one continuing thread.
- The app works if the Director later moves from Claude Code to Copilot.

## Out of scope for the first version

- Use beyond the owner's own machine, including Windows.
- Calling from a phone.
- Changes to how the Director manages other agents.

## What success looks like

The owner can finish the morning check-in and answer every waiting question by voice, without opening a session.

## Questions for technical design

- Can the app reach the Director while its session is already running?
- How will it avoid treating its own voice or background noise as the owner's speech?

## How it should be built (owner, 2026-12-23)

As one of the first changes a Director runs through a launched team-lead session, once R42 works. It serves two
purposes: it builds a new feature, and it is a trial of how well the Director role performs on real work.
