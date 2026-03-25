# Feature Specification: Overcast Classroom Lobby & Live Sessions

**Feature Branch**: `001-overcast-classroom`  
**Created**: 2026-03-25  
**Status**: Draft  
**Constitution**: Feature work MUST comply with `.specify/memory/constitution.md` (Overcast Cooked), including clarity for newcomers, useful comments, and lean file structure unless the plan documents a split.  
**Input**: User description: "we are looking to build a video based classroom application called Overcast. The application provides a main lobby that displays 6 potential classrooms that the user can drop into. When they click on one of the classrooms they are taken to a live video feed of the classroom. They can, at any point, return to the lobby to attend a different classroom. Alternatively if a user clicks the instructor option from the lobby they enter into Instructor mode. When the user clicks a room from instructor mode they are given additional instructor privileges such as the ability to mute participants and begin breakout rooms. You should reference the image provided for the functional flow."

**Design reference**: Functional wireframe (lobby, student class view, instructor class view) is captured in `functional-design-wireframe.png` in this feature directory.

## Clarifications

### Session 2026-03-25

- Q: What should this release deliver for the video feed itself? → A: Full multi-participant live video (Option A: typical send/receive for participants in each cohort).
- Q: How should authentication work for this release? → A: No authentication—anyone can use the lobby and cohort sessions (Option A).
- Q: What happens if the user changes the Students/Instructors toggle while in a class session? → A: Mode can only be changed from the lobby; in a class session the toggle is disabled or ignored until the user returns to the lobby (Option A).
- Q: What is the intended upper bound for concurrent participants in a single cohort’s live session? → A: Small cohorts—up to **10** concurrent participants per cohort (Option A).
- Q: What should “Start breakout rooms” do in the product? → A: **Minimal**—control is present and acknowledged; detailed breakout behavior is explicitly deferred (Option C).

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Join a cohort from the lobby as a student (Priority: P1)

A learner opens Overcast and lands on the main lobby. They see six cohort classrooms, choose one, and enter a live classroom experience with a prominent video area and session context. They can leave the classroom and return to the lobby to pick a different cohort.

**Why this priority**: Without lobby navigation and the student classroom view, the product delivers no classroom value.

**Independent Test**: From the lobby with Student mode selected, select any cohort card and confirm the student classroom layout (session title, video area, descriptive content, return action). Confirm return restores the six-cohort lobby.

**Acceptance Scenarios**:

1. **Given** the user is on the main lobby with **Student** mode active, **When** they activate a cohort card (e.g., Cohort 1), **Then** they see that cohort’s class session view with a live video presentation area and a clear way to return to the lobby.
2. **Given** the user is viewing a cohort’s class session as a student, **When** they choose to return to the main lobby, **Then** they see the lobby with all six cohorts available again.
3. **Given** the user returned to the lobby, **When** they select a different cohort card, **Then** they enter that cohort’s class session (not the previous cohort unless they chose the same one).

---

### User Story 2 - Teach or moderate with instructor controls (Priority: P2)

An instructor switches to **Instructor** mode from the lobby, selects a cohort, and enters the same classroom layout as students but with an additional control area for instructional actions such as muting participants and starting breakout rooms.

**Why this priority**: Instructor-specific capabilities differentiate moderation from attendance and match the product’s classroom promise.

**Independent Test**: With **Instructor** mode active, enter a cohort classroom and confirm the control panel appears with **mute participants** and **start breakout rooms**; use mute and confirm participant impact when others are connected; use **start breakout rooms** and confirm a clear acknowledgment. Confirm the panel is absent in student mode.

**Acceptance Scenarios**:

1. **Given** the user is on the main lobby, **When** they switch to **Instructor** mode and select a cohort, **Then** they see the class session view with the instructor control panel in addition to the video area and session content.
2. **Given** the user is in a cohort class session in **Instructor** mode, **When** they use **mute participants**, **Then** affected participants’ audio (or equivalent) is suppressed per the action in the live session when participants are connected.
3. **Given** the user is in a cohort class session in **Instructor** mode, **When** they use **start breakout rooms**, **Then** they receive a clear **acknowledgment** (e.g., confirmation or visible session state); **separate breakout spaces or participant assignment** is not required in this release (see FR-013).
4. **Given** the user is in **Student** mode, **When** they enter a cohort class session, **Then** they do not see the instructor control panel.

---

### User Story 3 - Consistent global layout and mode switching (Priority: P3)

