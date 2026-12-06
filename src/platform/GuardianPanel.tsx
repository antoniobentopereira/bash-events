import { Phone, X } from "lucide-react";
import { createContext, useCallback, useContext, useId, useRef, useState, type ReactNode } from "react";
import { ACTIVE_EVENT, GUARDIAN, GUARDIAN_INITIALS } from "../data";
import { GuardianTip } from "./GuardianTip";

interface OpenOptions {
  /** Open with Call already showing her hours. */
  call?: boolean;
}

type OpenGuardianPanel = (opener: HTMLElement | null, options?: OpenOptions) => void;

const PanelContext = createContext<OpenGuardianPanel>(() => {});

/** Opens the Guardian panel from anywhere in the Platform; closing returns focus to `opener`. */
export function useOpenGuardianPanel(): OpenGuardianPanel {
  return useContext(PanelContext);
}

/**
 * The Guardian panel: Juliana one click away on any Platform screen. A native modal dialog sliding
 * in from the right (the same family as the contract drawer): focus starts on Close and stays inside,
 * Escape or the backdrop closes it, and closing returns focus to whatever opened it. It holds one
 * place for the whole Platform, so the provider wraps the screens and renders the dialog once.
 */
export function GuardianPanelProvider({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const titleId = useId();
  const [open, setOpen] = useState(false);
  const [callShown, setCallShown] = useState(false);

  const openPanel = useCallback<OpenGuardianPanel>((from, options) => {
    opener.current = from;
    setCallShown(!!options?.call);
    setOpen(true);
    // Shown after React renders the thread inside; focus starts on Close.
    requestAnimationFrame(() => {
      if (!dialog.current?.open) dialog.current?.showModal();
      dialog.current?.querySelector<HTMLButtonElement>(".guardian-panel-close")?.focus();
    });
  }, []);

  const close = () => dialog.current?.close();

  return (
    <PanelContext.Provider value={openPanel}>
      {children}
      <dialog
        ref={dialog}
        className="guardian-panel"
        aria-labelledby={titleId}
        onClose={() => {
          setOpen(false);
          opener.current?.focus();
        }}
        // A click on the backdrop (the dialog itself, outside its panel) closes it.
        onClick={(event) => event.target === event.currentTarget && close()}
      >
        {open && <Thread titleId={titleId} close={close} callShown={callShown} showCall={() => setCallShown(true)} />}
      </dialog>
    </PanelContext.Provider>
  );
}

function Thread({
  titleId,
  close,
  callShown,
  showCall,
}: {
  titleId: string;
  close: () => void;
  callShown: boolean;
  showCall: () => void;
}) {
  const hoursId = useId();
  return (
    <div className="guardian-panel-body">
      <header className="guardian-panel-header">
        <span className="avatar" aria-hidden="true">
          {GUARDIAN_INITIALS}
        </span>
        <div>
          <h2 id={titleId}>{GUARDIAN.name}</h2>
          <p>Your named Guardian</p>
        </div>
        <button type="button" className="btn-small guardian-panel-close" onClick={close}>
          <X size={16} aria-hidden="true" />
          Close
        </button>
      </header>

      <ol className="guardian-thread" aria-label={`Conversation with ${GUARDIAN.name}`}>
        <li className="guardian-message">
          <span className="visually-hidden">{GUARDIAN.name}: </span>
          <p>Hi Ana. I went through your Agent's draft for {ACTIVE_EVENT.name}.</p>
        </li>
        <li className="guardian-message">
          <span className="visually-hidden">{GUARDIAN.name}: </span>
          <GuardianTip afterApply={close} />
        </li>
      </ol>

      <footer className="guardian-panel-foot">
        {callShown && (
          <p id={hoursId} className="guardian-call-note" role="status">
            {GUARDIAN.name} takes calls {GUARDIAN.callHours}. Bash's ops centre covers the night.
          </p>
        )}
        <button
          type="button"
          className="btn-small"
          aria-expanded={callShown}
          aria-controls={callShown ? hoursId : undefined}
          onClick={showCall}
        >
          <Phone size={16} aria-hidden="true" />
          Call
        </button>
      </footer>
    </div>
  );
}
