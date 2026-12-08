# Ceteris Panic — IB DP Economics Sitcom Bible

## Show Premise
**Ceteris Panic** is a mockumentary comedy set in **IB Econ Room E1** (IB Diploma Economics Policy Desk (SL/HL), Singapore). Five recurring characters — two humans and three animated subject props — turn every topic of **IB DP Economics** into a crisp, memorable, exam-accurate episode.

## Cast & Voices (Kokoro TTS)
| Key | Display Name | Voice | Role |
|---|---|---|---|
| `devon` | DEVON ONG, 17 | `am_puck` | IB Economics HL student · Shifts the demand curve when only price changed. |
| `ms_menon` | MS MENON | `bf_emma` | IB Economics Examiner · Insists on labelled axes, welfare loss & evaluation. |
| `curve` | CURVE | `bm_george` | Supply-demand orb · Labels P, Q, DWL, AD/AS and Keynesian L-curves. |
| `elast` | ELASTIC | `af_bella` | PED/YED/XED card · Calculates tax incidence & Marshall-Lerner. |
| `macro` | POLICY | `af_sky` | Policy-tradeoff shield · Balances fiscal, monetary & exchange-rate effects. |
| `narr` | Narrator | `af_heart` | Crisp documentary narrator framing scenes and transitions. |

## Editorial & Technical Rules
1. **Source of truth:** Every definition, equation, case study, quotation, or exam trap MUST come strictly from this topic's own `guide.ts` (or `lib/topics/<topic>.ts` for `Y11Science`).
2. **Arithmetic & quotations:** Every number and sign spoken aloud MUST match the displayed working; every quotation inside quotes MUST be verbatim from `guide.ts` (use `…` for omissions).
3. **Explain technical terms on first use** clearly for the target year group.
4. **No single `*` italics or backticks** in `cap` or SVG card strings (`**bold**` only). End `META["dek"]` with `— {chapters} scenes.`.
5. **Kit registration:** Set `META["kit"] = ["sitcom", "ibecon"]`.

## Visual Kit (`lessons/engine/ibecon.js`)
- `ibeconDirector(S)` — Mockumentary director (`d.add`, `d.who`, `d.shot`, `d.mood`, `d.look`, `d.lower`, `d.pop`, `d.shake`, `d.upd`).
- `ibeconTitle(parent, epLine)` — Cold-open / title card for **CETERIS PANIC**.
- `ibeconRoom(parent)` & `ibeconStageBg(parent)` — Primary classroom/studio set and spotlight stage.
- `ibeconCast(parent, kind, o)` — Animated cast puppets (`devon, ms_menon, curve, elast, macro`).
- `ibeconCard`, `ibeconSteps`, `ibeconCompare`, `ibeconStamp`, `ibeconQuizScene(S, o)`.
