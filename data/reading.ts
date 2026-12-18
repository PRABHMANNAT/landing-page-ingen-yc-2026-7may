type Guide = {
  title: string;
  description: string;
  cover: string;
  headings: string[];
  rows: string[][];
  sections: [string, string][];
  student?: boolean;
  pricing?: boolean;
};
export const reading: Record<string, Guide> = {
  "compare-sourcing-tools": {
    title: "14 sourcing tools to test on your next hire",
    description:
      "Use one open role to compare search quality, review time and the cost of a shortlist your team can actually use.",
    cover: "shortlist",
    headings: ["Tool", "Team scenario", "Question to test"],
    rows: [
      [
        "iNGEN Workspace",
        "A technical hiring panel",
        "Can two reviewers trace a claim to the same work sample?",
      ],
      [
        "Juicebox",
        "A founder running a first search",
        "Does a plain-language brief return relevant projects?",
      ],
      [
        "Pin",
        "A small team handling its own outreach",
        "How many steps separate a match from a booked call?",
      ],
      [
        "SeekOut",
        "A specialist recruiting team",
        "Can you narrow a search by the exact credential the role requires?",
      ],
      [
        "hireEZ",
        "A team with an existing ATS",
        "Can you find past applicants without creating duplicate records?",
      ],
      [
        "Findem",
        "Workforce planning",
        "Can you search by a sequence of career moves?",
      ],
      [
        "LinkedIn Recruiter",
        "A team sourcing through LinkedIn",
        "Which steps need a separate Hiring Assistant subscription?",
      ],
      [
        "Gem",
        "A recruiting operations team",
        "Can everyone see the last contact and its owner?",
      ],
      [
        "Metaview",
        "Interviewers joining a search",
        "Can the panel carry role criteria into the interview?",
      ],
      [
        "HeroHunt.ai",
        "A recruiter with a fixed monthly budget",
        "What happens when the team reaches its contact allowance?",
      ],
      [
        "Loxo",
        "A multi-client agency",
        "Can each client see only the shortlist for their role?",
      ],
      [
        "Leonar",
        "An agency coordinating outreach",
        "Will a reply in one channel stop the next message?",
      ],
      [
        "GoPerfect",
        "A team with changing headcount",
        "How does a paused role affect the monthly invoice?",
      ],
      [
        "Noon",
        "A team consolidating its vendors",
        "Which search and outreach limits apply to the proposed package?",
      ],
    ],
    sections: [
      [
        "Start with the same brief",
        "Take a role your team has already discussed. For a backend hire, try a requirement such as handling duplicate payment requests. List one example of acceptable evidence, one constraint and a skill you can teach. Give each tool the same inputs.",
      ],
      [
        "Inspect the first page together",
        "Choose a fixed number of results before you start. Ask two reviewers to open the supporting sources independently. Keep a count of relevant examples, missing links and matches where the project belongs to a team but the individual contribution is unclear.",
      ],
      [
        "Compare the full cost",
        "Count seats, contact credits, exports and optional agents alongside the time spent checking results. Divide the cost of the trial by the number of candidates your reviewers agree to interview. If nobody qualifies, revisit your criteria before expanding the search.",
      ],
      [
        "Run the test in iNGEN",
        "Draft the brief with Aristotle, then use Sherlock to check one specific claim in each shortlisted project. Keep the unresolved questions beside the source so a second reviewer can repeat the check.",
      ],
    ],
  },
  "sourcing-and-review": {
    title: "What to check before you shortlist a candidate",
    description:
      "A search result gets a candidate into consideration. A review gives the interviewer a reason to ask about a specific piece of work.",
    cover: "review-discussion",
    headings: ["Stage", "Question", "Output"],
    rows: [
      ["Search", "Who has worked on a similar problem?", "Potential matches"],
      ["Review", "What can we check?", "Cited work samples"],
      ["Interview", "What do we need to understand?", "Follow-up questions"],
    ],
    sections: [
      [
        "Write a requirement someone can show",
        "A request for a strong frontend developer invites very different interpretations. Narrow it to a task, such as making a checkout work entirely with a keyboard. Decide whether a demo, test or walkthrough could demonstrate the skill.",
      ],
      [
        "Keep the search broad enough",
        "A designer might have documented the focus order while an engineer implemented it. Both could mention accessibility. Read the contribution notes to understand which part of the work matches your role.",
      ],
      [
        "Read the original change",
        "Follow the link to a test or a recording. Write down exactly what you saw and which detail is still unclear. A working demo establishes that the feature exists. A walkthrough can establish how the candidate contributed.",
      ],
      [
        "Pass the question along",
        "Give the interviewer a link and one prompt. For example, ask what happened to focus when the payment dialog closed. Record the answer in the same terms used in the brief.",
      ],
    ],
  },
  "search-benchmark": {
    title: "How to measure the quality of a candidate search",
    description:
      "Test whether a change to your search helps your team find more relevant work, using a small set of examples you can review by hand.",
    cover: "analytics",
    headings: ["Measure", "How to count it", "Why it matters"],
    rows: [
      [
        "Relevance",
        "Matches meeting the brief ÷ results reviewed",
        "Quality of the first page",
      ],
      [
        "Traceability",
        "Claims with accessible sources ÷ claims checked",
        "Review effort",
      ],
      [
        "Agreement",
        "Shared decisions ÷ cases reviewed together",
        "Clarity of criteria",
      ],
    ],
    sections: [
      [
        "Build a reference set",
        "Choose a mix of projects with direct evidence, related work and missing context. Use examples you are allowed to review. Decide in advance which examples meet each requirement and write down why.",
      ],
      [
        "Change one search condition",
        "Run the same brief twice, changing one phrase or filter. Keep the number of results constant. Save both lists so a later change in the available profiles cannot distort your comparison.",
      ],
      [
        "Check disagreements",
        "Have a second reviewer label the examples without seeing the first reviewer’s notes. If one credits a group project and the other requires an individual change, clarify the evidence standard before comparing tools.",
      ],
      [
        "Keep the examples current",
        "When the role changes, retire examples that no longer represent the work. Record the date, the brief and the reason for each change so future reviews have a clear starting point.",
      ],
    ],
  },
  "portfolio-guide": {
    student: true,
    title: "Turn a class project into a portfolio piece",
    description:
      "Give a reviewer a short path from one skill in the job description to a project you can explain.",
    cover: "portfolio-team",
    headings: ["Source", "Show", "Add context"],
    rows: [
      ["Demo", "One task from start to finish", "What you built"],
      ["Repository", "A change or test", "Why it mattered"],
      ["Write-up", "A decision", "Options you considered"],
    ],
    sections: [
      [
        "Choose a small example",
        "Find a requirement in a role you would apply for. If it mentions debugging, a fix to a search bar can be easier to explain than a semester of work on an entire application.",
      ],
      [
        "Make your part clear",
        "Describe the team’s goal in one sentence. Follow it with what you owned. Link to the exact change, then explain how you checked the result.",
      ],
      [
        "Test the handoff",
        "Ask a classmate to open your links without signing in. Give them a minute, then ask which problem you solved. If they need help, put the result closer to the top.",
      ],
    ],
  },
  "private-work": {
    student: true,
    title: "How to show work you can’t make public",
    description:
      "Show your reasoning with an independent example when the original work belongs to a team or employer.",
    cover: "private-code",
    headings: ["Private material", "Alternative", "Explain"],
    rows: [
      ["Customer records", "Invented test data", "What you checked"],
      ["Internal code", "A fresh, small demo", "The bug and the fix"],
      ["Team design", "A new sketch", "The decision you made"],
    ],
    sections: [
      [
        "Start with the constraint",
        "Say that you worked on a private project and describe only the general problem. Leave company names, data, screenshots and internal details out unless you have permission.",
      ],
      [
        "Build a separate example",
        "For an ordering bug, create two local requests with different delays. Use invented titles and a simple results list. Show how an old response can replace the current one.",
      ],
      [
        "Label the example",
        "Explain that the demonstration is a recreation. Describe your own contribution to the original project separately, then invite the reviewer to change the inputs and try again.",
      ],
    ],
  },
  "practice-interview": {
    student: true,
    title: "Rehearse a project interview with a classmate",
    description:
      "Use three questions to make your next project walkthrough easier to follow.",
    cover: "practice-session",
    headings: ["Prompt", "Prepare", "Follow-up"],
    rows: [
      ["What broke?", "A reproducible example", "Who noticed?"],
      ["What did you do?", "One decision", "What else did you try?"],
      ["Did it work?", "A test", "What could still fail?"],
    ],
    sections: [
      [
        "Set the scene",
        "Ask a teammate to choose one project on your profile. Describe the user’s goal before describing your solution. Let them interrupt whenever a term needs an explanation.",
      ],
      [
        "Revisit a decision",
        "Pick a moment when you could have taken another approach. Explain a constraint, the options and the reason you chose one. Include a drawback you accepted.",
      ],
      [
        "Try again with feedback",
        "Ask which part sounded vague. Repeat that part with a concrete example or a test result. Save the stronger explanation alongside the project for your next application.",
      ],
    ],
  },
  "plan-a-search": {
    pricing: true,
    title: "Which plan fits your next hire?",
    description:
      "Start with your open roles and the number of people who need access.",
    cover: "planning",
    headings: ["Hiring pattern", "Plan to explore", "What to check"],
    rows: [
      ["One open role", "Explorer", "25 searches per month"],
      ["Several roles", "Starter", "Five active roles per seat"],
      ["Shared shortlist", "Growth", "Seats for each reviewer"],
      ["Custom requirements", "Business", "Security review and volume"],
    ],
    sections: [
      [
        "Count overlapping roles",
        "A position stays open while you interview. If you start another search before an offer is accepted, you need room for both. List the roles you expect to run together in your busiest month.",
      ],
      [
        "Check the handoff",
        "Walk through a recent hire. Who drafted the brief, checked the sources and made the final call? If reviewers need to work together in a shared collection, check that workflow before comparing prices.",
      ],
    ],
  },
  "budget-seats": {
    pricing: true,
    title: "How to budget for recruiter seats",
    description:
      "Compare monthly and annual costs using your actual team size.",
    cover: "budget",
    headings: ["Example", "Monthly", "Annual equivalent per month"],
    rows: [
      ["One Starter seat", "$49", "$41"],
      ["Two Starter seats", "$98", "$82"],
      ["Two Growth seats", "$198", "$168"],
    ],
    sections: [
      [
        "Work out a baseline",
        "Multiply the listed per-seat rate by the number of recruiters who will use the workspace. For two Growth seats, the yearly option works out to $168 a month. Over twelve months that comes to $2,016 before any add-ons.",
      ],
      [
        "Allow for seasonal hiring",
        "Compare your expected number of active months with the cost of a full year. Ask about adding a teammate mid-cycle, and budget separately for any Sherlock agent add-ons. Joining the early access list creates no subscription.",
      ],
    ],
  },
  "pilot-checklist": {
    pricing: true,
    title: "Run a hiring pilot with your team",
    description:
      "Test one role with a recruiter and a hiring manager before rolling out a new workflow.",
    cover: "hiring-panel",
    headings: ["Step", "Owner", "Record"],
    rows: [
      ["Brief", "Hiring manager", "One task for the first month"],
      ["Search", "Recruiter", "Reasons for including each person"],
      ["Review", "Panel", "One question per unclear claim"],
    ],
    sections: [
      [
        "Choose a real decision",
        "Pick a role where the team disagreed about a shortlist. Use examples you have permission to review. Agree on the evidence that would change each person’s mind before anyone sees the projects.",
      ],
      [
        "Look at the gaps",
        "Ask each reviewer to explain their shortlist independently. Check whether they could open the same sources and distinguish individual work from team results. Bring the unresolved questions to your demo before deciding on seat count.",
      ],
    ],
  },
};
