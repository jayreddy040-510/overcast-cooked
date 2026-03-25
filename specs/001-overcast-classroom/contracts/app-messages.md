# Contract: Daily App Messages (breakout acknowledgment)

Used for **FR-013** minimal breakout: no separate rooms; optional broadcast so all clients can show acknowledgment.

## Message shape

All messages are JSON sent via Daily `sendAppMessage` / received in `onAppMessage`.

### `overcast:breakout`

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `type` | literal `"overcast:breakout"` | yes | Discriminator |
| `action` | `"start"` \| `"ack"` | yes | Instructor starts; clients may echo ack for UI |
| `cohortId` | number 1–6 | yes | Which cohort room |
| `ts` | number | yes | `Date.now()` for ordering |

**Behavior:** On `action: "start"`, clients MUST show a **clear acknowledgment** (toast, banner, or inline state) per FR-013. No participant assignment.

### Versioning

Prefix messages with `overcast:` namespace; future types add new `type` values without breaking unknown receivers.
