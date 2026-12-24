# live-multi-judgment

Empirical category from `research/taxonomy.md` (cluster **C**).

**Shape:** As state changes (keystrokes, stream), fan out many independent Scores/Nouls on the same state; UI updates in <~200ms.

| Recipe | Role |
|---|---|
| `typewriter-panel` | Live tone / clarity / urgency / AI-written / intent panel on a draft. |
| `ticket-fanout` | Speculative multi-Q ticket briefing → route bucket or escalate. |
| `notes-coverage-tick` | Live checklist tick: one Score per not-yet-covered criterion over the transcript so far → covered criterion ids (Intelliprompter shape). |
| `generative-ui` | As-you-type UI: one Noul per component + out-of-scope Noul + field Choices + "value given" Nouls → show (> 0.7) / suggestion chip (0.3–0.7) / hide, LLM offer or keep typing, fill a field only when its component shows and its value is given (TypeSafe generative UI demo). |
| prompt-coach | As-you-type prompt checklist: 16 Nouls + one size Score -> seven part statuses, with 0.6/0.4 hysteresis and size-dependent requirements (sfrieson/prompt-coach). |
