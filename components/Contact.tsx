import { person } from "@/content/site";
import { MessageForm } from "./MessageForm";
import { Plot } from "./Plot";
import { Sheet } from "./Sheet";

export function Contact() {
  return (
    <Sheet id="contact" heading="hContact">
      <div className="two">
        <div>
          <Plot name="post" label="An envelope addressed to Achim Biegon, with the AB logo as its stamp" />
          <p className="mail">
            <a href={`mailto:${person.email}`}>{person.email}</a>
          </p>
          <p className="links">
            {person.links.map(({ label, href }) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
          </p>
        </div>
        <MessageForm />
      </div>
    </Sheet>
  );
}