Across lobby and classroom screens, the user always sees consistent branding, a clear Student/Instructor mode control, and footer attribution. Mode is chosen on the **lobby** before entering a cohort; in a session the header still reflects the active mode but **does not** switch layouts until the user returns to the lobby.

**Why this priority**: Reduces mistaken joins and aligns with the provided functional design (header toggle, footer).

**Independent Test**: Navigate lobby and both classroom variants; confirm header brand, mode toggle, and footer appear on each screen state described in the wireframe. From a class session, confirm the mode toggle does not change the active mode until after returning to the lobby.

**Acceptance Scenarios**:

1. **Given** the user is on any primary screen (lobby or class session), **When** they view the header, **Then** they see the Overcast identity and a two-option control for **Students** vs **Instructors** with the active option clearly distinguished.
2. **Given** the user is on any primary screen, **When** they view the footer, **Then** they see the “Powered by the Overclock Accelerator” attribution.
3. **Given** the user is on the lobby, **When** they set the mode toggle, **Then** the next cohort they enter matches that mode (student layout vs instructor layout with controls).
4. **Given** the user is in a cohort class session, **When** they attempt to change **Students** / **Instructors** from the header, **Then** the active mode for that session does not change (toggle disabled, ignored, or equivalent) until they return to the lobby.

---

### Edge Cases

- User returns to the lobby while a session is ongoing: they can join another cohort; the product does not need to preserve the prior session’s playback position for this release (sessions are live-first).
- User switches **Students** / **Instructors** while on the lobby: the next cohort they open uses the newly selected mode.
- User attempts to switch **Students** / **Instructors** while in a class session: the mode **does not** change for that visit; they must use **Return to Main Lobby**, then change mode on the lobby before entering a cohort again.
- **Unauthenticated access**: Any visitor can choose **Instructor** mode; instructor controls are **not** backed by verified roles. The product assumes a **trusted or demo context** (e.g., private network, controlled pilot, or staging)—not public-internet abuse resistance without a future auth story.
- Video feed temporarily unavailable: the user sees an explicit empty or error state in the video region with guidance to retry or return to the lobby.
- Instructor actions when no participants are connected: **mute** still provides a clear result (e.g., “no participants”); **start breakout rooms** still provides acknowledgment.
- **Cohort at capacity (~10 participants)**: An additional user attempting to join MUST receive a clear outcome (e.g., session full message or equivalent)—not a silent failure or broken media.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The system MUST present a **main lobby** listing exactly **six** cohort classrooms (labeled consistently, e.g., Cohort 1 through Cohort 6) so a user can choose where to enter.
- **FR-002**: The system MUST provide **Student** vs **Instructor** mode selection on the **lobby** so users choose their role **before** entering a cohort. The class session header MUST show the same two-option control with the **current** mode clearly indicated (wireframe consistency).
- **FR-003**: While the user is in a cohort class session, the system MUST **not** change the active Student/Instructor mode in response to header control interaction; changing mode for a **new** visit MUST only occur from the lobby after **Return to Main Lobby** (or equivalent). The header control in-session MUST be disabled, non-interactive, or ignored—without changing the session layout mid-flight.
- **FR-004**: The system MUST navigate the user from the lobby into a **cohort class session** when they select a cohort card, showing a session title that identifies the cohort (e.g., “Cohort N: Class Session”).
- **FR-005**: In **Student** mode, the class session MUST display a **live video area** for the classroom feed, supporting text or descriptive content associated with the session, and a **Return to Main Lobby** (or equivalent) action that restores the lobby view.
- **FR-006**: In **Instructor** mode, the class session MUST include everything in FR-005 **plus** a **control panel** region with at least: **mute participants** and **start breakout rooms** as distinct, discoverable actions.
- **FR-007**: The system MUST NOT show the instructor control panel when the user entered the class session in **Student** mode.
- **FR-008**: The system MUST keep **Return to Main Lobby** (or equivalent) available from any class session view so users can exit to the lobby at any time.
- **FR-009**: The system MUST display **Overcast** branding in the header and **Powered by the Overclock Accelerator** (or agreed equivalent text) in the footer on lobby and class session screens, matching the functional design layout.
- **FR-010**: Within each cohort class session, the system MUST provide **multi-participant live video and audio** so participants in that cohort can publish and subscribe to one another in real time (standard classroom-style send/receive, not broadcast-only or non-functional placeholders for media).
- **FR-011**: The system MUST **not** require sign-in, accounts, or credentials to reach the lobby or to join cohort sessions for this release (open access).
- **FR-012**: The system MUST support **up to 10 concurrent session participants** per cohort (audio/video participation as designed). If an **11th** participant attempts to join the same cohort session, the system MUST surface a clear **capacity** outcome (e.g., “session full”) and MUST NOT leave the user without feedback.
- **FR-013**: The **mute participants** action MUST affect the live session for targeted participants when applicable (e.g., audio muted) in line with **FR-010**. The **start breakout rooms** action MUST be **usable** and MUST produce a **clear acknowledgment** (e.g., confirmation toast, banner, or session flag). **Separate breakout groups, distinct media rooms, or automated participant assignment** to breakouts is **out of scope** for this release and is deferred to a future specification.

