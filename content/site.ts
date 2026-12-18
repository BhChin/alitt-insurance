import { PLACEHOLDER } from "./placeholder";

/**
 * Every word on the site lives here.
 *
 * Rules (build brief §2 and §6):
 * - Every heading and paragraph is a Register pair: { legal, plain }.
 * - The legalese is the SAME statement in formal language. Never parody,
 *   never a coverage term Alitt has not confirmed.
 * - Every business fact comes from ALITT_FACTS.md (the agency's own published
 *   details) or is a PLACEHOLDER() call until the client supplies it.
 *   No testimonials, no stats, nothing inferred.
 * - {n}-style tokens are filled in by <Copy vars={...}>.
 *
 * Copy here has NOT been through compliance review (brief §12, question 4).
 */

export type Register = "legal" | "plain";
export type Reg = { legal: string; plain: string };

/* ------------------------------------------------------------------ */
/* Facts: client-supplied only.                                        */
/* ------------------------------------------------------------------ */

export const facts = {
  agencyName: "Alitt Insurance",
  agencyType: "an independent insurance agency",
  founded: "1986",
  statesLicensed: PLACEHOLDER("STATES LICENSED"),
  /** From the facts file. */
  serviceArea: "Serving Southern California since 1986.",
  fax: "760-683-3353",
  claimsPhone: PLACEHOLDER("CLAIMS PHONE"),
  hours: PLACEHOLDER("OFFICE HOURS"),
  claimsHours: PLACEHOLDER("CLAIMS LINE HOURS"),
  formDelivery: PLACEHOLDER("WHERE QUOTE REQUESTS ARE DELIVERED"),
  privacyNotice: PLACEHOLDER("PRIVACY NOTICE, APPROVED BY COMPLIANCE"),
} as const;

/**
 * Both offices (ALITT_FACTS.md). Neither is "principal": the agency hasn't
 * said which is primary, so they are always shown together, in this order.
 * Each phone is the direct line of the agent based at that office.
 */
export const offices = [
  {
    id: "escondido",
    town: "Escondido",
    street: "555 W. Country Club Lane, Ste C-184",
    city: "Escondido, CA 92026",
    phone: "760-510-0009",
    agent: "Beth Ann Alitt",
  },
  {
    id: "el-cajon",
    town: "El Cajon",
    street: "2840 Fletcher Parkway, Suite 226",
    city: "El Cajon, CA 92020",
    phone: "619-354-7544",
    agent: "Andrew Hernandez",
  },
] as const;

/** `tel:` href from a printed number. */
export const telHref = (n: string) => `tel:+1${n.replace(/\D/g, "")}`;

/** The 30 carriers on the agency's Carriers page, in the order listed there (ALITT_FACTS.md). */
export const carriers = [
  "Kemper Prime",
  "Travelers",
  "Aetna",
  "Allied",
  "GeoVera",
  "The Hartford",
  "WeAreFlood",
  "Hagerty",
  "Lloyd's of London",
  "Blue Shield",
  "Colony",
  "MAPFRE",
  "Anthem",
  "American Modern",
  "Zurich",
  "Commerce West",
  "Mercury",
  "Chubb Personal Insurance",
  "Cigna",
  "CatCoverage/NCIP",
  "Scottsdale",
  "CNA",
  "Hippo",
  "USLI",
  "Liberty Mutual",
  "HealthNet",
  "Lexington",
  "California FAIR Plan",
  "Pacific Specialty",
  "Safeco",
] as const;

/** The best-known names, which the highlighter marks in Plain English (pass-3 brief B2). */
export const carriersMarked: readonly string[] = ["Travelers", "The Hartford", "Lloyd's of London", "Liberty Mutual", "Safeco"];

/** Form codes, printed bottom-left of every section. Edition date is the build month. */
export const formEdition = "12/26";
export const formCode = (n: number) => `FORM AL-${String(n).padStart(3, "0")} (${formEdition})`;

/* ------------------------------------------------------------------ */
/* Sections: the clause index used by headers, tabs and the fine print. */
/* ------------------------------------------------------------------ */

