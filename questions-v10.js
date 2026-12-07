/* V10: original PSM I practice, including true/false items. */
(function(){const bank=window.BANKS.scrum;
const mapping=["Managing Products with Agility","Understanding and Applying the Scrum Framework","Understanding and Applying the Scrum Framework","Understanding and Applying the Scrum Framework","Understanding and Applying the Scrum Framework","Understanding and Applying the Scrum Framework","Understanding and Applying the Scrum Framework","Understanding and Applying the Scrum Framework","Understanding and Applying the Scrum Framework","Understanding and Applying the Scrum Framework"];
for(let i=0;i<mapping.length;i++){if(bank[i].id!=='scrum-'+String(i+1).padStart(3,'0'))throw Error('Unexpected Scrum base bank');bank[i].domain=mapping[i];}
bank.push(...[
  {
    "id": "scrum-011",
    "domain": "Understanding and Applying the Scrum Framework",
    "question": "A team is building an unfamiliar product. Managers demand a detailed plan for the next twelve months before any usable work is released. Which alternative better supports Scrum?",
    "options": [
      "Replace the Sprint Review with a yearly status report",
      "Treat the initial plan as proof of product value",
      "Plan toward a Product Goal and use short Sprints to learn and adjust",
      "Freeze requirements for the entire year"
    ],
    "answer": "Plan toward a Product Goal and use short Sprints to learn and adjust",
    "explanation": "Complex work benefits from frequent feedback and adaptation rather than certainty claimed in advance.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020"
  },
  {
    "id": "scrum-012",
    "domain": "Understanding and Applying the Scrum Framework",
    "question": "During a Sprint, new technical information changes the work needed to achieve the Sprint Goal. What can the Developers do?",
    "options": [
      "Wait until the next Sprint regardless of impact",
      "Change the Product Goal unilaterally",
      "Extend the current Sprint until all originally selected items are complete",
      "Renegotiate scope with the Product Owner while protecting the Sprint Goal"
    ],
    "answer": "Renegotiate scope with the Product Owner while protecting the Sprint Goal",
    "explanation": "Sprint scope can be clarified and renegotiated as knowledge increases; the goal remains the focus.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020"
  },
  {
    "id": "scrum-013",
    "domain": "Understanding and Applying the Scrum Framework",
    "question": "A team has no reliable view of the current Increment because integration occurs only every three Sprints. Which improvement directly addresses transparency?",
    "options": [
      "Integrate and verify a usable Increment each Sprint",
      "Add a management slide declaring all components complete",
      "Delay inspection until the planned product launch",
      "Measure individual hours as evidence of integration"
    ],
    "answer": "Integrate and verify a usable Increment each Sprint",
    "explanation": "A usable integrated result gives stakeholders and the team a reliable basis for inspection.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020"
  },
  {
    "id": "scrum-014",
    "domain": "Understanding and Applying the Scrum Framework",
    "question": "At Sprint Planning, the Product Owner explains a valuable outcome, but the Developers forecast less work than originally hoped. What should happen?",
    "options": [
      "Extend the Sprint timebox before starting",
      "Collaborate on a feasible Sprint Goal and forecast",
      "Require the Developers to accept the full requested scope",
      "Have the Scrum Master assign extra items"
    ],
    "answer": "Collaborate on a feasible Sprint Goal and forecast",
    "explanation": "Planning is collaborative; the Developers forecast work using capacity and knowledge.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020"
  },
  {
    "id": "scrum-015",
    "domain": "Understanding and Applying the Scrum Framework",
    "question": "A Scrum Team finishes a usable Increment halfway through the Sprint. Must the team wait until the Sprint Review before releasing it?",
    "options": [
      "Yes, unless the Sprint is canceled",
      "No, but only if the Scrum Master approves every release",
      "No, it may release the Increment when appropriate",
      "Yes, the review is a mandatory release authorization gate"
    ],
    "answer": "No, it may release the Increment when appropriate",
    "explanation": "The Sprint Review is not a required release gate; usable increments can be delivered earlier.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020"
  },
  {
    "id": "scrum-016",
    "domain": "Understanding and Applying the Scrum Framework",
    "question": "What are TWO appropriate activities during Sprint Planning?",
    "options": [
      "Discuss why the Sprint is valuable",
      "Plan how the selected work will be accomplished",
      "Conduct the annual performance review",
      "Assign individual salaries",
      "Approve a final release before work starts"
    ],
    "answer": [
      "Discuss why the Sprint is valuable",
      "Plan how the selected work will be accomplished"
    ],
    "explanation": "Planning addresses why, what and how; the Developers determine the implementation plan.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020"
  },
  {
    "id": "scrum-017",
    "domain": "Understanding and Applying the Scrum Framework",
    "question": "The team has a two-week Sprint and spends a full day on a Daily Scrum. Which response is appropriate?",
    "options": [
      "Restore a short daily inspection of progress and use separate discussions for detailed problem-solving",
      "Remove the Daily Scrum entirely",
      "Extend the event until every task is completed",
      "Make the meeting a report to the sponsor"
    ],
    "answer": "Restore a short daily inspection of progress and use separate discussions for detailed problem-solving",
    "explanation": "The Daily Scrum is limited to 15 minutes; detailed collaboration can continue separately.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020"
  },
  {
    "id": "scrum-018",
    "domain": "Understanding and Applying the Scrum Framework",
    "question": "A Product Owner is actively implementing an item in the Sprint Backlog. In what capacity may the Product Owner participate in the Daily Scrum?",
    "options": [
      "Only as a representative of management",
      "As a Developer working on Sprint Backlog items",
      "As the chair who must approve every daily plan",
      "As a mandatory external observer"
    ],
    "answer": "As a Developer working on Sprint Backlog items",
    "explanation": "A Product Owner or Scrum Master doing Sprint Backlog work participates as a Developer.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020"
  },
  {
    "id": "scrum-019",
    "domain": "Understanding and Applying the Scrum Framework",
    "question": "True or false: Scrum requires every Developer to answer the same three prescribed questions during the Daily Scrum.",
    "options": [
      "False",
      "True"
    ],
    "answer": "False",
    "explanation": "The Developers choose a structure that helps them inspect progress and adapt their plan.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020",
    "kind": "true-false"
  },
  {
    "id": "scrum-020",
    "domain": "Understanding and Applying the Scrum Framework",
    "question": "At the Sprint Review, stakeholders report an emerging competitor and a change in customer demand. What is a useful outcome?",
    "options": [
      "Accept only feedback related to completed tasks",
      "Require all stakeholders to sign a release certificate",
      "Wait until the next fiscal year to consider feedback",
      "Discuss possible product adaptations and adjust the Product Backlog as appropriate"
    ],
    "answer": "Discuss possible product adaptations and adjust the Product Backlog as appropriate",
    "explanation": "The review inspects product results and changes in the environment to inform future adaptation.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020"
  },
  {
    "id": "scrum-021",
    "domain": "Understanding and Applying the Scrum Framework",
    "question": "A Sprint Retrospective identifies a change that could substantially improve the team's ability to deliver quality. What should the team do?",
    "options": [
      "Address the improvement promptly and add it to the next Sprint Backlog when useful",
      "Record it indefinitely without action",
      "Give ownership to stakeholders who did not attend",
      "Wait for a formal annual audit"
    ],
    "answer": "Address the improvement promptly and add it to the next Sprint Backlog when useful",
    "explanation": "Effective retrospectives lead to practical changes, not only observations.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020"
  },
  {
    "id": "scrum-022",
    "domain": "Understanding and Applying the Scrum Framework",
    "question": "Several teams work on the same product. One team's definition of acceptable quality permits incomplete integration with the others. What is required?",
    "options": [
      "Only a shared time-tracking application",
      "A mutually defined and compliant Definition of Done for the same product",
      "Separate incompatible definitions with no integration expectations",
      "A new Product Goal for every component"
    ],
    "answer": "A mutually defined and compliant Definition of Done for the same product",
    "explanation": "Teams contributing to one product must share a Definition of Done that supports a usable integrated Increment.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020"
  },
  {
    "id": "scrum-023",
    "domain": "Understanding and Applying the Scrum Framework",
    "question": "A team works on a feature that meets its acceptance criteria but fails the organization's minimum Definition of Done. How should it classify the feature?",
    "options": [
      "Done if the sponsor approves a waiver",
      "Done if most coding tasks are closed",
      "Not yet part of an Increment",
      "Done because acceptance criteria take precedence"
    ],
    "answer": "Not yet part of an Increment",
    "explanation": "Meeting acceptance criteria does not replace required product quality criteria.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020"
  },
  {
    "id": "scrum-024",
    "domain": "Understanding and Applying the Scrum Framework",
    "question": "Which TWO examples provide stronger transparency about actual product progress?",
    "options": [
      "A fixed date presented without supporting assumptions",
      "A usable Increment that can be inspected",
      "A current Product Backlog that reflects known work",
      "A count of promised features with no implementation evidence",
      "Private status notes withheld from the Scrum Team"
    ],
    "answer": [
      "A usable Increment that can be inspected",
      "A current Product Backlog that reflects known work"
    ],
    "explanation": "Inspectable results and transparent artifacts support empirical decisions.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020"
  },
  {
    "id": "scrum-025",
    "domain": "Understanding and Applying the Scrum Framework",
    "question": "True or false: A Scrum Team can create more than one Increment during a single Sprint.",
    "options": [
      "True",
      "False"
    ],
    "answer": "True",
    "explanation": "A team may create multiple usable increments; each must meet the Definition of Done.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020",
    "kind": "true-false"
  },
  {
    "id": "scrum-026",
    "domain": "Understanding and Applying the Scrum Framework",
    "question": "The current Sprint ends on Friday. The organization wants a separate week for stabilization before the next Sprint begins. Which response aligns with Scrum?",
    "options": [
      "Merge the next three Sprints into a single review cycle",
      "Start the next Sprint immediately and incorporate needed quality work within Sprints",
      "Insert a required hardening period after every Sprint",
      "Pause Scrum until the next monthly release"
    ],
    "answer": "Start the next Sprint immediately and incorporate needed quality work within Sprints",
    "explanation": "Sprints occur consecutively; quality work belongs within the framework rather than a mandatory external stabilization phase.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020"
  },
  {
    "id": "scrum-027",
    "domain": "Understanding and Applying the Scrum Framework",
    "question": "A stakeholder demands that the team reduce testing standards to finish the Sprint forecast. Which response is appropriate?",
    "options": [
      "Count unfinished work as complete",
      "Extend the Sprint automatically",
      "Maintain quality and discuss scope trade-offs",
      "Reduce the Definition of Done for this item without discussion"
    ],
    "answer": "Maintain quality and discuss scope trade-offs",
    "explanation": "Quality should not decrease during a Sprint; scope can be negotiated to protect the goal.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020"
  },
  {
    "id": "scrum-028",
    "domain": "Understanding and Applying the Scrum Framework",
    "question": "A company mandates a minimum Definition of Done for every product team. What freedom does a Scrum Team retain?",
    "options": [
      "It can ignore the standard whenever delivery is late",
      "It must replace all criteria with customer preferences",
      "It cannot improve its quality practices",
      "It can add stricter criteria while meeting the organizational minimum"
    ],
    "answer": "It can add stricter criteria while meeting the organizational minimum",
    "explanation": "An organizational Definition of Done sets the minimum; teams can strengthen it.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020"
  },
  {
    "id": "scrum-029",
    "domain": "Understanding and Applying the Scrum Framework",
    "question": "True or false: The Sprint Backlog must remain unchanged after Sprint Planning.",
    "options": [
      "False",
      "True"
    ],
    "answer": "False",
    "explanation": "Developers update the Sprint Backlog as more is learned during the Sprint.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020",
    "kind": "true-false"
  },
  {
    "id": "scrum-030",
    "domain": "Understanding and Applying the Scrum Framework",
    "question": "A Scrum Team wants to establish a new long-term Product Goal while its existing one is still relevant. What should it do?",
    "options": [
      "Use the Sprint Retrospective to hide conflicting goals",
      "Finish or abandon the existing Product Goal before pursuing the next one",
      "Maintain unlimited simultaneous Product Goals for a single Product Backlog",
      "Let each Developer set a separate Product Goal"
    ],
    "answer": "Finish or abandon the existing Product Goal before pursuing the next one",
    "explanation": "The Product Goal supplies a coherent target, and one must be completed or abandoned before the next.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020"
  },
  {
    "id": "scrum-031",
    "domain": "Understanding and Applying the Scrum Framework",
    "question": "Which action demonstrates courage in a Scrum Team?",
    "options": [
      "Agree to an infeasible forecast to avoid conflict",
      "Prevent others from discussing quality concerns",
      "Raise a serious integration problem early despite schedule pressure",
      "Hide the problem until after release"
    ],
    "answer": "Raise a serious integration problem early despite schedule pressure",
    "explanation": "Courage supports transparency and dealing with difficult problems.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020"
  },
  {
    "id": "scrum-032",
    "domain": "Understanding and Applying the Scrum Framework",
    "question": "Which action best demonstrates focus during a Sprint?",
    "options": [
      "Start every new request immediately",
      "Optimize individual task counts regardless of the goal",
      "Keep everyone busy even on unnecessary features",
      "Prioritize work that helps achieve the Sprint Goal rather than unrelated requests"
    ],
    "answer": "Prioritize work that helps achieve the Sprint Goal rather than unrelated requests",
    "explanation": "Focus aligns team effort with the shared objective.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020"
  },
  {
    "id": "scrum-033",
    "domain": "Understanding and Applying the Scrum Framework",
    "question": "What distinguishes a Sprint Goal from the detailed Sprint Backlog?",
    "options": [
      "It expresses a coherent objective while allowing flexibility in the work needed",
      "It lists all mandatory implementation tasks in fixed order",
      "It replaces the Product Goal permanently",
      "It is solely an individual utilization target"
    ],
    "answer": "It expresses a coherent objective while allowing flexibility in the work needed",
    "explanation": "A Sprint Goal supplies purpose while the Sprint Backlog evolves.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020"
  },
  {
    "id": "scrum-034",
    "domain": "Understanding and Applying the Scrum Framework",
    "question": "A team uses a burn-down chart and discovers that the remaining effort estimate has increased. What is the best interpretation?",
    "options": [
      "Treat the graph as a substitute for a usable Increment",
      "Use the trend as an input to inspect and adapt, not as a guarantee of completion",
      "Declare the Sprint failed immediately",
      "Change the estimates to preserve the expected graph"
    ],
    "answer": "Use the trend as an input to inspect and adapt, not as a guarantee of completion",
    "explanation": "Forecasting tools are useful but cannot replace empirical inspection of results.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020"
  },
  {
    "id": "scrum-035",
    "domain": "Understanding and Applying the Scrum Framework",
    "question": "True or false: Scrum prescribes story points as the required unit for sizing Product Backlog items.",
    "options": [
      "False",
      "True"
    ],
    "answer": "False",
    "explanation": "The framework does not mandate story points or a particular estimation technique.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020",
    "kind": "true-false"
  },
  {
    "id": "scrum-036",
    "domain": "Developing People and Teams",
    "question": "A Scrum Master is asked to allocate every task to individual Developers each morning. How should the Scrum Master respond?",
    "options": [
      "Assign tasks using seniority alone",
      "Ask the sponsor to allocate all tasks",
      "Replace the Daily Scrum with individual utilization reports",
      "Coach the Developers to organize and coordinate their own work"
    ],
    "answer": "Coach the Developers to organize and coordinate their own work",
    "explanation": "Self-managing teams decide internally how to perform their work.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020"
  },
  {
    "id": "scrum-037",
    "domain": "Developing People and Teams",
    "question": "Developers disagree on an architecture decision that affects the entire Increment. What should the Scrum Master do?",
    "options": [
      "Facilitate a constructive decision process and help the team inspect evidence",
      "Decide solely because of the Scrum Master role",
      "Prevent technical disagreement",
      "Escalate every design choice to the Product Owner"
    ],
    "answer": "Facilitate a constructive decision process and help the team inspect evidence",
    "explanation": "Facilitation supports team ownership; the Scrum Master is not automatically the technical decision maker.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020"
  },
  {
    "id": "scrum-038",
    "domain": "Developing People and Teams",
    "question": "A manager wants to compare Developers by their individual story-point totals. What is the most appropriate Scrum Master response?",
    "options": [
      "Ask the Product Owner to enforce individual quotas",
      "Explain that individual point targets can distort collaboration and encourage team-level outcome discussion",
      "Publish a ranking and reward the highest totals",
      "Make each Developer estimate using a private scale"
    ],
    "answer": "Explain that individual point targets can distort collaboration and encourage team-level outcome discussion",
    "explanation": "Individual velocity comparisons can encourage gaming rather than shared delivery.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020"
  },
  {
    "id": "scrum-039",
    "domain": "Developing People and Teams",
    "question": "A team repeatedly depends on an external specialist to complete a usable Increment. Which improvement should be explored?",
    "options": [
      "Declare the work done before specialist review",
      "Exclude the dependency from all planning",
      "Develop missing capabilities or improve access to expertise so the team can deliver end-to-end",
      "Create additional approval queues to formalize the delay"
    ],
    "answer": "Develop missing capabilities or improve access to expertise so the team can deliver end-to-end",
    "explanation": "Cross-functional capability and dependency reduction support reliable delivery.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020"
  },
  {
    "id": "scrum-040",
    "domain": "Developing People and Teams",
    "question": "An impediment arises from a company-wide procurement policy that the Developers cannot change themselves. How can the Scrum Master help?",
    "options": [
      "Wait silently because only Developers may address problems",
      "Require the team to bypass mandatory legal controls",
      "Cancel every Sprint until procurement changes",
      "Work with appropriate organizational leaders to remove or reduce the impediment"
    ],
    "answer": "Work with appropriate organizational leaders to remove or reduce the impediment",
    "explanation": "The Scrum Master helps remove organizational barriers while respecting necessary controls.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020"
  },
  {
    "id": "scrum-041",
    "domain": "Developing People and Teams",
    "question": "A team has experienced members and a new colleague. Which approach supports self-management and growth?",
    "options": [
      "Encourage pairing, shared learning and joint responsibility for outcomes",
      "Assign the newcomer only isolated low-value tasks indefinitely",
      "Make one senior Developer approve every conversation",
      "Prevent the newcomer from participating in planning"
    ],
    "answer": "Encourage pairing, shared learning and joint responsibility for outcomes",
    "explanation": "Coaching and collaboration build collective capability.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020"
  },
  {
    "id": "scrum-042",
    "domain": "Developing People and Teams",
    "question": "True or false: A Scrum Master must personally solve every impediment discovered by the Developers.",
    "options": [
      "True",
      "False"
    ],
    "answer": "False",
    "explanation": "The Scrum Master helps cause removal of impediments and coaches others to address them when appropriate.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020",
    "kind": "true-false"
  },
  {
    "id": "scrum-043",
    "domain": "Developing People and Teams",
    "question": "A Scrum Team grows to eighteen people and coordination becomes difficult. What change may improve effectiveness?",
    "options": [
      "Assign each person a separate unrelated Product Goal",
      "Eliminate cross-team collaboration",
      "Reorganize into cohesive smaller Scrum Teams focused on the same product",
      "Keep adding layers of internal Scrum subteams under a task manager"
    ],
    "answer": "Reorganize into cohesive smaller Scrum Teams focused on the same product",
    "explanation": "Smaller cohesive teams can improve coordination; teams sharing a product align on goal, backlog and Product Owner.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020"
  },
  {
    "id": "scrum-044",
    "domain": "Developing People and Teams",
    "question": "A senior manager attends a Sprint Retrospective and staff stop discussing problems openly. Which action is useful?",
    "options": [
      "Make the manager grade every individual's contribution",
      "Require the team to omit controversial issues permanently",
      "Replace the retrospective with a one-way status update",
      "Protect the team's ability to discuss and improve its work candidly"
    ],
    "answer": "Protect the team's ability to discuss and improve its work candidly",
    "explanation": "A productive retrospective needs openness and psychological safety.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020"
  },
  {
    "id": "scrum-045",
    "domain": "Developing People and Teams",
    "question": "A Product Owner struggles to communicate product direction to the team. Which assistance is appropriate from the Scrum Master?",
    "options": [
      "Help facilitate techniques for clear goals and effective backlog management",
      "Take permanent ownership of the product priorities",
      "Ask Developers to ignore the Product Owner",
      "Freeze the backlog until the next quarter"
    ],
    "answer": "Help facilitate techniques for clear goals and effective backlog management",
    "explanation": "The Scrum Master coaches and supports the Product Owner without assuming the accountability.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020"
  },
  {
    "id": "scrum-046",
    "domain": "Developing People and Teams",
    "question": "Which TWO actions support a self-managing team's ability to work effectively?",
    "options": [
      "Allow the team to decide how to accomplish its Sprint Goal",
      "Make relevant organizational constraints and goals transparent",
      "Require approval from the Scrum Master for each technical step",
      "Separate Developers into competing individual delivery targets",
      "Prohibit the team from changing its own work plan"
    ],
    "answer": [
      "Allow the team to decide how to accomplish its Sprint Goal",
      "Make relevant organizational constraints and goals transparent"
    ],
    "explanation": "Self-management needs clear boundaries and authority to adapt the team's work.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020"
  },
  {
    "id": "scrum-047",
    "domain": "Developing People and Teams",
    "question": "True or false: Scrum requires separate permanent analyst, tester and programmer subteams within a Scrum Team.",
    "options": [
      "False",
      "True"
    ],
    "answer": "False",
    "explanation": "A Scrum Team has no prescribed subteams or internal hierarchy; skills may differ among members.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020",
    "kind": "true-false"
  },
  {
    "id": "scrum-048",
    "domain": "Developing People and Teams",
    "question": "A team member raises a quality concern that challenges a popular solution. What should the Scrum Master encourage?",
    "options": [
      "Silence the person to maintain agreement",
      "Allow only majority opinions at the review",
      "Avoid discussing the issue until the project ends",
      "Respectful examination of evidence and the concern's impact"
    ],
    "answer": "Respectful examination of evidence and the concern's impact",
    "explanation": "Respect and openness enable effective inspection and learning.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020"
  },
  {
    "id": "scrum-049",
    "domain": "Developing People and Teams",
    "question": "A company is adopting Scrum, but executives continue to treat Sprint forecasts as contractual individual commitments. What should the Scrum Master do?",
    "options": [
      "Coach leaders on empirical forecasting and shared Sprint Goals",
      "Enforce penalties for every forecast variation",
      "Hide forecast uncertainty from management",
      "Ask the Developers to guarantee all future scope"
    ],
    "answer": "Coach leaders on empirical forecasting and shared Sprint Goals",
    "explanation": "Organizational coaching is part of helping Scrum work effectively.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020"
  },
  {
    "id": "scrum-050",
    "domain": "Developing People and Teams",
    "question": "A facilitator notices that one participant dominates every planning discussion. What intervention is appropriate?",
    "options": [
      "Require participants to vote publicly on individual performance",
      "Use a facilitation technique that enables all relevant voices to contribute",
      "Exclude everyone except the dominant participant",
      "Make technical decisions before discussion begins"
    ],
    "answer": "Use a facilitation technique that enables all relevant voices to contribute",
    "explanation": "Good facilitation supports productive participation without dictating the outcome.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020"
  },
  {
    "id": "scrum-051",
    "domain": "Developing People and Teams",
    "question": "A team improves its workflow after inspecting several Sprints. How should the Scrum Master respond?",
    "options": [
      "Mandate that all other teams copy it without context",
      "Stop retrospectives because one improvement succeeded",
      "Support the team in evaluating whether the change improves outcomes",
      "Reverse the change because the Scrum Master did not invent it"
    ],
    "answer": "Support the team in evaluating whether the change improves outcomes",
    "explanation": "Coaching encourages experiments, inspection and adaptation.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020"
  },
  {
    "id": "scrum-052",
    "domain": "Developing People and Teams",
    "question": "The Scrum Master also holds a technical role. What should guide how they participate in product work?",
    "options": [
      "Use the dual role to override all product decisions",
      "Require the Product Owner to report to the Scrum Master",
      "Stop supporting Scrum whenever coding is busy",
      "Maintain the distinct Scrum Master accountability while contributing as a Developer where appropriate"
    ],
    "answer": "Maintain the distinct Scrum Master accountability while contributing as a Developer where appropriate",
    "explanation": "Scrum accountabilities remain meaningful even when a person contributes in more than one capacity.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020"
  },
  {
    "id": "scrum-053",
    "domain": "Developing People and Teams",
    "question": "A team consistently misses its Sprint Goal because unrelated urgent requests interrupt work. What should the Scrum Master help investigate?",
    "options": [
      "How request handling, stakeholder expectations and team capacity affect the shared goal",
      "Which individual Developer can be blamed first",
      "How to increase the number of tasks started simultaneously",
      "How to hide interruptions in the reporting tool"
    ],
    "answer": "How request handling, stakeholder expectations and team capacity affect the shared goal",
    "explanation": "Systemic impediments should be made visible and addressed collaboratively.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020"
  },
  {
    "id": "scrum-054",
    "domain": "Developing People and Teams",
    "question": "A disagreement persists between two Developers about a technical trade-off. The team has enough time to test the alternatives. Which approach supports empiricism?",
    "options": [
      "Select the alternative with the longest design document",
      "Run a focused experiment with agreed evaluation criteria",
      "Ask the Scrum Master to choose based on job title",
      "Avoid the decision by splitting the product permanently"
    ],
    "answer": "Run a focused experiment with agreed evaluation criteria",
    "explanation": "Experiments can turn disagreement into useful evidence.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020"
  },
  {
    "id": "scrum-055",
    "domain": "Developing People and Teams",
    "question": "True or false: Scrum requires the Scrum Master to be the line manager of the Developers.",
    "options": [
      "False",
      "True"
    ],
    "answer": "False",
    "explanation": "Scrum Master is an accountability focused on Scrum and team effectiveness, not a required management position.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020",
    "kind": "true-false"
  },
  {
    "id": "scrum-056",
    "domain": "Managing Products with Agility",
    "question": "A Product Owner receives requests from three powerful departments with conflicting expected outcomes. Who remains accountable for ordering the Product Backlog?",
    "options": [
      "A committee that must unanimously approve every item",
      "The Scrum Master acting as portfolio director",
      "The most senior requesting stakeholder",
      "The Product Owner"
    ],
    "answer": "The Product Owner",
    "explanation": "The Product Owner is one accountable person who balances competing needs.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020"
  },
  {
    "id": "scrum-057",
    "domain": "Managing Products with Agility",
    "question": "A stakeholder offers a feature with high revenue potential but substantial unresolved delivery risk. How should the Product Owner approach ordering?",
    "options": [
      "Consider value, risk, dependencies and available evidence together",
      "Order strictly by estimated revenue regardless of risk",
      "Always defer risky work until the end",
      "Ask the Scrum Master to rank business value independently"
    ],
    "answer": "Consider value, risk, dependencies and available evidence together",
    "explanation": "Backlog ordering is a value decision that can account for several relevant factors.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020"
  },
  {
    "id": "scrum-058",
    "domain": "Managing Products with Agility",
    "question": "A team estimates that a low-value feature will take many Sprints while a smaller experiment could test its underlying assumption. What is a useful product approach?",
    "options": [
      "Measure only the amount of code produced",
      "Prioritize the experiment if it provides valuable learning",
      "Complete the large feature first because it was proposed earlier",
      "Require an unchangeable annual plan"
    ],
    "answer": "Prioritize the experiment if it provides valuable learning",
    "explanation": "Learning about uncertainty can improve future value decisions and avoid waste.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020"
  },
  {
    "id": "scrum-059",
    "domain": "Managing Products with Agility",
    "question": "A Product Owner asks Developers to size a newly refined item. Who is responsible for the sizing?",
    "options": [
      "The customer who requested the item",
      "The Scrum Master independently",
      "The Developers who will do the work",
      "The Product Owner alone"
    ],
    "answer": "The Developers who will do the work",
    "explanation": "Developers are responsible for sizing; the Product Owner can help clarify trade-offs and context.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020"
  },
  {
    "id": "scrum-060",
    "domain": "Managing Products with Agility",
    "question": "True or false: The Product Backlog is complete and frozen when product development begins.",
    "options": [
      "True",
      "False"
    ],
    "answer": "False",
    "explanation": "The backlog evolves as product needs, learning and circumstances change.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020",
    "kind": "true-false"
  },
  {
    "id": "scrum-061",
    "domain": "Managing Products with Agility",
    "question": "A Product Owner needs to explain why several lower-priority requests were deferred. Which approach supports transparency?",
    "options": [
      "Make the current ordering and relevant decision context visible",
      "Keep the backlog secret until all work is done",
      "Create unrelated parallel priority lists for each stakeholder",
      "Claim every requested item has equal priority"
    ],
    "answer": "Make the current ordering and relevant decision context visible",
    "explanation": "Transparent ordering helps stakeholders understand trade-offs.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020"
  },
  {
    "id": "scrum-062",
    "domain": "Managing Products with Agility",
    "question": "A product is delivered successfully from a technical perspective, but customer adoption remains low. What should the Product Owner investigate?",
    "options": [
      "Whether every estimate matches actual hours",
      "Whether the product is generating intended customer outcomes and value",
      "Only whether the Developers used all available capacity",
      "Only how many tasks closed during the last Sprint"
    ],
    "answer": "Whether the product is generating intended customer outcomes and value",
    "explanation": "Product value is not established by completed output alone.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020"
  },
  {
    "id": "scrum-063",
    "domain": "Managing Products with Agility",
    "question": "A team forecasts a future delivery date from historical throughput. New complexity makes that history less representative. How should the forecast be treated?",
    "options": [
      "Ignore new information until after release",
      "Convert the forecast into individual daily quotas",
      "Update the forecast using current evidence and communicate uncertainty",
      "Guarantee the original date because it was already announced"
    ],
    "answer": "Update the forecast using current evidence and communicate uncertainty",
    "explanation": "Empirical forecasting adapts when assumptions and evidence change.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020"
  },
  {
    "id": "scrum-064",
    "domain": "Managing Products with Agility",
    "question": "Which TWO actions help assess whether a released feature provides value?",
    "options": [
      "Suppress feedback that challenges initial assumptions",
      "Collect relevant usage or outcome evidence",
      "Discuss feedback from actual customers or stakeholders",
      "Count lines of code as the sole success measure",
      "Require every feature to have the same estimated value"
    ],
    "answer": [
      "Collect relevant usage or outcome evidence",
      "Discuss feedback from actual customers or stakeholders"
    ],
    "explanation": "Value assessment needs evidence of outcomes and stakeholder experience.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020"
  },
  {
    "id": "scrum-065",
    "domain": "Managing Products with Agility",
    "question": "A Product Owner delegates backlog refinement activities to others. What remains true?",
    "options": [
      "The Product Owner retains accountability for effective backlog management",
      "Accountability is transferred permanently with the work",
      "The Scrum Master becomes the sole Product Owner",
      "Every Developer becomes a separate Product Owner"
    ],
    "answer": "The Product Owner retains accountability for effective backlog management",
    "explanation": "The Product Owner may delegate work but retains the accountability.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020"
  },
  {
    "id": "scrum-066",
    "domain": "Managing Products with Agility",
    "question": "A team works on two components of the same customer-facing product. Each has a separate backlog with conflicting priorities. What should the organization establish?",
    "options": [
      "A rule forbidding component integration",
      "One coherent Product Backlog and Product Goal for the product",
      "A third competing backlog to arbitrate individual tasks",
      "Separate Product Owners with no alignment"
    ],
    "answer": "One coherent Product Backlog and Product Goal for the product",
    "explanation": "One product benefits from a shared ordering and direction.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020"
  },
  {
    "id": "scrum-067",
    "domain": "Managing Products with Agility",
    "question": "True or false: The Product Owner must write every Product Backlog item personally.",
    "options": [
      "False",
      "True"
    ],
    "answer": "False",
    "explanation": "Others can perform backlog management work while the Product Owner remains accountable.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020",
    "kind": "true-false"
  },
  {
    "id": "scrum-068",
    "domain": "Managing Products with Agility",
    "question": "A Product Owner wants to inspect an early version with a representative group of users. The version meets the Definition of Done. What can the team do?",
    "options": [
      "Wait for every future backlog item to be complete",
      "Cancel the Sprint merely to allow feedback",
      "Avoid all customer contact until the annual release",
      "Make the usable version available to obtain feedback as appropriate"
    ],
    "answer": "Make the usable version available to obtain feedback as appropriate",
    "explanation": "Early delivery can generate evidence that improves decisions.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020"
  },
  {
    "id": "scrum-069",
    "domain": "Managing Products with Agility",
    "question": "A stakeholder asks to add an urgent regulatory change during a Sprint. What is the best response?",
    "options": [
      "Discuss its impact with the Product Owner and Developers, considering the Sprint Goal and urgency",
      "Automatically replace all current work without discussion",
      "Let the stakeholder directly assign Developers new tasks",
      "Ignore the request regardless of legal implications"
    ],
    "answer": "Discuss its impact with the Product Owner and Developers, considering the Sprint Goal and urgency",
    "explanation": "The team can negotiate scope as knowledge changes while protecting the Sprint Goal unless it becomes obsolete.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020"
  },
  {
    "id": "scrum-070",
    "domain": "Managing Products with Agility",
    "question": "A Product Owner is pressured to promise all backlog items at a fixed date despite significant uncertainty. Which response is appropriate?",
    "options": [
      "Ask the Scrum Master to commit on behalf of Developers",
      "Communicate realistic forecasts, trade-offs and uncertainty rather than a guarantee",
      "Guarantee the entire backlog to avoid uncomfortable discussion",
      "Remove uncertainty from reports by changing estimates"
    ],
    "answer": "Communicate realistic forecasts, trade-offs and uncertainty rather than a guarantee",
    "explanation": "Forecasts are conditional on evidence and capacity; scope and value can be managed.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020"
  },
  {
    "id": "scrum-071",
    "domain": "Managing Products with Agility",
    "question": "A business sponsor believes the Sprint Review is only a presentation of completed features. How should the team approach it?",
    "options": [
      "Prohibit changes to the Product Backlog after review",
      "Replace discussion with an email containing a task count",
      "Use it as a collaborative working session to inspect outcomes and discuss what to do next",
      "Limit stakeholders to passive attendance"
    ],
    "answer": "Use it as a collaborative working session to inspect outcomes and discuss what to do next",
    "explanation": "The review supports adaptation through collaboration with stakeholders.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020"
  },
  {
    "id": "scrum-072",
    "domain": "Managing Products with Agility",
    "question": "A product team has completed its current Product Goal. Which activity is appropriate?",
    "options": [
      "Continue using the completed goal indefinitely",
      "Create an unrelated goal for each team member",
      "Eliminate product direction because the first goal was achieved",
      "Evaluate results and establish a coherent next Product Goal when needed"
    ],
    "answer": "Evaluate results and establish a coherent next Product Goal when needed",
    "explanation": "Product Goals give successive strategic direction to the product.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020"
  },
  {
    "id": "scrum-073",
    "domain": "Managing Products with Agility",
    "question": "A Product Owner wants to make the Product Backlog easier to plan. Which refinement outcome is useful?",
    "options": [
      "Break down and clarify items so upcoming work is sufficiently understood",
      "Write every future implementation detail before any Sprint begins",
      "Set all items to the same priority",
      "Forbid changes after refinement"
    ],
    "answer": "Break down and clarify items so upcoming work is sufficiently understood",
    "explanation": "Refinement increases understanding and granularity where useful; it is ongoing.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020"
  },
  {
    "id": "scrum-074",
    "domain": "Managing Products with Agility",
    "question": "True or false: Product Backlog refinement is a mandatory formal Scrum event with a prescribed timebox.",
    "options": [
      "True",
      "False"
    ],
    "answer": "False",
    "explanation": "Refinement is ongoing work and is not a prescribed timeboxed event.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020",
    "kind": "true-false"
  },
  {
    "id": "scrum-075",
    "domain": "Managing Products with Agility",
    "question": "A proposed release contains only a partial feature set but solves an important customer problem and meets all applicable quality requirements. What should guide the release decision?",
    "options": [
      "The number of Developers who worked on the release",
      "A requirement to wait for the end of the quarter",
      "Expected value, risks, stakeholder needs and release constraints",
      "The rule that every originally imagined feature must ship together"
    ],
    "answer": "Expected value, risks, stakeholder needs and release constraints",
    "explanation": "Usable smaller releases can provide value and feedback; Scrum does not mandate a feature-complete batch release.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020"
  },
  {
    "id": "scrum-076",
    "domain": "Managing Products with Agility",
    "question": "A product has multiple stakeholder groups. The Product Owner gets feedback only from the largest customer. What improvement is useful?",
    "options": [
      "Assume every other group has identical needs",
      "Discontinue all feedback until the next launch",
      "Allow each group to control a separate team task list",
      "Seek relevant evidence from the other groups affected by product decisions"
    ],
    "answer": "Seek relevant evidence from the other groups affected by product decisions",
    "explanation": "Broader relevant feedback improves understanding of value and trade-offs.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020"
  },
  {
    "id": "scrum-077",
    "domain": "Managing Products with Agility",
    "question": "A team has limited capacity because of holidays and planned training. How should this affect the Sprint forecast?",
    "options": [
      "Developers should consider actual capacity and prior performance when selecting work",
      "Select the same amount regardless of capacity",
      "Have management enforce identical individual quotas",
      "Extend the Sprint to replace every lost hour"
    ],
    "answer": "Developers should consider actual capacity and prior performance when selecting work",
    "explanation": "Sprint forecasts should reflect available capacity and current knowledge.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020"
  },
  {
    "id": "scrum-078",
    "domain": "Managing Products with Agility",
    "question": "Which TWO signals can help a Product Owner decide whether to continue investing in a product direction?",
    "options": [
      "Evidence of changing customer or market needs",
      "The number of meetings held by the Scrum Master",
      "The amount of unused formatting in backlog descriptions",
      "A requirement to spend the entire initial budget",
      "Observed progress toward desired outcomes"
    ],
    "answer": [
      "Observed progress toward desired outcomes",
      "Evidence of changing customer or market needs"
    ],
    "explanation": "Investment decisions benefit from empirical evidence of outcomes and changing needs.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020"
  },
  {
    "id": "scrum-079",
    "domain": "Managing Products with Agility",
    "question": "A Product Owner orders an exploratory item high in the backlog because a regulatory dependency is poorly understood. Is this compatible with value-based ordering?",
    "options": [
      "No, all research must occur outside Sprints",
      "Yes, but only when the Scrum Master becomes Product Owner",
      "Yes, reducing important uncertainty can support future value",
      "No, only directly revenue-producing work can be ordered highly"
    ],
    "answer": "Yes, reducing important uncertainty can support future value",
    "explanation": "Learning and reducing material risk can contribute to effective product decisions.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020"
  },
  {
    "id": "scrum-080",
    "domain": "Managing Products with Agility",
    "question": "True or false: The Product Owner can represent many stakeholders while remaining one accountable individual.",
    "options": [
      "False",
      "True"
    ],
    "answer": "True",
    "explanation": "The Product Owner may represent many needs but the accountability is not a committee.",
    "origin": "original draft",
    "references": [
      "https://scrumguides.org/scrum-guide.html",
      "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    ],
    "reviewStatus": "draft",
    "examVersion": "Scrum Guide 2020",
    "kind": "true-false"
  }
]);})();