### Key Entities *(include if feature involves data)*

- **Cohort (classroom slot)**: One of six joinable classrooms; has a stable label (Cohort 1…6) and session-facing title; links lobby selection to class session content.
- **Application mode**: **Student** or **Instructor**; determines whether instructor-only controls appear after joining a cohort. Mode is **self-selected in the UI** only—there is no verified instructor identity in this release (see FR-011).
- **Class session view**: The in-room experience for a selected cohort, comprising video region, optional descriptive content, navigation back to lobby, and conditionally the instructor control panel.
- **Session participant**: A user connected to a cohort’s live media session; may publish and receive video/audio per product rules and mode (student vs instructor).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: In moderated usability tests, **at least 90%** of first-time participants successfully complete: open lobby → join one cohort as a student → return to lobby → join a different cohort, without facilitator intervention.
- **SC-002**: In the same tests, **at least 90%** of participants who are asked to “join as an instructor and find **mute** and **breakout** controls” succeed **within 3 minutes** of entering instructor mode and opening a cohort (finding and activating both; breakout acknowledgment is sufficient per FR-013).
- **SC-003**: **100%** of attempted “return to lobby” actions from a class session restore the six-cohort lobby view in under **10 seconds** of user-perceived wait under normal network conditions.
- **SC-004**: Observer rubric: **100%** of reviewed class session screens show correct mode behavior (student vs instructor layout) matching the selected mode on the lobby before entry.
- **SC-005**: In structured validation with **10** concurrent participants in one cohort session, **at least 90%** of runs complete the **join → interact → return to lobby** path without a blocking failure attributable to capacity or undefined behavior at the stated limit.

## Assumptions

- Users have bandwidth suitable for **live video** class sessions; degraded experience is handled via clear messaging rather than full offline support in this release.
- **Multi-participant media** is in scope for this release (see FR-010 and clarifications): cohort sessions use real-time participant video/audio, not a UI-only mock of the media layer.
- **Six cohorts** are fixed for this release; scaling or dynamic cohort lists is out of scope unless added later.
- **Concurrency**: Each cohort session is sized for **up to 10** concurrent participants (see FR-012); larger classes are out of scope for this release unless revisited.
- **Authentication** is **out of scope** for this release (see FR-011): no accounts, roster integration, or verified instructor identity; those belong to a future specification if the product moves beyond trusted environments.
- **Mute participants** applies to participants in the same cohort session when connected; enforcement is **session-based**, not identity-based, until authentication exists. **Breakout rooms** in this release are **acknowledgment-only** (see FR-013); full breakout mechanics are deferred.
- The visual structure follows the provided wireframe (grid lobby, large video region, control strip for instructors); static marketing or card imagery may remain illustrative until final art is available—the **live video region** itself is not treated as a non-functional placeholder.

## Implementation alignment *(2026-03-25)*

Non-normative pointers for engineering (see `plan.md`, `research.md`, `quickstart.md`):

- **Video platform:** [Daily](https://www.daily.co/) via `@daily-co/daily-react` and `@daily-co/daily-js` (with `jotai`). Reference docs: [daily-react llms.txt](https://context7.com/daily-co/daily-react/llms.txt), [daily-js llms.txt](https://context7.com/daily-co/daily-js/llms.txt).
- **App stack:** Next.js (App Router), TypeScript, Tailwind CSS v4, deploy target **Vercel** with **Route Handlers** for meeting-token issuance when rooms require server-side tokens.
- **Data:** **No database** for this release; **six cohorts** map to **predefined Daily room URLs** in environment variables for local and deployed runs.
- **Visual design:** Futuristic minimal UI—**black** base, **neon teal** (`#00FFD1`) highlights, **amber/orange** (`#FFBD17`) accents, bold geometric sans headings, grid layouts, high-contrast CTAs—aligned with the Overclock-style brief while keeping **Overcast** product naming in UI copy per FR-009.
