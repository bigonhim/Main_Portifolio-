"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { sendMessage, type MessageState } from "@/app/actions";
import { person } from "@/content/site";
import { Plot } from "./Plot";
import { usePlotter } from "./PlotterProvider";

const empty: MessageState = { status: "idle", values: { name: "", email: "", message: "" } };

/** A message to Achim. The sender is thanked with a flower grown from their name. */
export function MessageForm() {
  // A new key starts a fresh form.
  const [round, setRound] = useState(0);
  return <Message key={round} another={() => setRound(round + 1)} />;
}

function Message({ another }: { another: () => void }) {
  const [{ status, note, values }, send, sending] = useActionState(sendMessage, empty);

  if (status === "sent") return <Thanks name={values.name.split(" ")[0].slice(0, 18)} another={another} />;

  const mail = `mailto:${person.email}?subject=${encodeURIComponent(`Message from ${values.name}`)}&body=${encodeURIComponent(values.message)}`;
  return (
    <form className="message" action={send}>
      <h3>Send me a message</h3>
      <label htmlFor="name">Your name</label>
      <input id="name" name="name" autoComplete="name" maxLength={80} required defaultValue={values.name} />
      <label htmlFor="email">Your email</label>
      <input id="email" name="email" type="email" autoComplete="email" maxLength={200} required defaultValue={values.email} />
      <label htmlFor="message">Message</label>
      <textarea id="message" name="message" rows={5} maxLength={5000} required defaultValue={values.message} />
      <div className="trap" aria-hidden="true">
        <label htmlFor="website">Leave this empty</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <button className="btn solid" type="submit" disabled={sending}>
        {sending ? "Sending" : "Send message"}
      </button>
      <p className="note" role="status">
        {!sending && note}
        {!sending && status === "failed" && (
          <>
            {" "}
            <a href={mail}>Send it from your email app</a> instead. Your words are already filled in.
          </>
        )}
      </p>
    </form>
  );
}

function Thanks({ name, another }: { name: string; another: () => void }) {
  const { growFlower } = usePlotter();
  const canvas = useRef<HTMLCanvasElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    if (canvas.current) growFlower(name, canvas.current);
    // Grow it once, when the thanks appear.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="thanks">
      <h3 tabIndex={-1} ref={heading}>
        Thank you, {name}
      </h3>
      <p>Your message is on its way to me. Here is a flower grown from your name.</p>
      <Plot name="guest" ref={canvas} label={`A flower drawn from the name ${name}`} />
      <button type="button" className="btn" onClick={another}>
        Write another message
      </button>
    </div>
  );
}
