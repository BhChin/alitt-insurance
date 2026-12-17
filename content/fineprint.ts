/**
 * The fine print: the text of the hero's sheet (zoom Layer 0 and Layer 1).
 *
 * Rules (pass-2 brief §3.1):
 * - Every sentence is true, and none of it repeats.
 * - It never states coverage terms, prices, or facts about the agency.
 *   It explains how to read this site, what words usually mean, and what
 *   the site does not do. Policies and the agency speak for themselves.
 * - No placeholders. Business facts live in content/site.ts.
 *
 * One register only: it is texture at 1×, and readable from about 4×.
 */

export type FineClause = {
  /** Run-in heading, printed in mono caps. */
  heading: string;
  paragraphs: string[];
};

/** The sentence the zoom lands on sits inside this notice (see TargetNotice in the hero). */
export const targetNotice = {
  heading: "Important notice. Read this first.",
  before:
    "Documents like this one are usually set small because they are meant to be signed, not read. This one is set small so you can watch it get bigger.",
  after:
    "Nothing on this sheet changes what is said in the large type further down the page, and nothing on it binds you or us to anything. If a sentence here ever seems to say more than the large type does, the large type is the one we meant.",
};

export const fineClauses: FineClause[] = [
  {
    heading: "Sch. A. About this sheet",
    paragraphs: [
      "This sheet is laid out like the declarations page of an insurance policy. A declarations page is usually the first page of a policy. It lists who is insured, the period the policy runs for, the amounts it will pay, and the forms and endorsements that make up the rest of the contract. People tend to skip it because it looks like a form. It is often the most useful page in the whole document.",
      "The boxes along the top of this sheet are empty on purpose. On a real declarations page they would hold a name, a policy number and a policy period. This site is not a policy, so there is nothing to put in them, and we have left them blank rather than fill them with sample numbers that could be mistaken for real ones.",
      "The type on this sheet is small so that it reads, at first, the way most fine print reads: as a grey texture you are not expected to get through. Scroll, and it gets bigger. That is the whole idea of this site, and it is the last time this sheet will try to be clever about it.",
    ],
  },
  {
    heading: "Sch. B. How to read this site",
    paragraphs: [
      "The site is arranged as the clauses of a policy, numbered from § 0 to § 6. Each clause has a number in the left margin, a heading, and a form code at the bottom left. The numbering is there so that you can refer to a part of the page in a conversation, the same way you would refer to a part of a policy.",
      "§ 0 is this declarations page and the headline it turns into. § 1 says who we are. § 2 lists the kinds of insurance we can quote, with a box beside each one. § 3 lists things a policy may not cover. § 4 says what to do when something goes wrong. § 5 lists the people you would deal with. § 6 is a form you can send us.",
      "The paper changes colour as you go down the page. The first clauses are on white, the middle clauses on yellow, and the last clauses on pink, the way a carbonless form comes in three sheets. Each sheet tears away at a perforation to show the one beneath it. The colours mean nothing more than that; they are there to tell you roughly where you are.",
      "On the right edge of the page, once you are past the top, there are tabs like the SIGN HERE flags stuck to a document at a closing. Each one jumps to a clause. On a narrow screen they fold into a single tab that opens a list. They are ordinary links, and they work with a keyboard.",
      "Every part of the site can be reached without a mouse. Press Tab to move forward, Shift and Tab to move back, and Enter to follow a link or press a button. The outline that shows where you are is drawn in blue so that it never disappears against the paper.",
    ],
  },
  {
    heading: "Sch. C. The switch at the top",
    paragraphs: [
      "The switch at the top of the page reads LEGALESE on one side and PLAIN ENGLISH on the other. It changes the wording of the whole site between the two. The site starts in Plain English. If you change it, your choice is kept in your own browser so the site opens the same way next time. It is not sent to us.",
      "The two versions say the same things. The Legalese version is not a parody, and it is not a summary of a policy. It is the same statement set out the way a formal document would set it out, so you can see that the plain version has not left anything out to make itself sound friendlier.",
      "In Plain English, somebody has been through the page before you with a highlighter and a blue pen. The notes in the margin are the kind an agent would write on a copy for a client. In Legalese, the notes are gone and the highlighter turns grey, because a formal document does not talk to you in the margin.",
      "Neither version of the wording is a contract. If something on the site seems to say more in one version than in the other, the shorter promise is the one to rely on, and your policy is the one that actually counts.",
    ],
  },
  {
    heading: "Sch. D. Nothing on this site binds coverage",
    paragraphs: [
      "Nothing on this site is a policy, a binder, a certificate of insurance, or an offer of coverage. Reading it does not insure you. Ticking a box in § 2 does not insure you. Sending the form in § 6 does not insure you. Coverage starts only when a policy is issued, or a binder is given in writing, by someone with the authority to do so.",
      "Nothing on this site changes a policy you already hold. If you have a policy, its own wording sets out what it covers and what it does not. Where this site and your policy say different things, your policy is the one that applies.",
      "Nothing on this site cancels a policy either. If you want to cancel or change a policy, tell your agent or the company that issued it directly, and ask for confirmation in writing. A message through the form on this site is a start to a conversation, not an instruction that takes effect by itself.",
      "Descriptions of kinds of insurance on this site are general. They are written to help you decide what to ask about. They are not a statement that any particular policy is available to you, at any particular price, from any particular company.",
    ],
  },
  {
    heading: "Sch. E. Definitions",
    paragraphs: [
      "The words below are defined the way they are generally used in insurance. They are offered as a reading aid. They do not define any word in any policy. Every policy carries its own definitions section, and where its definitions differ from these, its definitions control.",
      "Policy means the written contract of insurance, made up of the declarations page, the insuring agreement, the definitions, the exclusions, the conditions, and any endorsements attached to it. A policy is usually several documents read together, and the declarations page lists which ones.",
      "Insurer, carrier and company all usually mean the business that takes on the risk and pays covered claims. Agent usually means a person or business licensed to sell insurance on behalf of one or more insurers. Broker usually means a person or business that arranges insurance on behalf of the buyer. The exact meanings, and what each may do, are set by state law and vary from place to place.",
      "Named insured means the person or business named on the declarations page. Other people may also be insured under a policy, such as members of a household or employees of a business, if the policy says so. Being named matters: some rights under a policy, such as the right to cancel it, usually belong to the named insured alone.",
      "Premium means the price of the policy. Deductible means the part of a covered loss that you pay yourself before the policy pays. Limit means the most a policy will pay, either for one claim, for one kind of loss, or for everything during the policy period. A policy can have several limits and several deductibles at once.",
      "Exclusion means a part of a policy that removes something from coverage. Endorsement means a written change to a policy, added to it after it was drafted, which can add coverage, remove it, or change a term. Condition means something either side must do for the policy to work as written, such as giving prompt notice of a loss.",
      "Claim means a request for payment under a policy. Loss means the damage or injury a claim is made for. Adjuster means the person who looks into a claim and works out what the policy pays. Policy period means the dates between which the policy is in force, usually printed on the declarations page, often with a time of day.",
      "Binder means a temporary written agreement that coverage is in place before the policy itself is issued. Certificate of insurance means a document showing that a policy exists, usually given to a third party such as a landlord. A certificate describes a policy; it does not change one.",
    ],
  },
  {
    heading: "Sch. F. Reading a policy of your own",
    paragraphs: [
      "When a policy arrives, start with the declarations page. Check that your name is spelled correctly, that the address is right, that the dates are the dates you expected, and that the limits and deductibles are the ones you asked for. Most problems with a policy are easier to fix on the day it arrives than on the day you need it.",
      "Next, read the insuring agreement. It is usually short, and it is the promise at the centre of the policy. Everything else in the document either explains it, narrows it, or sets out what you and the insurer must do to keep it working.",
      "Then read the exclusions, slowly. Exclusions are where most surprises live. If an exclusion uses a word you are not sure of, look it up in the policy's own definitions section before you decide what it means. The everyday meaning of a word and its meaning in a policy are not always the same.",
      "Read the conditions last, and pay attention to the ones about notice. Many policies ask you to report a loss promptly, to protect property from further damage, and to keep records of what you spend. Those duties apply whether or not you have read them.",
      "If anything in your policy is unclear, ask. Ask your agent, ask the insurer, or ask a lawyer if the question is serious. A question asked before a loss costs nothing. Write down the answer, who gave it, and when.",
    ],
  },
  {
    heading: "Sch. G. Questions worth asking",
    paragraphs: [
      "Before you buy any policy, it is reasonable to ask: what does this cover, what does it not cover, how much is the deductible, what is the most it will pay, and what would I do on the worst day. If any of those answers is vague, ask again until it is not.",
      "It is also reasonable to ask who you would call to make a claim, whether that line is answered outside office hours, and whether you would be dealing with the person who sold you the policy or with someone else. The answers differ from policy to policy and from company to company.",
      "Ask what would make the price go up at renewal, and what would make it go down. Ask whether paying in instalments costs more than paying in full. Ask what happens if you miss a payment, and how much notice you would get before a policy is cancelled for that reason.",
      "Ask what the policy needs from you. Some policies require locks, alarms, inspections, or particular records. Some ask you to tell the insurer about changes, such as a new driver, a renovation, or a move. A policy can be harder to rely on if a requirement like that was never met.",
      "None of these questions is awkward. They are the questions a good agent expects, and the answers belong in writing. If someone selling you insurance is impatient with them, that is worth knowing too.",
    ],
  },
  {
    heading: "Sch. H. The boxes in § 2",
    paragraphs: [
      "The boxes beside each line in § 2 are there so you can tell us what to look at before we talk. Ticking a box does not request a policy, does not commit you to anything, and does not tell us anything about you except that you are interested in that kind of insurance.",
      "Your ticks are carried down to the form in § 6 so that you do not have to type them again. They stay in the page you are reading. If you leave the page without sending the form, they are not sent anywhere. If you change your mind, untick the box, or change the list in § 6 before you send it.",
      "If the page is loaded without scripts, the boxes still work. They belong to the form in § 6, and whatever is ticked is sent with it. The summary that counts your ticks is the only part that needs a script.",
    ],
  },
  {
    heading: "Sch. J. The bars in § 3",
    paragraphs: [
      "The lines in § 3 arrive covered by black bars, the way a redacted document arrives. Each bar lifts as you scroll to it, or when you point at it, tap it, or reach it with the keyboard. The words underneath were never hidden from a screen reader, and they are never hidden from anyone who has asked the operating system to reduce motion.",
      "The bars are a joke at the expense of documents that bury their exclusions, not a joke at the expense of the exclusions themselves. The exclusions in § 3 are there because we would rather you read them before you need them than after.",
      "The list in § 3 is not the list of exclusions in any policy. Every policy carries its own. The list on this site is a set of examples of the kind of thing that is commonly excluded and commonly misunderstood. Your policy's own list is the one that applies to you.",
    ],
  },
  {
    heading: "Sch. K. The form in § 6",
    paragraphs: [
      "The form in § 6 sends us your name, an email address, an optional phone number, the lines you ticked in § 2, and anything you write in the remarks box. It asks for nothing else. Please do not put account numbers, policy numbers, payment details or medical information in the remarks; we can ask for what we need later, in a safer way.",
      "When you type your name in the first box, it appears on the signature line as if written in pen. That is decoration. Typing your name on this form is not a signature on any contract, and sending the form does not start, change or cancel a policy.",
      "If the form cannot be sent, the page will say so. Nothing you type is kept by the page once you leave it, and nothing is sent until you press the button at the end of the form.",
    ],
  },
  {
    heading: "Sch. L. Motion and access",
    paragraphs: [
      "This page moves when you scroll. If your device is set to reduce motion, it does not: the headline is shown at once, the fine print sits behind it as a faint texture, the bars in § 3 are already lifted, and the highlighter marks are already drawn. Nothing is lost by turning motion off. Everything on the page can be read either way.",
      "The page works without scripts. With scripts turned off, the headline is shown in place, every clause is readable, the switch at the top stays in Plain English, and the form in § 6 still sends. The movement, the switch and the margin notes are additions to a page that is complete without them.",
      "Headings on this page are real headings, in order, so that a screen reader can list them and jump between them. The sheet of fine print you are reading now is hidden from screen readers, because everything on it that matters is said again in the clauses further down.",
      "Text on this site is set to be at least as dark against its paper as accessibility guidelines ask for. Where a colour is used to mean something, the same thing is also said in words. If any part of the page is hard for you to use, we would like to hear about it through the form in § 6.",
    ],
  },
  {
    heading: "Sch. M. Type, paper and ink",
    paragraphs: [
      "The large type on this site is set in Besley, a typeface in the tradition of the heavy, upright faces once used on certificates and public notices. The running text is set in IBM Plex Sans. The labels, clause numbers and form codes are set in IBM Plex Mono. The notes in the margin are set in Nanum Pen Script, and nowhere else.",
      "There are no photographs on this site, stock or otherwise, and no generated images. The rosette at the top of the page is drawn by a few lines of arithmetic, the way the security patterns on banknotes and share certificates were once drawn by machine. The stamps, bars, perforations and highlighter strokes are drawn the same way.",
      "There is one red on the page, used for stamps, and it is used sparingly. There is one blue, used for the pen and for links. There is one yellow, used for the highlighter on white and pink paper, and never on the yellow sheet, where it would vanish.",
    ],
  },
  {
    heading: "Sch. N. General provisions",
    paragraphs: [
      "Headings. The headings and clause numbers on this site are there to help you find your way. They do not change the meaning of the text beneath them.",
      "Changes. This site may be changed at any time, without notice, and earlier versions are not kept for reference. A statement on this site describes how things stood when it was written. If something matters to a decision, confirm it with a person before you rely on it.",
      "Conflicts. Where this site and a policy say different things, the policy applies. Where this site and something a licensed person tells you in writing say different things, ask which is current, and keep the answer.",
      "Examples. Any example on this site is an illustration. It is not a description of a real person, a real claim, or a real policy, and it does not predict how any claim would be handled.",
      "Links. Where this site links to another site, the other site is responsible for what it says. A link is not an endorsement, and a page we link to may change after we link to it.",
      "Law. Insurance is regulated separately in each state, and the rules about what can be sold, by whom, and on what terms differ between them. Nothing on this site is legal advice, tax advice, or advice about any particular policy. For those, speak to someone qualified to give them.",
      "Questions. If any part of this site is unclear, the form in § 6 is the quickest way to ask about it. A plain question deserves a plain answer, in writing if you want one.",
    ],
  },
  {
    heading: "Sch. P. Keeping records",
    paragraphs: [
      "Keep a copy of every policy you hold, including each renewal and every endorsement, in a place you could reach if your home or office were damaged. A copy stored online or with someone you trust is worth having alongside the paper one.",
      "Keep a simple list of what you own and roughly what it is worth, with photographs where you can. A list made calmly on an ordinary day is easier to rely on than one made from memory after a loss. Update it when you buy or sell something significant.",
      "Keep receipts for anything you pay for after a loss, and a short log of who you spoke to, when, and what was agreed. These records are often asked for when a claim is adjusted, and they are much harder to put together afterwards.",
      "Keep a note of the number to call to report a claim, somewhere other than the device you would use to look it up. The worst day is a bad day to search for a phone number.",
      "When a policy is renewed, compare the new declarations page with the old one. Look for changed limits, changed deductibles, and new endorsements. Changes at renewal are usually explained in a notice that comes with the policy; read it, and ask about anything that is not clear.",
      "When a policy ends, keep it. Some claims are made long after the events that cause them, and the policy that applies is the one that was in force at the time. An old policy can matter years after it expires.",
    ],
  },
  {
    heading: "Sch. Q. The phrase full coverage",
    paragraphs: [
      "People often ask for full coverage. It is a reasonable thing to want and an unhelpful thing to ask for, because the phrase has no fixed meaning. No policy covers everything, and two policies that are both described as full coverage can be very different underneath.",
      "A better request is a description of what you are worried about. Tell an agent what you own, what you do, who depends on you, and what would hurt most to lose. Then ask which of those things a proposed policy would pay for, up to what amount, and which it would not.",
      "If a quote is described to you as full coverage, ask for the declarations page or a summary of the limits, deductibles and endorsements before you decide. The words that matter are on that page, not in the phrase.",
    ],
  },
  {
    heading: "Sch. R. Comparing quotes",
    paragraphs: [
      "Two quotes can only be compared if they describe the same thing. Before you compare prices, line up the limits, the deductibles, the endorsements and the policy periods side by side. A lower price for a smaller promise is not a saving; it is a different purchase.",
      "Look at what each quote leaves out as well as what it includes. An exclusion in one quote that is missing from another can matter more than a difference in price. If a quote does not show its exclusions, ask for them.",
      "Ask how each price was worked out and what it assumes. A quote is usually based on what you told the person who prepared it. If anything you said was a guess, say so, and ask what would happen to the price if the guess turned out to be wrong.",
      "Ask whether the price is fixed for the whole policy period, and whether it could change at renewal. A quote that is cheap this year and expensive next year may cost more over time than one that is steady.",
    ],
  },
  {
    heading: "Sch. S. Paying for a policy",
    paragraphs: [
      "Policies can usually be paid for in full at the start, or in instalments. Instalments can cost more in total, because of fees or charges for spreading the cost. Ask for both figures before you choose, and ask how each payment will be taken.",
      "Keep a record of every payment, with the date, the amount and how it was paid. If a payment is missed or goes astray, a policy can lapse, and a lapse is much easier to prevent than to repair. If you change bank accounts or cards, check that your payments have moved with you.",
      "A refund may be due if a policy is cancelled part of the way through its period. How a refund is worked out depends on the policy and on the law where you live. If you cancel, ask how much will be refunded, and when, before you agree.",
    ],
  },
  {
    heading: "Sch. T. When your life changes",
    paragraphs: [
      "A policy describes your life on the day it was written. When your life changes, the description can stop being true. A move, a marriage, a new driver in the household, a renovation, a new business, a new employee, or something valuable bought or sold can each change what you need.",
      "Tell your agent about changes like these when they happen, not at renewal. Some changes need to be reported for the policy to work as written. Others are simply opportunities to stop paying for something you no longer need, or to start covering something you now have.",
      "It is worth reviewing every policy you hold at least once a year, even if nothing seems to have changed. Values rise, circumstances drift, and a limit that was sensible when the policy was written can quietly become too low.",
    ],
  },
  {
    heading: "Sch. U. When someone else is involved",
    paragraphs: [
      "When a loss involves another person, such as an injury, a collision, or damage to someone else's property, the first priority is the same as always: make sure everyone is safe and get help if anyone is hurt.",
      "After that, keep to facts. Write down names, contact details, and what happened while it is fresh. Photograph the scene if you can. Be courteous, but be careful about promising to pay for anything or agreeing on the spot who was at fault. Many policies ask you to leave those questions to the insurer, and a promise made at the scene can complicate a claim later.",
      "Report the loss promptly, even if it seems minor or the other person says they will not make a claim. A claim that arrives months later is harder to handle if the insurer was never told about the event.",
    ],
  },
  {
    heading: "Sch. V. What this page keeps",
    paragraphs: [
      "The only thing this page asks your browser to remember is your choice between Legalese and Plain English, so that the site opens the same way next time. That choice stays on your device. Clearing your browser's site data removes it.",
      "The boxes you tick in § 2 and anything you type into the form in § 6 stay in the page until you send the form or leave. If you leave without sending, they go with the page.",
      "When you do send the form, what you typed is sent to us so that we can reply. Please send only what you are comfortable sending through a web form, and nothing that would let someone into an account.",
    ],
  },
  {
    heading: "Sch. W. Mistakes",
    paragraphs: [
      "We have tried to make every sentence on this site true and every promise on it small enough to keep. If you find a mistake, whether a wrong word, a broken link, or a sentence that says more than it should, please tell us through the form in § 6, and we will fix it.",
      "If a mistake on this site has led you to a decision about insurance, tell us that too, and check the decision against the policy itself. The policy is the document that counts, and it is better to find a difference now than on the day you need the policy to work.",
    ],
  },
  {
    heading: "Sch. X. Signing anything",
    paragraphs: [
      "Before you sign an application, read the answers on it, even if someone else filled them in for you. An application is usually part of the contract, and an answer that is wrong, even by accident, can affect a claim. If an answer is a guess, say so before you sign.",
      "Before you sign a document that changes or cancels a policy, ask for a plain explanation of what it does and when it takes effect. Keep a copy of everything you sign, with the date you signed it.",
      "Nothing on this site asks you to sign anything. The line at the end of § 6 is styled as a signature line because the site is styled as a policy; typing your name above it is not a signature.",
    ],
  },
  {
    heading: "Sch. Y. When a policy starts",
    paragraphs: [
      "A policy starts on the date, and often at the time, printed on its declarations page. It does not start when you ask for a quote, when you agree to a price, or when you send a form. If you need cover from a particular moment, say so, and ask for written confirmation that it is in place before that moment arrives.",
      "Some kinds of cover do not apply straight away even after a policy has started, and some events are not covered if they were already under way when the policy began. Whether either applies depends on the policy. If timing matters to you, ask about it directly.",
      "If you are replacing one policy with another, make sure the new one starts before the old one ends. A gap of even a day can leave you uninsured for that day, and a gap can affect what you are offered later.",
    ],
  },
  {
    heading: "Sch. Z. If you disagree",
    paragraphs: [
      "If you disagree with a decision about a claim, ask for the reason in writing, and ask which part of the policy the decision relies on. Read that part yourself. Decisions are sometimes based on a misunderstanding of the facts, and a misunderstanding is easier to correct when everyone is looking at the same words.",
      "Ask how the decision can be reviewed, and by when you need to ask. Keep copies of everything you send and receive, and a note of every conversation. If you have an agent, tell them; part of an agent's work can be helping you present your side.",
      "Every state has a government office that regulates insurance and accepts complaints from the public. If you cannot resolve a disagreement directly, that office is a place to ask for help. For a serious dispute, a lawyer can tell you what your rights are where you live.",
    ],
  },
  {
    heading: "Sch. AA. Why plain words",
    paragraphs: [
      "Insurance is a promise about a bad day, made on a good one. The promise is only as useful as your understanding of it. Plain words do not make a policy cover more; they make it easier to see what it already covers, which is the point.",
      "Formal wording exists for a reason. It is precise, and precision matters when money depends on the meaning of a sentence. That is why the switch at the top of this page keeps both. Read the plain version to understand, and the formal version to see that nothing was lost in translation.",
      "If you ever find the two versions saying different things, the plain one has failed, and we would like to know.",
    ],
  },
];

/** Labels for the empty field boxes across the top of the sheet. Never filled. */
export const sheetFields = ["1. Named insured", "2. Policy number", "3. Policy period", "4. Producer", "5. Forms and endorsements"];
