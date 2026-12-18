export const fieldNotes: Record<
  string,
  [heading: string, ...paragraphs: string[]][]
> = {
  dashboard: [
    [
      "Start with the oldest promise",
      "Open the role you’re responsible for and look for the last thing someone promised a candidate. If a recruiter said the team would reply by Thursday, the first question on Thursday morning is whether that person has heard from you. A scheduled interview next week can wait until you’ve dealt with a missed update.",
      "Read the most recent note alongside the stage. A candidate marked as waiting for a sample may already have sent a link that nobody has opened. Check the original message before asking them for it again.",
    ],
    [
      "Write a handover someone else can act on",
      "A useful handover names an owner, a piece of work and a time to come back to it. For instance, Priya will open the checkout prototype before Tuesday’s call and check whether a shopper using a keyboard can change the delivery address. The recruiter can then tell the applicant what the team wants to discuss.",
      "When two reviewers need the same project, split the questions. Ask one person to check the interaction and the other to read how the candidate tested it. That gives the panel two distinct observations without making the candidate repeat the walkthrough.",
    ],
    [
      "Find the reason for a delay",
      "If several applications are sitting at the same stage, pick two and trace their last few steps. A reviewer might be on leave, a private link might need approval, or the team may be waiting for a criterion nobody agreed on. Each problem needs a different response.",
      "For a missing reviewer, name a substitute and check that they can see the right material. For a private link, offer a short walkthrough. For an unclear requirement, bring the question back to the hiring manager and revisit earlier applications affected by the answer.",
    ],
    [
      "Close the role carefully",
      "Before the team moves to another hire, check who still expects to hear from you. Confirm who will send the remaining updates and record any outstanding commitments. Review who still needs access to work samples, including guests who only joined a single interview.",
    ],
  ],
  aristotle: [
    [
      "Begin with the reason for opening the role",
      "Ask the hiring manager what would still be going wrong in three months if nobody joined. A queue of customer requests, a difficult release or a reporting process that consumes two days a week gives Aristotle something concrete to work with. Write down who experiences the problem and how the team will recognise improvement.",
      "If the answer is a job title, ask for the last task they wished they could hand off. Capture the behaviour they needed, including any decision the new hire would have to make independently.",
    ],
    [
      "Give the draft a realistic boundary",
      "Describe the people who can help, the systems that have to stay in place and the time available for learning. A person maintaining an existing service with two experienced teammates faces a different first month from someone taking sole responsibility for a deployment.",
      "Read every requirement in the draft against those facts. Ask why it matters on the first day. If a particular tool takes a week to learn with a teammate, consider moving it into the onboarding plan. Keep any constraints that genuinely determine whether the person can do the work.",
    ],
    [
      "Translate requirements into examples",
      "For a reporting role, a useful example might be reconciling two dashboards that disagree. Evidence could include a short analysis, a query with an explanation of its assumptions or an account of how a team settled on one definition of an active customer.",
      "Give Aristotle more than one way a person could show the same skill. That helps reviewers recognise comparable experience from a different industry or from someone whose previous work is confidential.",
    ],
    [
      "Read the brief with a second reviewer",
      "Ask a colleague to explain what they would look for in the first three applications. Compare their answer with the hiring manager’s. Resolve any difference in the brief while it is still a draft, then keep a copy of the agreed wording with the interview questions.",
    ],
  ],
  sherlock: [
    [
      "Choose a statement you can check",
      "Take one line from the application and connect it to a requirement in the brief. Suppose a developer says they made the product catalogue faster. The team needs someone who can find a bottleneck and measure its effect. Those two tasks give the reviewer a reason to open the project.",
      "Keep the original wording nearby. A summary that turns participation into leadership, or an experiment into a released feature, changes what the candidate actually said. Check those verbs before writing a conclusion.",
    ],
    [
      "Follow the source back to the work",
      "Open the linked change, design or write-up alongside the Sherlock review. Look for the starting condition, the choice the person made and a way to tell whether it helped. For the catalogue example, the change might show a new cache while a separate note describes the timing test.",
      "A result from a small test dataset may say very little about a busy production system. Record what was measured, which version was tested and any limits the author mentions. Keep the remaining uncertainty visible to the interviewer.",
    ],
    [
      "Give team contributions their proper scope",
      "A release announcement can establish what a team shipped. It may leave individual ownership unclear. Ask which decision the applicant was responsible for and what another teammate contributed. Someone who designed the test or caught a failure before release may have supplied exactly the skill the role requires.",
      "If a source is restricted, ask for an explanation with invented data, a diagram drawn during the call or a different project. Leave the question open until the person has a chance to respond.",
    ],
    [
      "Use the review to prepare a question",
      "For the catalogue, ask what happened when a customer changed a price while the cache was still warm. A thoughtful answer might describe stale results, how the team noticed them and why it chose a particular expiry time. Add that answer alongside the original evidence so the next reviewer can follow the reasoning.",
    ],
  ],
  interviews: [
    [
      "Plan the conversation around one decision",
      "Choose a moment in the candidate’s project where two approaches could both have worked. Ask what information they had at the time and what made one option preferable. This lets a designer, an engineer and a manager discuss the same decision from their own areas of responsibility.",
      "Share the format in advance. Tell the applicant how much time they will have, whether a screen share is useful and how to take part without opening a confidential file. Give them a route to request a different format.",
    ],
    [
      "Divide the time deliberately",
      "For a thirty-minute conversation, allow five minutes for introductions and context, ten for a walkthrough, ten for follow-up questions and five for the candidate’s questions. Choose one person to watch the time. If a technical problem consumes the walkthrough, agree how to make up that time.",
      "Have a short version of your main question ready. When an applicant gets lost in the project history, ask them to start at the point where someone had to make a choice. Give them a moment to think before adding another prompt.",
    ],
    [
      "Listen for a change of mind",
      "Ask what surprised them after the work reached its first users. A team might have expected people to use a search box and discovered that most relied on filters. Find out who saw that behaviour, what alternatives the team considered and how the candidate checked the revised design.",
      "Capture the applicant’s explanation in their own terms. For example, a note that they watched three users abandon the filter and reordered the options gives a colleague something specific to evaluate.",
    ],
    [
      "Run the debrief",
      "Let each interviewer finish their notes before the most senior person shares a recommendation. Read the evidence for each requirement in turn. Where opinions differ, identify whether you heard different facts or applied a different standard. Agree who will follow up and when the applicant can expect a reply.",
    ],
  ],
  settings: [
    [
      "Map responsibilities to people",
      "Start with the next hire. Write down who approves the brief, who will contact applicants and who is responsible for invitations and billing. A small company may have one person doing all four jobs. Recording them separately makes it easier to hand off one responsibility as the team grows.",
      "Choose a backup for the person who handles access. Make sure the backup knows who can approve a change and where to ask for help if the usual owner is away.",
    ],
    [
      "Check what an invitation would reveal",
      "Walk through a typical interview from the guest’s perspective. They might need a short brief, a permitted example and the question they have agreed to ask. Other applicants, compensation discussions and unrelated roles are usually outside that task.",
      "Check the permissions available in your workspace before you invite a guest. If a narrow enough invitation is unavailable, ask the owner about an approved alternative. Avoid sharing an account or sending a complete candidate folder to solve a one-off access problem.",
    ],
    [
      "Test the handover",
      "Use a fictional role to verify what a new teammate can see. Ask them to locate the brief, explain where they would leave a review and tell you how they would report a mistake. Resolve any confusion before they receive an actual application.",
      "If somebody cannot open a work sample, check the original file’s sharing settings separately. Workspace access and permission from the person who owns a linked file are two different questions. Ask the owner before changing who can view it.",
    ],
    [
      "Revisit access at the end of a project",
      "When an interviewer leaves the panel, reassign unfinished work and check both workspace membership and separately shared documents. Review recurring meetings and any shared inbox that still receives updates. Keep a short record of what changed, when it happened and who checked it.",
    ],
  ],
  "hiring-playbook": [
    [
      "Write down the first assignment",
      "Imagine the new teammate has joined and the team is planning Monday’s work. What would you ask them to take responsibility for? Describe the person affected by the problem, the current workaround and the result you want to see. Write in terms that a candidate outside your business would understand.",
      "A small online shop might need someone to reduce the number of orders that require manual correction. The new hire will have to find out where customers make mistakes, agree on a change with operations and measure what happens after release. That is enough to start a useful conversation about the role.",
    ],
    [
      "Agree on the evidence before sourcing",
      "Ask the panel what would persuade them that someone could handle that assignment. The operations lead might look for a clear account of how a problem was discovered. The engineer might ask how a change was tested. Choose a short list and identify one or two ways to demonstrate each item.",
      "Try the criteria on a fictional application. If one reviewer demands a particular framework while another accepts equivalent work, resolve that disagreement before the first real application arrives. Put the agreed examples alongside the role brief.",
    ],
    [
      "Read the shortlist together",
      "Take a small sample of applications and ask two people to review them independently. Each should identify the strongest example, an unanswered question and a next step. Compare their notes to find where the brief is doing too little work.",
      "When a promising project is private, invite the applicant to talk through the decision using a sketch. Give the same option to anyone else in that situation. Avoid asking candidates to recreate a previous employer’s confidential material.",
    ],
    [
      "Run a comparable interview",
      "Ask everyone how they would find the most common cause of order corrections. One applicant might start with support tickets and another with a small study of completed orders. Ask each what they might miss, who they would consult and how they would know whether a change worked.",
      "Keep time for a follow-up tied to the person’s own experience. Write down what the answer adds to the original review, especially when it resolves a question about individual responsibility.",
    ],
    [
      "Make and communicate the decision",
      "Read the evidence against the agreed requirements. If the team needs another conversation, name the exact question it would answer and explain why the answer could change the decision. Otherwise, agree on the outcome, assign the candidate update and set a date for it.",
      "After the hire, revisit the original assignment with the new teammate. Ask which interview question reflected the work most accurately. Use that feedback to improve the next brief.",
    ],
  ],
  "proof-scoring": [
    [
      "Define what counts for one skill",
      "Suppose a support lead needs to diagnose a customer issue from an incomplete report. Look for a specific example of how the applicant narrowed down the cause, tested a possible explanation and checked that the customer could continue. Write these actions into the review criteria before reading the applications.",
      "Decide which details matter for this particular job. A customer-facing role may require a plain-language explanation as well as the diagnosis. A role focused on internal tools might require a reproducible test another engineer can run.",
    ],
    [
      "Use a small number of clear judgements",
      "One way to structure a review is to use three descriptions. An open question means the available material cannot settle the point. Partial evidence means the reviewer can identify some of the required actions. Demonstrated means the sample covers the actions in the agreed criterion and the person’s contribution is clear.",
      "Keep a separate note when an example shows a mistake. A missing sample, an inaccessible file and a test that failed are different situations. Only the last one tells you anything about the behaviour of the work, and even that needs context.",
    ],
    [
      "Work through a sample",
      "An applicant shares a ticket describing orders that customers thought had disappeared. The thread shows that the applicant checked the account history and reproduced a filter error. Another teammate shipped the fix. The applicant then checked the affected orders with the customer.",
      "For diagnosis, cite the reproduction steps and the account check. For communication, look at the explanation the customer received. For implementation, leave a question open. The same source can support different conclusions about different skills.",
    ],
    [
      "Compare reviewer notes",
      "Ask each reviewer to point to the exact part of the example behind their judgement. If the disagreement concerns ownership, write a follow-up for the applicant. If it concerns the standard, return to the original role requirement and check earlier applications against the clarified wording.",
      "Avoid averaging unrelated criteria into an unexplained number. A strong writing sample does little to resolve a missing safety check in a role where that check is essential. Give the hiring manager the specific evidence and explain the uncertainty that remains.",
    ],
    [
      "Keep the account current",
      "When an applicant supplies a correction, review the affected criterion again and record what changed. Tell colleagues who relied on the earlier account where to find the revision. Keep the final recommendation traceable to the examples the team actually considered.",
    ],
  ],
  partners: [
    [
      "Start with the people who would use it",
      "A partnership enquiry is easiest to evaluate when it describes a real task. A university might want final-year students to practise explaining group projects. A hiring team might want to give interviewers a consistent way to review portfolios. Describe who does that work today, where they lose time and what they have already tried.",
      "Include a contact who knows the day-to-day process. A short example from a tutor or a recruiter often reveals constraints that a general description of the organisation leaves out.",
    ],
    [
      "For educators and career teams",
      "Describe the course, the point in the term when students need support and the kind of work they produce. Let us know whether the examples come from individual assignments, team projects or placements with external organisations. Explain how students currently get feedback.",
      "For a first session, consider using a fictional capstone project. Students could write a short contribution statement, swap it with a classmate and identify one unanswered question. You could assess the session by checking whether a reader can identify each student’s decision and its outcome.",
    ],
    [
      "For employers and product teams",
      "Choose one workflow to examine together. An employer might bring a sample role brief and three fictional applications. A product team could sketch how an approved candidate summary would move between tools, including what should happen when the source changes.",
      "For an integration enquiry, include the systems involved, the owner of each system and the minimum information needed at each step. Use sample values in your example. Keep credentials, production exports and applicant details out of the first email.",
    ],
    [
      "Describe a small trial",
      "Tell us how many people would take part, how much time they could commit and who would collect feedback. Choose an outcome you can observe. For a panel workshop, that could mean two reviewers can independently identify the same evidence for a requirement and explain any disagreement.",
      "Include any procurement, accessibility or scheduling constraints that affect the trial. Flag decisions that need to be made before a date is agreed. A proposal is a starting point for discussion and does not reserve access or confirm an integration.",
    ],
    [
      "Send your enquiry",
      "A useful subject line names your organisation and the proposed activity. In the email, include your role, the objective, a suggested timeframe and the person who can answer follow-up questions. A few clear paragraphs are enough to start.",
    ],
  ],
  help: [
    [
      "Check which step you reached",
      "Joining the waitlist, receiving an invitation and opening a workspace are separate steps. After submitting your email, look for the confirmation on the page. If the page says you are already on the list, you can keep using the same address. You do not need a second entry.",
      "If you see a validation message, check for an extra space, a missing part of the domain or a typing error. Use an address where you can receive invitations. If a network problem interrupts submission, retry with the same address and check the response.",
    ],
    [
      "Find an invitation",
      "Check the inbox for the address you used, including filtered folders and any rules that move messages from new senders. If a teammate invited you, ask which address they used. A work alias and a personal inbox can look similar when both appear in the same mail app.",
      "Open the invitation in the browser profile you intend to use for work. If it opens an unexpected workspace, close it and check which account is signed in. Ask the workspace owner to confirm membership before requesting a fresh invitation.",
    ],
    [
      "Understand the preview",
      "The public demo contains examples you can explore before a workspace is available. Use it to try a role brief, look through a sample review or follow a student roadmap. Keep real applicant records and confidential projects out of the demo.",
      "If you want a guided walkthrough, tell the team what you are trying to do. An example such as comparing two portfolios for a junior design role helps us choose a relevant demonstration.",
    ],
    [
      "Report a problem we can reproduce",
      "Describe the last action that worked and the first one that did not. Include the page, browser, device and approximate time. A note that the Seats menu closed after pressing an arrow key is more useful than a report that the pricing page stopped working.",
      "Remove sign-in tokens from links and crop personal details out of screenshots. For an accessibility issue, mention the input method or assistive technology you used and the point where you could no longer continue.",
    ],
    [
      "Ask about a report",
      "If you need to correct information in a review, include the hiring organisation, role and a short description of the issue. The Trust Center explains what to include in a request. Leave the original private work sample with the person who controls access to it.",
    ],
  ],
  "ai-audit": [
    [
      "Define the decision under review",
      "Start with one point in the hiring process. It might be the wording of a role requirement, the inclusion of an applicant in a shortlist or the choice of a question for an interview. Identify what the software suggested, who saw it and what the person did next.",
      "A useful review can distinguish a suggestion that was never used from one that affected the candidate. Keep the original recommendation, the relevant requirement and a short account of the human decision together. Use a reference to the authorised source where possible to avoid copying private material.",
    ],
    [
      "Trace a recommendation",
      "For example, a summary might say a candidate led a migration. Open the permitted project note and look for evidence of planning, implementation and responsibility for release. The note may only establish that the candidate wrote a validation script. Record the narrower contribution and flag ownership of the release as unresolved.",
      "Ask the reviewer whether the stronger wording influenced the next step. If it did, revisit that decision using the corrected evidence. Give the applicant a way to clarify what they did without disclosing confidential project details.",
    ],
    [
      "Check outcomes across candidates",
      "Select examples from different stages of the same role, including applications the team did not advance. Use the same role requirements for each. Look for patterns in the handling of missing links, shared work, unfamiliar job titles and projects that were presented privately.",
      "If a reviewer treated a lack of public work as evidence of a missing skill, identify other applications where that assumption might have mattered. Agree on an alternative way to assess the skill and record which reviews need to be reopened.",
    ],
    [
      "Record disagreement and follow through",
      "Ask a second reviewer to read the relevant source independently. Compare their account with the recommendation and the original decision. Distinguish an error in the facts from a difference in how the two reviewers interpreted a requirement.",
      "Give each unresolved issue an owner and a date to check progress. When a correction is made, verify that the updated information reaches the people preparing interviews or comparing finalists. Check a later example to see whether the same problem recurs.",
    ],
    [
      "Escalate sensitive results",
      "Set aside a recommendation that contains unrelated personal information or a claim you cannot verify. Share a brief, de-identified account through the Trust Center. Describe what went wrong, where it appeared and how it affected the review. Keep private candidate materials within the authorised workspace.",
    ],
  ],
};