export const sections = [
  { n: 0, id: "declarations", clause: "Declarations", tab: "Top", ground: "original" },
  { n: 1, id: "insuring-agreement", clause: "Insuring Agreement", tab: "Who we are", ground: "original" },
  { n: 2, id: "coverages", clause: "Coverages", tab: "Coverages", ground: "original" },
  { n: 3, id: "exclusions", clause: "Exclusions", tab: "Exclusions", ground: "canary" },
  { n: 4, id: "conditions", clause: "Conditions: Duties After Loss", tab: "Claims", ground: "canary" },
  { n: 5, id: "parties", clause: "Parties", tab: "Parties", ground: "pink" },
  { n: 6, id: "signatures", clause: "Signatures", tab: "Sign here", ground: "pink" },
] as const;

export type SectionId = (typeof sections)[number]["id"];
export type Ground = (typeof sections)[number]["ground"];

/* ------------------------------------------------------------------ */
/* Copy                                                                */
/* ------------------------------------------------------------------ */

export const copy = {
  meta: {
    title: "Alitt Insurance: the big print",
    description:
      "An insurance site that opens on the fine print and reads it out loud: what we cover, what we don't, and what to do when something goes wrong.",
  },

  header: {
    skip: { legal: "Proceed to the principal content", plain: "Skip to content" },
    legalLabel: { legal: "Legalese", plain: "Legalese" },
    plainLabel: { legal: "Plain English", plain: "Plain English" },
  },

  hero: {
    /** `knockout` must appear verbatim in both registers: the highlighter lands on it. */
    knockout: "big print",
    headline: {
      legal: "The fine print has been set as the big print.",
      plain: "We made the fine print the big print.",
    },
    lede: {
      legal:
        "Each clause of this document is stated in plain terms and may be restated in formal terms by operation of the switch above.",
      plain: "Every page of this site says what it means. Flip the switch up top to read it the way a policy would.",
    },
    cta: { legal: "Request a quotation", plain: "Get a quote" },
    /** The corner readout: the apparent size of the target sentence, in points. */
    readout: { legal: "Type size", plain: "Type size" },
    hint: { legal: "Continue to scroll. The text will be enlarged.", plain: "Scroll. It gets bigger." },
  },

  agreement: {
    heading: { legal: "Insuring Agreement", plain: "Who we are" },
    body: {
      legal: `${facts.agencyName} (the "Agency") is ${facts.agencyType}. Before any policy is bound, the Agency undertakes to explain to the Named Insured what the policy covers, what it excludes, and what the Named Insured must do after a loss.`,
      plain: `${facts.agencyName} is ${facts.agencyType}. Before you buy anything, we'll tell you what it covers, what it doesn't, and what you'd do on the worst day. In that order, in words you'd use yourself.`,
    },
    fields: {
      founded: { legal: "Date of establishment", plain: "Founded" },
      carriers: { legal: "Companies represented", plain: "Carriers we work with" },
      states: { legal: "Jurisdictions of licensure", plain: "States licensed" },
    },
    carriersValue: { legal: "{n}, as scheduled below", plain: "{n}, all listed below" },
    scheduleHeading: { legal: "Schedule of Companies Represented", plain: "The companies we can quote" },
  },

  coverages: {
    heading: { legal: "Coverages", plain: "What we can cover" },
    intro: {
      legal:
        "The lines of coverage for which the Agency may obtain quotations are scheduled below. The Applicant may select any of them for quotation.",
      plain: "These are the kinds of insurance we can quote. Tick the ones you want a price on.",
    },
    columns: {
      select: { legal: "Select", plain: "Tick" },
      line: { legal: "Line of coverage", plain: "Type of insurance" },
      detail: { legal: "Description", plain: "What it's for" },
    },
    /**
     * The five lines on the agency's own quote form (pass-3 brief B1). Each
     * description says what that KIND of insurance is generally for: no
     * limits, prices, eligibility, or claims about Alitt's own policies.
     */
    lines: [
      {
        id: "auto",
        name: { legal: "Automobile", plain: "Auto" },
        detail: {
          legal:
            "Automobile insurance generally responds to liability arising from the ownership or use of a motor vehicle and, where selected, to physical damage to the vehicle itself.",
          plain: "Car insurance is generally for damage or injuries you cause with your car, and, if you choose, damage to the car itself.",
        },
      },
      {
        id: "home",
        name: { legal: "Homeowners", plain: "Home" },
        detail: {
          legal:
            "Homeowners insurance generally insures an owner-occupied dwelling, the personal property within it, and the personal liability of its owner.",
          plain: "Home insurance is generally for the house you own and live in, the things in it, and your liability if someone is hurt there.",
        },
      },
      {
        id: "condo",
        name: { legal: "Condominium unit-owners", plain: "Condo" },
        detail: {
          legal:
            "Condominium insurance generally insures the unit owner's interior, personal property and liability, being matters outside the association's master policy.",
          plain: "Condo insurance is generally for the inside of your unit, your things and your liability. The building is usually the association's policy.",
        },
      },
      {
        id: "renters",
        name: { legal: "Renters", plain: "Renters" },
        detail: {
          legal: "Renters insurance generally insures a tenant's personal property and personal liability. It does not insure the building.",
          plain: "Renters insurance is generally for your belongings and your liability. Your landlord's policy covers the building, not your things.",
        },
      },
      {
        id: "rental-property",
        name: { legal: "Rental dwelling", plain: "Rental property" },
        detail: {
          legal: "Rental property insurance generally insures a dwelling held for rental to others and the owner's liability arising from it.",
          plain: "Rental property insurance is generally for a home you rent out to someone else, and your liability as its owner.",
        },
      },
    ],
    /**
     * Collapsed groups under the five main rows (pass-3 brief B1; lists from
     * pass-4 brief §2, as published on the agency's current site). Each
     * description, like the five above, says what that KIND of insurance is
     * generally for: no limits, prices, eligibility, or claims about Alitt's
     * own policies. The count on each closed group is computed from `lines`.
     */
    groups: [
      {
        id: "more-personal",
        name: { legal: "Further personal lines", plain: "More personal lines" },
        lines: [
          {
            id: "earthquake",
            name: { legal: "Earthquake", plain: "Earthquake" },
            detail: {
              legal:
                "Earthquake insurance generally insures a dwelling and its contents against loss caused by earth movement, a peril homeowners policies generally exclude.",
              plain: "Earthquake insurance is generally for damage to your home and belongings from an earthquake, which home insurance generally leaves out.",
            },
          },
          {
            id: "flood",
            name: { legal: "Flood", plain: "Flood" },
            detail: {
              legal:
                "Flood insurance generally insures a building and its contents against loss caused by flooding, a peril homeowners policies generally exclude.",
              plain: "Flood insurance is generally for damage from rising water, which home insurance generally doesn't cover.",
            },
          },
          {
            id: "personal-umbrella",
            name: { legal: "Personal umbrella", plain: "Personal Umbrella" },
            detail: {
              legal:
                "Personal umbrella insurance generally provides liability limits in excess of those carried under the insured's underlying automobile and homeowners policies.",
              plain: "Umbrella insurance generally adds extra liability protection on top of what your auto and home policies already carry.",
            },
          },
          {
            id: "personal-liability",
            name: { legal: "Personal liability", plain: "Personal Liability" },
            detail: {
              legal:
                "Personal liability insurance generally responds to claims for bodily injury or property damage for which the insured is held legally responsible.",
              plain: "Personal liability insurance is generally for claims that you're responsible for someone's injury or for damage to their property.",
            },
          },
          {
            id: "motorcycle",
            name: { legal: "Motorcycle", plain: "Motorcycle" },
            detail: {
              legal:
                "Motorcycle insurance generally responds to liability arising from the use of a motorcycle and, where selected, to physical damage to the motorcycle itself.",
              plain: "Motorcycle insurance is generally for damage or injuries you cause on your bike and, if you choose, damage to the bike itself.",
            },
          },
          {
            id: "boat",
            name: { legal: "Watercraft", plain: "Boat" },
            detail: {
              legal: "Watercraft insurance generally insures a boat, its equipment, and the owner's liability arising from its operation.",
              plain: "Boat insurance is generally for the boat, the gear on it, and your liability while it's on the water.",
            },
          },
          {
            id: "rv",
            name: { legal: "Recreational vehicle", plain: "Recreational Vehicle (RV)" },
            detail: {
              legal:
                "Recreational vehicle insurance generally responds to liability arising from the use of a motorhome or travel trailer and, where selected, to physical damage to the vehicle.",
              plain: "RV insurance is generally for a motorhome or travel trailer: damage or injuries you cause with it and, if you choose, the vehicle itself.",
            },
          },
          {
            id: "powersports",
            name: { legal: "Personal watercraft, snowmobile and all-terrain vehicle", plain: "Jetski, Snowmobile and ATV" },
            detail: {
              legal:
                "Powersports insurance generally insures a personal watercraft, snowmobile or all-terrain vehicle against physical damage, together with the owner's liability arising from its use.",
              plain: "This kind of insurance is generally for a jetski, snowmobile or ATV: the machine itself, and your liability while you ride it.",
            },
          },
          {
            id: "mobile-home",
            name: { legal: "Mobile home", plain: "Mobile Home" },
            detail: {
              legal: "Mobile home insurance generally insures a manufactured or mobile home, the personal property within it, and the owner's personal liability.",
              plain: "Mobile home insurance is generally for a manufactured or mobile home, the things in it, and your liability.",
            },
          },
          {
            id: "short-term-rental",
            name: { legal: "Vacation and short-term rental", plain: "Vacation and Short-Term Rentals" },
            detail: {
              legal:
                "Short-term rental insurance generally insures a dwelling let to guests for short periods, together with the owner's liability arising from that use.",
              plain: "Short-term rental insurance is generally for a home you rent to guests by the night or the week, and your liability as its host.",
            },
          },
          {
            id: "flip-homes",
            name: { legal: "Dwelling under renovation for resale", plain: "Flip Homes" },
            detail: {
              legal:
                "Insurance for a dwelling under renovation for resale generally insures the building during the period of the work, including while it stands unoccupied.",
              plain: "Flip insurance is generally for a house you're fixing up to sell, including the time it sits empty while the work is done.",
            },
          },
          {
            id: "vacant-properties",
            name: { legal: "Vacant property", plain: "Vacant Properties" },
            detail: {
              legal:
                "Vacant property insurance generally insures a building that stands unoccupied for an extended period, which a standard policy generally ceases to cover.",
              plain: "Vacant property insurance is generally for a building nobody is living or working in, which a standard policy generally stops covering after a while.",
            },
          },
          {
            id: "vacant-land",
            name: { legal: "Vacant land", plain: "Vacant Land" },
            detail: {
              legal: "Vacant land insurance generally responds to the owner's liability for injury occurring on land with no structure upon it.",
              plain: "Vacant land insurance is generally for your liability if someone is hurt on land you own that has nothing built on it.",
            },
          },
        ],
      },
      {
        id: "commercial",
        name: { legal: "Commercial lines", plain: "Commercial" },
        lines: [
          {
            id: "business-owners",
            name: { legal: "Business owners", plain: "Business Owners" },
            detail: {
              legal: "A business owners policy generally combines commercial property and general liability coverage for a small or medium-sized business.",
              plain: "A business owners policy generally bundles property and liability insurance for a small or medium-sized business.",
            },
          },
          {
            id: "workers-compensation",
            name: { legal: "Workers compensation", plain: "Workers Compensation" },
            detail: {
              legal:
                "Workers compensation insurance generally provides medical and wage benefits to employees injured in the course of their employment, as state law requires.",
              plain: "Workers comp is generally for employees hurt on the job: their medical care and lost wages, as state law requires.",
            },
          },
          {
            id: "general-liability",
            name: { legal: "Commercial general liability", plain: "General Liability" },
            detail: {
              legal:
                "Commercial general liability insurance generally responds to claims against a business for bodily injury or property damage arising from its operations.",
              plain: "General liability insurance is generally for claims that your business injured someone or damaged their property.",
            },
          },
          {
            id: "commercial-auto",
            name: { legal: "Commercial automobile", plain: "Commercial Auto" },
            detail: {
              legal:
                "Commercial automobile insurance generally responds to liability arising from vehicles used in a business and, where selected, to physical damage to those vehicles.",
              plain: "Commercial auto insurance is generally for vehicles used for work: damage or injuries caused with them and, if you choose, the vehicles themselves.",
            },
          },
          {
            id: "commercial-umbrella",
            name: { legal: "Commercial liability umbrella", plain: "Commercial Liability Umbrella" },
            detail: {
              legal: "A commercial liability umbrella generally provides liability limits in excess of those carried under a business's underlying liability policies.",
              plain: "A commercial umbrella generally adds extra liability protection on top of your business's other liability policies.",
            },
          },
          {
            id: "venue",
            name: { legal: "Venue", plain: "Venue" },
            detail: {
              legal: "Venue insurance generally responds to the liability of the owner or operator of premises hired out for gatherings.",
              plain: "Venue insurance is generally for the owner or operator of a space that's rented out for gatherings.",
            },
          },
          {
            id: "event",
            name: { legal: "Special event", plain: "Event (tent sales, fairs, kiosks)" },
            detail: {
              legal: "Special event insurance generally responds to liability arising from a short-term event, such as a tent sale, a fair or a kiosk.",
              plain: "Event insurance is generally for liability at a short-term event, like a tent sale, a fair or a kiosk.",
            },
          },
        ],
      },
      {
        id: "medical-life",
        name: { legal: "Medical and life lines", plain: "Medical and life" },
        lines: [
          {
            id: "health",
            name: { legal: "Health", plain: "Health" },
            detail: {
              legal: "Health insurance generally pays for medical care received by the insured, subject to the terms of the plan.",
              plain: "Health insurance is generally for your medical care, under the terms of the plan.",
            },
          },
          {
            id: "group-health",
            name: { legal: "Group health", plain: "Group Health" },
            detail: {
              legal: "Group health insurance generally provides medical coverage to the employees of a business under a single plan held by the employer.",
              plain: "Group health insurance is generally for a business's employees, under one plan the employer holds.",
            },
          },
          {
            id: "life",
            name: { legal: "Life", plain: "Life" },
            detail: {
              legal: "Life insurance generally pays a stated sum to the named beneficiary upon the death of the insured.",
              plain: "Life insurance generally pays the people you name a set amount when you die.",
            },
          },
        ],
      },
    ],
    groupCount: { legal: "{n} further", plain: "{n} more" },
    /** Services the agency arranges that are not insurance. No checkboxes. */
    notInsurance: {
      heading: { legal: "Services other than insurance", plain: "Not insurance, but we can arrange it" },
      items: [
        { legal: "Home warranties", plain: "Home warranties" },
        { legal: "Identity theft services", plain: "Identity theft services" },
        { legal: "Legal services", plain: "Legal services" },
      ],
      legalShield: {
        legal: "The legal and identity theft services are subscriptions provided by LegalShield and are not contracts of insurance.",
        plain: "The legal and identity theft services are LegalShield subscriptions, not insurance policies.",
      },
    },
    summaryEmpty: {
      legal: "Selections, if any, are carried to the Signatures clause (§ 6) and submitted with the Applicant's request.",
      plain: "Anything you tick here comes with you to the form in § 6.",
    },
    summary: {
      legal: "The Applicant has selected {n} of {total} lines of coverage. Selections are carried to the Signatures clause (§ 6).",
      plain: "You ticked {n} of {total}. They're already on your form in § 6.",
    },
    /** The sticky slip at the bottom of the viewport while § 2 is on screen. */
    slip: {
      legal: "{n} selected. Proceed to § 6",
      plain: "{n} ticked. Take them to § 6",
    },
  },

  exclusions: {
    heading: {
      legal: "Exclusions: matters the Agency will not represent as covered",
      plain: "What we will not pretend is covered.",
    },
    intro: {
      legal:
        "Every policy of insurance contains exclusions. The Agency sets out the following for the Named Insured's attention before a policy is bound, and not after a loss.",
      plain: "Every policy has things it doesn't cover. We'd rather you read them here than find them after something goes wrong.",
    },
    /** Brief §12 question 3: this list needs a real answer from a licensed agent. */
    items: [
      { legal: PLACEHOLDER("EXCLUSION 1, FORMAL, FROM A LICENSED AGENT"), plain: PLACEHOLDER("EXCLUSION 1, PLAIN") },
      { legal: PLACEHOLDER("EXCLUSION 2, FORMAL, FROM A LICENSED AGENT"), plain: PLACEHOLDER("EXCLUSION 2, PLAIN") },
      { legal: PLACEHOLDER("EXCLUSION 3, FORMAL, FROM A LICENSED AGENT"), plain: PLACEHOLDER("EXCLUSION 3, PLAIN") },
      { legal: PLACEHOLDER("EXCLUSION 4, FORMAL, FROM A LICENSED AGENT"), plain: PLACEHOLDER("EXCLUSION 4, PLAIN") },
    ],
    caveat: {
      legal: "This schedule does not amend any policy. The exclusions stated in the policy itself control.",
      plain: "This list isn't your policy. If they ever disagree, your policy wins.",
    },
    stamp: "Nothing redacted",
    /** Screen-reader-only hint for the bars; they never hide text from assistive tech. */
    barHint: {
      legal: "Each item is shown beneath a bar that lifts on scroll, focus or selection.",
      plain: "Each line starts under a black bar. It lifts when you scroll to it, point at it, tap it or tab to it.",
    },
  },

  conditions: {
    heading: { legal: "Conditions: Duties After Loss", plain: "When something goes wrong" },
    intro: {
      legal: "In the event of a loss, the following steps are recommended to the Named Insured.",
      plain: "Three things, in this order.",
    },
    steps: [
      {
        title: { legal: "Safety and record", plain: "Get safe." },
        body: {
          legal:
            "The Named Insured should first secure the safety of all persons and, where reasonably practicable, photograph the damaged property before it is moved or repaired.",
          plain: "Make sure everyone is safe. If you can, take photos of the damage before anything is moved or fixed.",
        },
      },
      {
        title: { legal: "Notice to the Agency", plain: "Call us first." },
        body: {
          legal: "The Agency shall, upon notice of loss, assist the Named Insured in the presentation of the claim to the Company.",
          plain: "When something goes wrong, call us first. We file the claim with you.",
        },
      },
      {
        title: { legal: "Records of expense", plain: "Keep a paper trail." },
        body: {
          legal:
            "The Named Insured should retain receipts for expenses incurred following the loss and keep a record of communications concerning the claim, which may be requested in its adjustment.",
          plain: "Keep receipts for anything you pay for after the loss, and note who you spoke to and when. You may be asked for them.",
        },
      },
    ],
    phoneLabel: { legal: "Claims telephone", plain: "Claims line" },
    hoursLabel: { legal: "Hours of attendance", plain: "When it's answered" },
  },

  parties: {
    heading: { legal: "Parties", plain: "Who you'll deal with" },
    intro: {
      legal: "The following persons are parties to this agreement on behalf of the Agency.",
      plain: "The people behind the policy.",
    },
    recordLabel: { legal: "Party to this agreement", plain: "Party to this agreement" },
    fields: {
      name: { legal: "Name", plain: "Name" },
      role: { legal: "Capacity", plain: "Role" },
      licence: { legal: "Licence number", plain: "Licence no." },
      office: { legal: "Office", plain: "Office" },
      phone: { legal: "Direct telephone", plain: "Direct line" },
      email: { legal: "Electronic mail", plain: "Email" },
      portrait: { legal: "Portrait", plain: "Portrait" },
    },
    /**
     * Everything here is from the agency's own site (ALITT_FACTS.md, Dec 2026).
     * Notes stay placeholders: they must be in the person's own words.
     * Portraits are still to be supplied (brief §10). `licence` is the
     * individual's licence number (issuing state not yet confirmed).
     * `since` is a different fact per person: Beth's licence year, and the
     * year Andrew joined (his licence year is not published).
     */
    people: [
      {
        id: "party-1",
        name: "Beth Ann Alitt",
        role: "Owner",
        since: { label: { legal: "Licensed since", plain: "Licensed since" }, value: "1986" },
        line: { legal: "Engaged in the insurance industry since 1985.", plain: "In the insurance business since 1985." },
        licence: "0752419",
        office: "escondido",
        phone: "760-510-0009",
        email: "beth@alittinsurance.com",
        note: PLACEHOLDER("MARGIN NOTE, IN THEIR OWN WORDS"),
      },
      {
        id: "party-2",
        name: "Andrew Hernandez",
        role: "Licensed agent",
        since: { label: { legal: "With the Agency since", plain: "With the agency since" }, value: "2010" },
        line: null,
        licence: "0H10320",
        office: "el-cajon",
        phone: "619-354-7544",
        /** The facts file asks whether this Gmail address should appear; pass 3 says show it. Flagged in the report. */
        email: "andrewhinsurance@gmail.com",
        note: PLACEHOLDER("MARGIN NOTE, IN THEIR OWN WORDS"),
      },
    ],
  },

  signatures: {
    heading: { legal: "Signatures", plain: "Sign here" },
    intro: {
      legal: "The Applicant may complete the fields below. The Agency will respond to the Applicant at the address given.",
      plain: "Fill in what you can and we'll get back to you.",
    },
    notBinding: {
      legal: "Submission of this form does not bind, alter or cancel any coverage.",
      plain: "Sending this doesn't start, change or cancel a policy. It's a conversation.",
    },
    fields: {
      name: { legal: "1. Named applicant", plain: "1. Your name" },
      email: { legal: "2. Electronic mail", plain: "2. Email" },
      phone: { legal: "3. Telephone (optional)", plain: "3. Phone (optional)" },
      coverages: { legal: "4. Lines selected in § 2", plain: "4. What you ticked in § 2" },
      remarks: { legal: "5. Remarks", plain: "5. Anything we should know?" },
    },
    coveragesNone: {
      legal: "No lines selected. The Applicant may return to § 2 to make a selection.",
      plain: "Nothing ticked yet. Go back to § 2 if you want a price on something specific.",
    },
    coveragesNoScript: {
      legal: "Any lines selected in § 2 are submitted with this form.",
      plain: "Whatever you ticked in § 2 is sent along with this form.",
    },
    changeLink: { legal: "Amend selection in § 2", plain: "Change in § 2" },
    signatureLine: { legal: "Signature of applicant", plain: "Signature" },
    signatureHint: {
      legal: "The name entered at field 1 is reproduced here.",
      plain: "Type your name in field 1 and it signs here.",
    },
    submit: { legal: "Execute and deliver", plain: "Sign and send" },
    /** Shown in place of sending while the form has no agreed destination. Nothing leaves the page. */
    previewNotice: {
      legal: "This is a preview. The form is not connected yet.",
      plain: "This is a preview. The form is not connected yet.",
    },
  },

  colophon: {
    heading: { legal: "Colophon", plain: "Small print, honestly" },
    licence: { legal: "Licence numbers", plain: "Licences" },
    office: { legal: "Office", plain: "Office" },
    fax: { legal: "Facsimile (both offices)", plain: "Fax (both offices)" },
    hours: { legal: "Hours of business", plain: "Hours" },
    type: {
      legal:
        "This document is set in Besley, IBM Plex Sans and IBM Plex Mono, with margin notes in Nanum Pen Script, and contains no stock photography or generated imagery.",
      plain:
        "Set in Besley, IBM Plex Sans and IBM Plex Mono, with margin notes in Nanum Pen Script. No stock photos, no generated images.",
    },
    privacy: { legal: "Privacy notice", plain: "Privacy" },
  },
} as const;

