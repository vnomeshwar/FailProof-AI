# User personas and discovery questions

Session FP-001 · Understand · 7 December 2026

These are **hypothetical personas**. The roles describe whom to recruit and what to ask. Their pain points, current workarounds and reasons to adopt the tool require validation with recent examples.

| Role | Job to do | Possible pain and workaround | What to validate |
| --- | --- | --- | --- |
| Web developer on a small team (primary) | Turn a ticket into a confirmed defect, verify the fix and review the test. | Rebuilds the user's starting state, asks for clarification, and writes a test in the team's existing suite. May skip the test when another issue is urgent. | Which part consumes active time, and would reviewing the generated test be faster than writing it? |
| QA engineer or test owner (primary) | Produce reproducible evidence and maintain tests that colleagues trust in CI. | Records a screen capture or uses a browser test recorder, then rewrites steps and stabilizes tests. May veto a test that fails intermittently. | What evidence and assertion quality are needed to accept a new test? Who maintains it after the UI changes? |
| Open-source web app maintainer (secondary) | Triage reports from contributors and preserve fixes with limited review time. | Requests a minimal example or asks the reporter to retry on a supported version. May struggle to run historical builds. | Are representative reports and good/bad versions accessible? Is setup burden small enough for occasional use? |
| Support or product teammate (reporting partner) | Relay what the user experienced and capture enough detail for engineering. | Shares a ticket, recording or screenshot and returns to the reporter for missing context. | What can the reporter realistically provide, and what data is safe and permitted to pass along? |

**Recruitment proposal.** Aim for five short interviews across at least three teams. Start with two developers and two QA staff, then add a maintainer or support partner. Include a team with browser tests and one that handles reproduction manually. This is a small discovery sample. Keep participant counts and examples visible when interpreting themes.

## Questions to ask

Use a recent, shareable functional bug report. Ask for a redacted walkthrough and capture the steps the person actually took before describing FailProof AI.

1. Can you walk me through the last browser bug you tried to reproduce, from the report to your first reliable observation?
2. What information arrived with the ticket? What did you ask for, and which detail made a difference?
3. Which browser, build and starting data did you need? How did you obtain or reset them?
4. What did you use first, such as a ticket template, a recording, a session replay or a test recorder? What did you have to do by hand afterward?
5. Where did you spend hands-on time, and where were you waiting? Which timings can you recover from the ticket or other records?
6. What told you a rerun had reached the same bug? How did you tell a setup error apart from the reported behavior?
7. How did you confirm the fix? Did a regression test get merged? What determined that decision?
8. Who owns browser tests when they break? What would make you reject a generated test during review?
9. Which reports or artifacts may be shared with outside tools? What would your team require for data handling and storage?
10. After seeing the proposed report-to-test workflow, where would it fit into your last real case? Which step would you keep doing yourself, and why?

## How to interpret what you learn

- Record the role, tools, missing context, observed workarounds, time sources and whether a test made it into CI. Mark time estimates as participant recollections. Keep examples anonymous and obtain permission before retaining any artifacts.
- Compare cases where a good recording already existed with cases that started from text alone. Compare teams that maintain browser tests with teams that rarely write them.
- Look for repeatable pain across separate teams and ask for evidence of actions, such as a request for clarification or a rejected test. If the biggest bottleneck is access to test data, prioritize studying that setup cost. If recorders already solve the handoff cheaply, narrow or reconsider the product hypothesis.
