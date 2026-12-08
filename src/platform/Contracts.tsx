import { ChevronRight } from "lucide-react";
import { useRef } from "react";
import { SINAL_RATE } from "../data";
import { contractsToSign, getFeatures, getPaymentMode } from "../event-state/eventState";
import { useEventState } from "../event-state/store";
import { formatMoney } from "../format";
import { BackLink } from "../ui/BackLink";
import { IncludedPrice, StatusBadge } from "../ui/StatusBadge";
import { ContractButton } from "./ContractDrawer";
import { signedText } from "./contractTerms";
import { SignAllButton } from "./SignAllDialog";
import { TableScroll } from "../ui/TableScroll";
import { StackLabel } from "../ui/StackLabel";

/** Contracts: each feature's Standard contract and its terms, and Review and sign all while any is unsigned. */
export default function Contracts() {
  const state = useEventState();
  const heading = useRef<HTMLHeadingElement>(null);
  const toSign = contractsToSign(state).length;

  return (
    <>
      <BackLink />
      <h1 ref={heading} tabIndex={-1}>
        Contracts
      </h1>
      <div className="page-intro">
        <p>One Standard contract per Event feature, signed when you request it and countersigned when the supplier confirms. Open one to read it in full.</p>
        <p>
          A sinal is {SINAL_RATE * 100}% of the price and counts toward it. Payments under these contracts leave the Wallet by
          Payment mode: {getPaymentMode(state) ?? "not chosen yet"}.
        </p>
      </div>
      {toSign > 0 && (
        <div className="action-line">
          <span>
            Your Agent prepared <span className="numbers">{toSign}</span> contract{toSign === 1 ? "" : "s"}: read them in one
            summary and sign once.
          </span>
          <SignAllButton primary afterSign={() => heading.current?.focus()} />
        </div>
      )}
      <TableScroll label="Contracts">
        <table className="data-table compact-table stack-table row-target">
          <caption className="visually-hidden">Contracts, with their status and who signed</caption>
          <thead>
            <tr>
              <th>Standard contract</th>
              <th>Supplier</th>
              <th className="number">Price</th>
              <th>Feature status</th>
              <th>Signed</th>
              <th className="number">Sinal</th>
              <th>Payment rule</th>
              <th className="row-chevron">
                <span className="visually-hidden">Contract</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {getFeatures(state).map((feature) => (
              <tr key={feature.id}>
                <td className="strong">
                  <ContractButton feature={feature} />
                </td>
                <td className="row-supplier" data-label="Supplier">{feature.choiceName}</td>
                <td className="number" data-label="Price">
                  {feature.includedWithVenue ? <IncludedPrice className="muted-text" /> : formatMoney(feature.price)}
                </td>
                <td className="stack-status">
                  <StackLabel>Feature status</StackLabel>
                  <StatusBadge status={feature.status} />
                </td>
                <td data-label="Signed">{signedText(feature)}</td>
                <td className="number" data-label="Sinal">
                  {feature.requiresSinal ? formatMoney(feature.sinal) : <span className="muted-text">None</span>}
                </td>
                <td data-label="Payment rule">{feature.includedWithVenue ? <span className="muted-text">None</span> : feature.paymentRule}</td>
                <td className="row-chevron">
                  <ChevronRight size={16} aria-hidden="true" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </TableScroll>
    </>
  );
}
