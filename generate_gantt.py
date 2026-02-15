import pandas as pd
import matplotlib.pyplot as plt
import matplotlib.dates as mdates
from datetime import datetime, timedelta

# -----------------------------
# Time window (as requested)
# -----------------------------
project_start = datetime(2026, 1, 25)
project_end   = datetime(2026, 5, 15)

# -----------------------------
# Agile sprints: 2-week cadence starting 25 Jan
# -----------------------------
sprints = []
s_start = project_start
i = 1
while s_start < project_end:
    s_end = min(s_start + timedelta(days=13), project_end)  # ~14-day sprint
    sprints.append((f"S{i}", s_start, s_end))
    s_start = s_start + timedelta(days=14)
    i += 1

def S(n): return sprints[n-1][1]  # sprint n start
def E(n): return sprints[n-1][2]  # sprint n end

# -----------------------------
# Logical, general plan
# -----------------------------
tasks = [
    ("Developing (overall)",                                project_start, project_end, "overall"),
    ("Documentation (continuous)",                          project_start, project_end, "support"),
    ("Setup + foundations (S1–S2)",                         S(1), E(2), "foundation"),
    ("Backend development (S2–S6)",                         S(2), E(6), "build"),
    ("Frontend development (S2–S6)",                        S(2), E(6), "build"),
    ("AI agent development (S3–S6)",                        S(3), E(6), "build"),
    ("Module integration (BCP/SLA/Drills) (S5–S7)",          S(5), E(7), "build"),
    ("Testing & QA (continuous) (S2–S8)",                   S(2), project_end, "support"),
    ("Hardening (security/performance) (S6–S7)",            S(6), E(7), "support"),
    ("UAT + final handover (S8)",                           S(8), project_end, "support"),
]

df = pd.DataFrame(tasks, columns=["Task", "Start", "End", "Group"])
df["Start"] = pd.to_datetime(df["Start"])
df["End"] = pd.to_datetime(df["End"])
df["DurationDays"] = (df["End"] - df["Start"]).dt.days

# Sort for a clean view
group_order = {"overall": 0, "foundation": 1, "build": 2, "support": 3}
df["GroupOrder"] = df["Group"].map(group_order)
df_plot = df.sort_values(["GroupOrder", "Start"]).reset_index(drop=True)

# -----------------------------
# Plot styling (minimal, readable)
# -----------------------------
plt.rcParams.update({
    "font.size": 12,
    "axes.titlesize": 16,
    "axes.labelsize": 12,
    "xtick.labelsize": 11,
    "ytick.labelsize": 11,
})

fig, ax = plt.subplots(figsize=(13.5, 6.8))

# Grayscale palette
colors = {"overall": "0.78", "foundation": "0.62", "build": "0.52", "support": "0.38"}

for idx, row in df_plot.iterrows():
    ax.barh(
        y=idx,
        width=row["DurationDays"],
        left=mdates.date2num(row["Start"]),
        height=0.62,
        color=colors.get(row["Group"], "0.5"),
        edgecolor="0.18",
        linewidth=0.6,
    )

ax.set_yticks(range(len(df_plot)))
ax.set_yticklabels(df_plot["Task"])
ax.invert_yaxis()

# X-axis: clean monthly ticks
ax.set_xlim(mdates.date2num(project_start), mdates.date2num(project_end))
ax.xaxis.set_major_locator(mdates.MonthLocator())
ax.xaxis.set_major_formatter(mdates.DateFormatter("%b"))

# Minor ticks every 2 weeks (helps match sprint cadence visually)
ax.xaxis.set_minor_locator(mdates.WeekdayLocator(byweekday=mdates.MO, interval=2))

ax.grid(axis="x", which="major", linestyle="--", linewidth=0.7, alpha=0.35)
ax.grid(axis="x", which="minor", linestyle="--", linewidth=0.5, alpha=0.20)

# Sprint boundary lines (subtle)
for label, st, en in sprints:
    ax.axvline(x=mdates.date2num(st), linestyle="--", linewidth=0.7, alpha=0.18, color="0.1")

ax.set_title("Development Phase Gantt (Agile Sprints) — 25 Jan to 15 May")
ax.set_xlabel("Timeline")

# Top axis: sprint labels at midpoints
ax_top = ax.twiny()
ax_top.set_xlim(ax.get_xlim())

midpoints = [mdates.date2num(st + (en - st)/2) for _, st, en in sprints]
labels = [lbl for lbl, _, _ in sprints]

ax_top.set_xticks(midpoints)
ax_top.set_xticklabels(labels)
ax_top.tick_params(axis="x", labelsize=10, pad=4)
ax_top.set_xlabel("Sprints (2 weeks)", labelpad=6)

plt.tight_layout()

# Save to file
output_file = "MP4_gantt_chart.png"
fig.savefig(output_file, dpi=220, bbox_inches="tight")
print(f"Plot saved successfully to {output_file}")
