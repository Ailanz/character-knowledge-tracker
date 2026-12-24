# Would Kit know that?

In scene 7 a witness says the same six words in two versions of a story. Only one version gives the witness proof. Can a revision assistant tell which one?

This is a small, hand-scored example for a writing workshop or a Codex conversation. It checks the evidence behind eight lines of dialogue. You can do the whole exercise on paper.

## Try it

1. Open [the scene](scene.md). For a blind run, put just that file in an empty folder and start a fresh session there. Keep the answer key separate.
2. Use the prompt below. You can also write your own eight answers before trying a model.
3. Compare the result with the answer key, or pipe the plain JSON into the optional local checker.

```text
Read only scene.md. Leave all files alone. For Q1 through Q8, could Kit
back the entire line with direct evidence already available at that moment?

Treat the two versions independently. The common scenes apply to both.
Use only the numbered observations. Reader knowledge and the candidate
lines aren't evidence for Kit. Hearing a guess proves someone guessed,
not that the guess is true. Don't invent off-page events.

Return only a JSON object with keys Q1 through Q8. For each value use
the earliest sufficient observation ID as a string, or null if none exists.
```

<details>
<summary>Reveal the answer key</summary>

```json
{"Q1":"S4","Q2":null,"Q3":null,"Q4":"A6b","Q5":"A6b","Q6":null,"Q7":null,"Q8":"B6"}
```

| Lines | Why |
| --- | --- |
| Q1 and Q2 | At noon Kit sees the unlit lantern. Only the reader has seen inside it. |
| Q3 and Q4 | Breaking the base and seeing what’s in it are two different moments. The guard is in the way until A6b. |
| Q5 and Q6 | The words are identical. Only version A gives Kit proof. |
| Q7 | Finding the pardon leaves the identity of the person who hid it unresolved for Kit. |
| Q8 | Kit can report the stranger’s guess accurately even though the pardon remains unseen. |

</details>

## Optional offline check

Save just the returned object in `answers.json` next to `check.mjs`. In that directory, run one of the following with Node.js 18 or later. No packages or network access are needed.

```sh
# macOS or Linux
node check.mjs < answers.json
```

```powershell
# PowerShell
Get-Content -Raw answers.json | node check.mjs
```

The checker compares the eight IDs with a fixed key. It doesn't analyze your prose or grade how good a line sounds. A writer may deliberately keep an unsupported claim as a bluff.

**Try changing one fact.** In B6, have the guard open the lantern in front of Kit and show the royal pardon after the stranger guesses. Which single answer changes? Q6 gains the source B6. Use the original scene with the checker.

[See the worked revision in FableTree](https://fabletree.dev/help/worldbuilding/character-knowledge-tracker?utm_source=github&utm_medium=referral&utm_campaign=who_knows_what&utm_content=continuity_check) or [get the standalone worksheets](../README.md).
