<div align="center">

# ⚡ SURGE
### Strategic Utilisation & Risk-Guided Energy Engine

**A real-time decision engine for the hardest call on the pit wall: burn the energy, or bank it.**

Built for **TrackShift Innovation Challenge 2026** · Plaksha University, Mohali
Theme: **AI Motorsport Intelligence** · Problem Statement: **Energy & Overtake Intelligence**

`Team Kairos`

![Status](https://img.shields.io/badge/status-idea--submitted-red)
![Theme](https://img.shields.io/badge/theme-AI%20Motorsport%20Intelligence-black)
![Made at](https://img.shields.io/badge/built%20for-TrackShift%202026-red)
![License](https://img.shields.io/badge/license-MIT-lightgrey)

</div>

---

## 🏁 We've been here before.

Last year, a version of this team stood in this same building for **TrackShift 2025**, pitching **AEGIS** — an F1 race-strategy visualizer with a Las Vegas circuit demo, a chaos engine, and a genuinely good idea buried under a hackathon-weekend prototype that never got its backend built in time.

We didn't win. The idea was right. The execution ran out of clock.

This year we're back — sharper, scoped tighter, and running a decision engine that actually decides things in real time instead of just visualizing them. **Team Kairos isn't here to compete this time. We're here to take first place.**

---

## 🎯 The Problem

> *Optimizing finite electrical energy deployment while balancing immediate overtake opportunities against long-term race performance and rule compliance.*

Every lap, a race strategist faces the same unsolvable-by-hand equation:

| Constraint | Why it's brutal |
|---|---|
| **Finite energy** | Deployable electrical energy (ERS/battery) is capped per lap and per race. Burn it wrong, and it's gone for good. |
| **Fleeting windows** | Overtake opportunities last a handful of corners. Miss the timing and the energy spent chasing it is wasted. |
| **Hard compliance** | Every deployment decision must respect regulatory limits. A violation isn't a bad call — it's a penalty. |

Today, this decision is made on instinct, radio chatter, and a strategist's gut under pressure. **SURGE replaces the gut call with a quantified one — in milliseconds, not after the race.**

---

## 💡 What SURGE Does

SURGE is a **live decision-support engine**, not a dashboard. It ingests race-state signals and returns a ranked, explainable recommendation before the window closes.

**Inputs (live, per tick):**
- Gap to car ahead / behind
- Lap number & laps remaining
- Remaining energy budget (SOC)
- Tyre compound & degradation state
- Proximity to DRS-enabled zone

**Output (in <200ms):**

```
┌─────────────────────────────────────────┐
│  RECOMMENDATION: ATTACK                  │
│  Lap 34 · Turn 6 window                  │
│  ─────────────────────────────────────   │
│  Success probability     71%             │
│  Energy cost              2.1 MJ         │
│  Rule compliance          ✅ Within limit │
│  Net expected gain        +0.6s / lap    │
└─────────────────────────────────────────┘
```

Unlike a static state-of-charge readout, SURGE runs **live Monte Carlo rollouts of the remaining race** under every strategy option — so the recommendation isn't a snapshot, it's a projection.

---

## 🧠 Why This Is Different (and why it's ours to win)

| | Static SOC Dashboards | **SURGE** |
|---|---|---|
| Battery state | Shows current % only | Simulates forward, not just displays |
| Overtake windows | Not modeled | Scored for risk-reward, live |
| Explainability | None — "just a number" | Every call comes with the "why" |
| Compliance | Manual strategist judgment | Hard-validated, zero tolerance |
| Decision speed | Minutes, human-paced | <200ms, machine-paced |

---

## 🏗️ Architecture

```
                    ┌────────────────────┐
                    │   DATA LAYER        │
                    │  FastF1 telemetry    │
                    │  + synthetic sim     │
                    └─────────┬───────────┘
                              │
                    ┌─────────▼───────────┐
                    │  DECISION ENGINE     │
                    │  MCTS strategy search│
                    │  + PPO policy refine │
                    │  + XGBoost prob model│
                    └─────────┬───────────┘
                              │
                    ┌─────────▼───────────┐
                    │  SERVING LAYER       │
                    │  FastAPI · WebSocket │
                    │  <200ms latency SLA  │
                    └─────────┬───────────┘
                              │
                    ┌─────────▼───────────┐
                    │  LIVE DASHBOARD      │
                    │  React · Recharts/D3 │
                    │  energy gauge +      │
                    │  risk-reward heatmap │
                    └──────────────────────┘
```

### Core Components

| Component | Model / Tool | Why |
|---|---|---|
| Strategy search | Monte Carlo Tree Search (MCTS) | Explores multi-step deploy/hold decisions under uncertainty without needing pre-labeled "correct" strategies — proven in Formula-E strategy research |
| Policy refinement | PPO (Stable-Baselines3) | Published research shows MCTS+PPO outperforms plain MCTS on multi-lap energy problems |
| Overtake probability | XGBoost | Fast, accurate on tabular race-state features, and light enough to retrain live during a hackathon build |
| Rule validator | Deterministic rule engine (not ML) | Compliance must be 100% guaranteed, never "probably compliant" |

---

## 📊 Validation Plan

- [ ] **Backtesting** — run against real historic races (FastF1), compare recommended windows to what actually happened
- [ ] **Monte Carlo stress-test** — hundreds–thousands of synthetic races vs. greedy/random baseline strategies
- [ ] **Rule-compliance check** — hard validator against public energy-deployment limits, zero-violation tolerance
- [ ] **Latency benchmark** — sub-200ms recommendation return, pit-wall viable
- [ ] **Human-in-the-loop** — manual strategist calls vs. SURGE-assisted calls, compared on quality and speed

---

## 📚 Research Foundation

This isn't built on vibes. The approach is grounded in published race-strategy AI research:

- Liu & Fotouhi (2020), *Formula-E race strategy development using ANNs and Monte Carlo Tree Search* — foundational precedent for MCTS in multi-lap energy strategy
- *Application of advanced tree search and PPO on Formula-E race strategy development* (ScienceDirect) — shows MCTS+PPO beats plain MCTS for multi-lap energy/thermal management
- *Race Strategy Reinforcement Learning: Optimising Pitstop Strategy with Emergent Tactics in F1* (Springer, 2026) — current state-of-the-art survey
- *Data-driven pit stop decision support for Formula 1 using deep learning models* (PMC) — uses FastF1 telemetry, same data source as SURGE
- *Optimal EV Battery Management Using Q-learning for Sustainability* (MDPI) — reward-function design pattern for our cross-domain framing

Most existing literature optimizes **tyre and pit-stop timing** as isolated problems. Very little treats **energy deployment and overtake timing as a joint real-time risk-reward decision** — that gap is exactly where SURGE sits.

---

## 🌍 Beyond the Track

> *"Motorsport is no longer the destination — it is the proof of concept."*

The underlying pattern — **a finite resource, a timing decision under risk, a hard compliance constraint** — repeats far beyond racing:

| Domain | The Same Trade-off |
|---|---|
| ⚡ EV Fleets | Regen vs. aggressive acceleration to hit delivery deadlines within a battery budget |
| 🔋 Grid & Solar Dispatch | Discharge stored energy for a price spike, or hold reserve for peak demand |
| 🚁 Drone Delivery | Battery budget vs. speed-to-deadline across multi-stop routes |
| 🏥 Healthcare Triage | Commit scarce ICU oxygen/blood-bank stock now vs. reserve for anticipated demand |
| 📈 Financial Trading | Timing a risk-budgeted aggressive trade within a daily risk limit |
| 🏏 Cricket Strategy | Deploying overs, wickets, and reviews under match-defined constraints |

SURGE's core engine is domain-agnostic by design — swap the race-state schema for a delivery-route or grid-dispatch schema and the same MCTS + risk-scoring loop applies.

---

## 🛠️ Tech Stack

**Data**
- FastF1 (official F1 telemetry & timing feed)
- Custom Python race-state simulator for synthetic scenarios

**Decision Engine**
- Python, Monte Carlo Tree Search
- PPO / DQN via Stable-Baselines3
- XGBoost for overtake-probability scoring

**Serving**
- FastAPI, REST + WebSocket
- Docker

**Dashboard**
- React, Recharts / D3
- Live energy-budget gauge, per-lap risk-reward heatmap

---

## 🚀 Getting Started

```bash
git clone https://github.com/team-kairos/surge.git
cd surge
```

**Backend**
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

**Frontend**
```bash
cd frontend
npm install
npm run dev
```

App runs at `http://localhost:3000` · API at `http://localhost:8000`

```
surge/
├── backend/
│   ├── engine/
│   │   ├── mcts.py              # Strategy search core
│   │   ├── policy_ppo.py        # PPO policy refinement
│   │   └── overtake_model.py    # XGBoost probability model
│   ├── validator/
│   │   └── rule_compliance.py   # Hard energy-limit checks
│   ├── api/
│   │   └── ws_stream.py         # Live recommendation stream
│   └── main.py
├── frontend/
│   ├── app/
│   ├── components/
│   │   ├── EnergyGauge.tsx
│   │   └── RiskRewardHeatmap.tsx
│   └── store/
├── data/
│   └── fastf1_pipeline.py       # Historic race ingestion
├── docker-compose.yml
└── README.md
```

---

## 🏎️ Team Kairos

| Name | Role | Focus |
|---|---|---|
| **Aditi Rajput** | Product Lead · AI/Decision Systems | Problem framing, MCTS + XGBoost decision engine, architecture, research grounding |
| **Vaidehi Wate** | Frontend Lead | React dashboard, energy gauge & risk-reward heatmap, UI/UX |
| **Hiranya Raut** | Backend Lead | FastAPI architecture, WebSocket serving, latency optimization |
| **Pranjal Gupta** | Data & Validation Lead | FastF1 pipeline, race-state simulator, Monte Carlo stress-testing |

---

## 🗺️ Roadmap

- [x] Idea submission — Problem statement locked, architecture designed
- [ ] Challenge Day build — full decision engine + live dashboard
- [ ] Post-hackathon — real telemetry integration beyond FastF1's public dataset
- [ ] Stretch — pilot the cross-domain (EV fleet / grid dispatch) variant

---

## 📝 A Note on Data

Race-state data used for the Challenge Day build combines real historic telemetry (via FastF1) with a synthetic race-state simulator for scenarios beyond what public data covers. This is disclosed per the competition's originality rules — nothing here is presented as live operational F1 data.

---

<div align="center">

**Team Kairos** · TrackShift Innovation Challenge 2026 · Parul University, Vadodara

*Last year we watched someone else take the trophy. This year we're not leaving Mohali without it.*

</div>
