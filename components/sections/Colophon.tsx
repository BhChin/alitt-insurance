import { copy, facts, formCode, offices, telHref } from "@/content/site";
import { Copy } from "@/components/copy/Copy";
import { Text } from "@/components/copy/Text";
import { digits, shell } from "@/lib/layout";

const link = "text-paper-original underline decoration-1 underline-offset-[0.18em] hover:no-underline";

/**
 * Colophon, on ink (pass-3 brief B6): both offices side by side (neither is
 * "principal"), each with its phone; the shared fax; both agents' licence
 * numbers; the service area; hours (still a placeholder); and the typeface
 * admission. The licence wording should be confirmed by the agency for
 * California advertising rules.
 */
export function Colophon() {
  const people = copy.parties.people;
  return (
    <footer aria-labelledby="colophon-heading" className="bg-ink py-16 text-paper-original md:py-20">
      <div className={shell}>
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-paper-original/40 pb-6">
          <div>
            <p className="big-print text-[2rem] leading-none">{facts.agencyName}</p>
            <p className="mt-3 text-[15px]">{facts.serviceArea}</p>
          </div>
          <Copy as="h2" id="colophon-heading" k="colophon.heading" className="furniture" />
        </div>

        <dl className="mt-8 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
          {offices.map((o) => (
            <div key={o.id}>
              <dt className="furniture">
                <Copy k="colophon.office" />: {o.town}
              </dt>
              <dd className="mt-1.5 text-[15px] leading-snug">
                {o.street}
                <br />
                {o.city}
                <br />
                <a href={telHref(o.phone)} className={`${link} ${digits} mt-1 inline-block`}>
                  {o.phone}
                </a>{" "}
                <span className="text-paper-original/80">({o.agent})</span>
              </dd>
            </div>
          ))}
          <div>
            <dt className="furniture">
              <Copy k="colophon.fax" />
            </dt>
            <dd className={`mt-1.5 text-[15px] ${digits}`}>{facts.fax}</dd>
            <dt className="furniture mt-5">
              <Copy k="colophon.hours" />
            </dt>
            <dd className="mt-1.5 text-[15px]">
              <Text>{facts.hours}</Text>
            </dd>
          </div>
          <div>
            <dt className="furniture">
              <Copy k="colophon.licence" />
            </dt>
            <dd className="mt-1.5 text-[15px]">
              <ul className="grid gap-1">
                {people.map((p) => (
                  <li key={p.id}>
                    {p.name}, <Copy value={copy.parties.fields.licence} />{" "}
                    <span className={digits} data-licence-footer={p.id}>
                      {p.licence}
                    </span>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>

        <div className="mt-12 flex flex-col gap-4 text-[15px] md:flex-row md:items-end md:justify-between">
          <Copy as="p" k="colophon.type" className="max-w-[60ch]" />
          <p className="furniture shrink-0">{formCode(7)}</p>
        </div>
      </div>
    </footer>
  );
}
