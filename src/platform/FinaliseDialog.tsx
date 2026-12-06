import { X } from "lucide-react";
import { useId, useRef } from "react";
import { ACTIVE_EVENT } from "../data";
import { canFinalise, finalPayments, finalise } from "../event-state/eventState";
import { act, useEventState } from "../event-state/store";
import { formatMoney } from "../format";
import { announce } from "../ui/Announcer";

/**
 * "Finalise the event" and the one confirm step before it (critique F1): finalising pays every final
 * payment at once and closes the event, so Ana sees what will go out first. Disabled until the day
 * after the party; `reason` is then shown beside it by the caller. A native modal dialog in the
 * sign-all family: focus starts on Cancel, Escape and the backdrop close it. Finalising removes the
 * button, so `afterFinalise` says where focus goes.
 */
export function FinaliseButton({ primary, afterFinalise }: { primary: boolean; afterFinalise: () => void }) {
  const state = useEventState();
  const dialog = useRef<HTMLDialogElement>(null);
  const cancel = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const textId = useId();
  const { amount: owed, suppliers } = finalPayments(state);

  function confirm() {
    act(finalise);
    dialog.current?.close();
    announce("Event finalised: every final payment is paid.");
    afterFinalise();
  }

  return (
    <>
      <button
        type="button"
        className={primary ? "btn-primary" : undefined}
        disabled={!canFinalise(state)}
        aria-haspopup="dialog"
        onClick={() => {
          dialog.current?.showModal();
          cancel.current?.focus();
        }}
      >
        Finalise the event
      </button>
      <dialog
        ref={dialog}
        className="sign-all confirm-dialog"
        aria-labelledby={titleId}
        aria-describedby={textId}
        onClick={(event) => event.target === event.currentTarget && dialog.current?.close()}
      >
        <div className="sign-all-panel">
          <header className="sign-all-header">
            <h2 id={titleId}>Finalise {ACTIVE_EVENT.name}?</h2>
            <button type="button" className="btn-small sign-all-close" onClick={() => dialog.current?.close()}>
              <X size={16} aria-hidden="true" />
              Close
            </button>
          </header>
          <div className="confirm-body" id={textId}>
            {owed > 0 ? (
              <p>
                The final payments go out now: <span className="numbers">{formatMoney(owed)}</span> to{" "}
                <span className="numbers">{suppliers}</span> supplier{suppliers === 1 ? "" : "s"}, from the Wallet.
              </p>
            ) : (
              <p>Every supplier is already paid in full.</p>
            )}
            <p>Then the event closes: contracts and the Payment mode can no longer change, and what is left in the Wallet is yours to withdraw.</p>
          </div>
          <footer className="sign-all-footer">
            <div className="sign-all-actions">
              <button ref={cancel} type="button" onClick={() => dialog.current?.close()}>
                Cancel
              </button>
              <button type="button" className="btn-primary" onClick={confirm}>
                {owed > 0 ? "Finalise and pay" : "Finalise"}
              </button>
            </div>
          </footer>
        </div>
      </dialog>
    </>
  );
}
