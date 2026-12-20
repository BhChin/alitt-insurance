import { copy, offices, telHref } from "@/content/site";
import { isPlaceholder } from "@/content/placeholder";
import { Copy } from "@/components/copy/Copy";
import { Text } from "@/components/copy/Text";
import { MarginNote } from "@/components/annotate/Marks";
import { FieldBox } from "@/components/form/FieldBox";
import { Portrait } from "@/components/form/Portrait";
import images from "@/content/images.json";
import { digits } from "@/lib/layout";
import { Clause } from "./Clause";

type Person = (typeof copy.parties.people)[number];
type Pic = { src: string; width: number; height: number };

const portraitHatch = {
  backgroundImage: "repeating-linear-gradient(135deg, transparent 0 9px, rgba(16,18,20,0.18) 9px 10px)",
};

/** The one-ink print of this person's photo from the agency's site, if it has one (scripts/images.mjs). */
const portraitOf = (id: string): Pic | undefined => (images as Record<string, Pic>)[id];

/**
 * § 5 Parties, on pink: exactly two "Party to this agreement" records, one
 * per person in content/site.ts (pass-3 brief B5). Each has that person's
 * office, direct line and email as field boxes with tel: and mailto: links;
 * the email box spans the card and never breaks inside the address, and
 * licence and phone are set in Plex Sans with tabular figures (pass-4 §4, §5).
 * The portrait is the agency's own photo of the person, cropped and printed
 * in one ink, attached inside the photo box (pass-5 brief §3); anyone without
 * a photo on the agency's site keeps the hatched placeholder (no generated
 * people, brief §11). The margin note stays a marked blank until they write
 * it themselves.
 */
export function Parties() {
  const people = copy.parties.people;
  return (
    <Clause n={5} heading="parties.heading">
      <Copy as="p" k="parties.intro" className="max-w-measure" />
      <ol className="mt-12 space-y-12 md:mt-16 md:space-y-16">
        {people.map((person, i) => (
          <li key={person.id}>
            <PartyRecord person={person} index={i} />
          </li>
        ))}
      </ol>
    </Clause>
  );
}

const link = "text-ink underline decoration-1 underline-offset-[0.18em] hover:text-pen";

function PartyRecord({ person, index }: { person: Person; index: number }) {
  const f = copy.parties.fields;
  const office = offices.find((o) => o.id === person.office)!;
  const noteIsReal = !isPlaceholder(person.note);
  const pic = portraitOf(person.id);
  const role: string = person.role;

  return (
    <article
      aria-labelledby={`${person.id}-name`}
      className="grid max-w-4xl gap-5 border border-ink p-4 sm:grid-cols-[minmax(0,10rem)_minmax(0,1fr)] md:grid-cols-[minmax(0,12rem)_minmax(0,1fr)] md:p-5"
    >
      <p className="furniture col-span-full">
        <Copy k="parties.recordLabel" /> · No. {index + 1}
      </p>

      {pic ? (
        <div className="grid aspect-[4/5] w-full max-w-[9rem] place-items-center border border-ink p-2 sm:max-w-none" style={portraitHatch}>
          <Portrait src={pic.src} width={pic.width} height={pic.height} alt={`${person.name}, ${role}`} />
        </div>
      ) : (
        <div
          role="img"
          aria-label={`${f.portrait.plain}: placeholder`}
          className="grid aspect-[4/5] w-full max-w-[9rem] place-items-center border border-ink sm:max-w-none"
          style={portraitHatch}
        >
          <span className="furniture bg-paper-pink px-1.5 py-0.5">
            <Copy value={f.portrait} />
          </span>
        </div>
      )}

      <div className="grid min-w-0 content-start gap-3">
        <FieldBox label={<>1. <Copy value={f.name} /></>}>
          <p id={`${person.id}-name`} className="big-print text-[clamp(1.4rem,2.6vw,2.1rem)] leading-tight">
            <Text>{person.name}</Text>
          </p>
        </FieldBox>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          <FieldBox label={<>2. <Copy value={f.role} /></>}>
            <p>
              <Text>{person.role}</Text>
            </p>
          </FieldBox>
          <FieldBox label={<>3. <Copy value={person.since.label} /></>}>
            <p>
              <Text>{person.since.value}</Text>
            </p>
          </FieldBox>
          <FieldBox label={<>4. <Copy value={f.licence} /></>}>
            <p className={digits} data-licence={person.id}>
              <Text>{person.licence}</Text>
            </p>
          </FieldBox>
        </div>
        <div className="grid gap-3 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          <FieldBox label={<>5. <Copy value={f.office} /></>}>
            <p className="font-medium">{office.town}</p>
            <p className="text-[15px] leading-snug">
              {office.street}
              <br />
              {office.city}
            </p>
          </FieldBox>
          <FieldBox label={<>6. <Copy value={f.phone} /></>}>
            <p className={digits}>
              <a href={telHref(person.phone)} className={link}>
                {person.phone}
              </a>
            </p>
          </FieldBox>
          {/* Full card width, and the address is one unbreakable word: it never splits as "gmail.c / om". */}
          <FieldBox className="md:col-span-2" label={<>7. <Copy value={f.email} /></>}>
            <p className="min-w-0 overflow-hidden text-ellipsis whitespace-nowrap [overflow-wrap:normal]">
              <a href={`mailto:${person.email}`} className={link} data-email={person.id}>
                {person.email}
              </a>
            </p>
          </FieldBox>
        </div>
        {person.line ? <Copy as="p" value={person.line} className="text-[17px]" /> : null}
        {/* Their own note, in their own hand, once they've written one. Until then, a marked blank. */}
        {noteIsReal ? (
          <MarginNote className="mt-1">{person.note}</MarginNote>
        ) : (
          <p className="text-[14px]">
            <Text>{person.note}</Text>
          </p>
        )}
      </div>
    </article>
  );
}
