// The Guardian panel's scripted replies (critique F8, release 4b): three questions Ana can ask
// Juliana at each moment of the event, with her answers. Read from the event state where the answer
// depends on it (the bar supplier, what is left to do), so they never contradict the screens.

import { ACTIVE_EVENT, PARTY_NIGHT, type AlertStep } from "../data";
import { getFeatures, guardianTipSaving, guardianTipStatus, isFinalised, partyMoment, walletBalance, type EventState } from "../event-state/eventState";
import { formatMoney } from "../format";

export interface GuardianReply {
  question: string;
  answer: string;
}

/** The ice alert's times, read from the party night's timeline so the answers never drift from it. */
const alertAt = (step: AlertStep) => PARTY_NIGHT.alert.find((a) => a.step === step)!.time;
const minutes = (time: string) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3));

/** Three questions Ana can ask Juliana now, with her answers, for the moment of the event. */
export function guardianReplies(state: EventState): GuardianReply[] {
  const moment = partyMoment(state);
  const reported = alertAt("Reported");
  const acted = alertAt("Ops centre acts");
  const solved = alertAt("Solved");
  const bar = getFeatures(state).find((f) => f.category === "bar")?.supplier.name ?? "the bar";

  if (moment === "before") {
    const tip = guardianTipStatus(state);
    return [
      {
        question: "Why the smaller sound system?",
        answer:
          tip === "Kept"
            ? `For ${ACTIVE_EVENT.guests} guests in one hall the Small system would have been enough, but the Large one is a fine choice: more headroom, nothing to worry about.`
            : `For ${ACTIVE_EVENT.guests} guests in one hall the Small system covers the dance floor with room to spare, and the ${formatMoney(guardianTipSaving())} it saves can go to decoration.`,
      },
      {
        question: "What do you do on the night?",
        answer:
          "I'm on call with Bash's Ops centre from setup to the last guest. If something goes wrong, a supplier running late or the bar running low, we fix it first and tell you after.",
      },
      {
        question: "Can I still change the plan?",
        answer:
          "Until a contract is signed, yes: change any supplier in the Marketplace. After signing, a change is a cancellation under the contract's terms, so talk to me first.",
      },
    ];
  }

  if (moment === "night") {
    return [
      {
        question: "How is it going?",
        answer: `${PARTY_NIGHT.checkedIn} guests are in, the run sheet is on time, and the ice alert at the bar was solved at ${solved}. Enjoy the party.`,
      },
      {
        question: "What happened with the ice?",
        answer: `${bar} saw the ice would run out before midnight. The Ops centre ordered a backup delivery at ${acted} and it arrived at ${solved}. Nothing for you to do.`,
      },
      {
        question: "Who do I call if something happens?",
        answer: "Me, here, or the Ops centre: both of us are on until the last guest leaves.",
      },
    ];
  }

  return [
    {
      question: "How did it go?",
      answer: `From our side, smoothly: ${PARTY_NIGHT.checkedIn} guests came, every supplier was on time, and the one alert, the ice, was solved in ${minutes(solved) - minutes(reported)} minutes.`,
    },
    {
      question: "What's left for me to do?",
      answer: !isFinalised(state)
        ? "Finalise the event in the Wallet: the final payments go out and the event closes. Then whatever is left in the Wallet is yours to withdraw."
        : walletBalance(state) > 0
          ? `Nothing for the suppliers: every one is paid. ${formatMoney(walletBalance(state))} is still in the Wallet, yours to withdraw.`
          : "Nothing: every supplier is paid and the Wallet is empty. It was a pleasure.",
    },
    {
      question: "Can we plan the next one?",
      answer: "Any time. Your Agent can start a new draft from this one, and I'll be your Guardian again.",
    },
  ];
}