export type Copy = typeof copy;

/* ------------------------------------------------------------------ */
/* Margin notes (pass-2 brief §4)                                       */
/*                                                                      */
/* Written by hand in the margin, in Plain English only: the Legalese   */
/* register has no annotations at all, so these are plain strings, not */
/* Register pairs. Keep them to things a helpful agent would write.     */
/* ------------------------------------------------------------------ */

export const notes = {
  hero: "start here",
  agreement: "this matters more than people think",
  carriers: "we compare these for you",
  coverages: "tick what you have, we'll ask about the rest",
  exclusions: "everyone skips this page. don't.",
  claims: "save this now, not later",
  signatures: "nothing is bound by signing this",
} as const;

/** Phrases the highlighter marks. Each must appear verbatim in the plain copy it marks. */
export const marked = {
  exclusions: "your policy wins",
} as const;

/** Phrases the pen circles. The § 1 one must appear verbatim in the copy, and stays on one line. */
export const circled = {
  agreement: "independent insurance agency",
} as const;

/** Every tickable line in § 2: the five main rows, then each group's rows. */
export type CoverageLine = { readonly id: string; readonly name: Reg; readonly detail: Reg };
export const allCoverageLines: readonly CoverageLine[] = [
  ...copy.coverages.lines,
  ...copy.coverages.groups.flatMap((g): readonly CoverageLine[] => g.lines),
];
