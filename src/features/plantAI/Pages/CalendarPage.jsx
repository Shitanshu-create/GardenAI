import { useState } from "react";
import calendarData from "../data/calendarData";


const CalendarPage = () => {
  const [selectedMonth, setSelectedMonth] = useState(null);
  const [filterCat, setFilterCat] = useState("All");

  const { months, tasks, categoryColors, actionColors } = calendarData;

  const getMonthTasks = (monthKey) => {
    return tasks
      .filter((t) => filterCat === "All" || t.category === filterCat)
      .map((t) => {
        const actions = [];
        if (t.sow.includes(monthKey)) actions.push("sow");
        if (t.transplant.includes(monthKey)) actions.push("transplant");
        if (t.harvest.includes(monthKey)) actions.push("harvest");
        return actions.length > 0 ? { ...t, actions } : null;
      })
      .filter(Boolean);
  };

  const getMonthActivity = (monthKey) => {
    let count = 0;
    tasks.forEach((t) => {
      if (t.sow.includes(monthKey)) count++;
      if (t.transplant.includes(monthKey)) count++;
      if (t.harvest.includes(monthKey)) count++;
    });
    return count;
  };

  const currentMonthKey = months[new Date().getMonth()].key;

  return (
    <div className="calendar-container">

      {/* HERO */}
      <div className="calendar-hero">
        <div className="calendar-hero-content">
          <i className="fas fa-calendar-alt hero-icon"></i>
          <div>
            <h1>Planting Calendar</h1>
            <p>Know exactly when to sow, transplant, and harvest every plant</p>
          </div>
        </div>
      </div>

      {/* FILTERS */}
      <div className="calendar-filter-bar">
        <span className="filter-label">Filter:</span>
        {["All", "Herbs", "Flowers", "Vegetables", "Fruits"].map((cat) => (
          <button
            key={cat}
            className={`farming-tab ${filterCat === cat ? "active" : ""}`}
            onClick={() => setFilterCat(cat)}
          >
            {cat === "All" ? "🌿" : cat === "Herbs" ? "🌱" : cat === "Flowers" ? "🌸" : cat === "Vegetables" ? "🥕" : "🍓"} {cat}
          </button>
        ))}
      </div>

      {/* LEGEND */}
      <div className="legend-row">
        {Object.entries(actionColors).map(([key, val]) => (
          <div key={key} className="legend-chip" style={{ background: val.bg, color: val.color }}>
            {val.icon} {val.label}
          </div>
        ))}
      </div>

      {/* MONTH GRID */}
      <div className="calendar-months-grid">
        {months.map((month) => {
          const activity = getMonthActivity(month.key);
          const isNow = month.key === currentMonthKey;
          const isSelected = selectedMonth === month.key;
          const monthTasks = getMonthTasks(month.key);

          return (
            <div
              key={month.key}
              className={`calendar-month-card ${isNow ? "current" : ""} ${isSelected ? "selected" : ""}`}
              onClick={() => setSelectedMonth(isSelected ? null : month.key)}
            >
              <div className="month-header">
                <span className={`month-title ${isNow ? "current-text" : ""}`}>
                  {month.shortName}
                </span>
                {isNow && <span className="calendar-now-badge">Now</span>}
              </div>

              <div className="activity-dots">
                {activity > 0 &&
                  [...Array(Math.min(activity, 5))].map((_, i) => (
                    <div key={i} className={`dot dot-${i}`}></div>
                  ))}
              </div>

              <div className="activity-text">{activity} tasks</div>

              {isSelected && monthTasks.length > 0 && (
                <div className="calendar-month-detail">
                  {monthTasks.map((task, i) => (
                    <div key={i} className="calendar-task-row">
                      
                      <div className="task-left">
                        <span
                          className="calendar-cat-dot"
                          style={{ background: categoryColors[task.category]?.accent || "#6b8c5c" }}
                        ></span>
                        <span className="task-plant">{task.plant}</span>
                      </div>

                      <div className="task-actions">
                        {task.actions.map((a) => (
                          <span
                            key={a}
                            className="calendar-action-chip"
                            style={{ background: actionColors[a].bg, color: actionColors[a].color }}
                          >
                            {actionColors[a].icon} {actionColors[a].label}
                          </span>
                        ))}
                      </div>

                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* TABLE */}
      <div className="calendar-full-table">
        <h3 className="table-title">
          <i className="fas fa-table"></i>
          <span>Full Planting Schedule</span>
        </h3>

        <div className="table-wrapper">
          <table className="planting-table">
            <thead>
              <tr>
                <th>Plant</th>
                {months.map((m) => (
                  <th key={m.key} className={m.key === currentMonthKey ? "current-col" : ""}>
                    {m.shortName}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {tasks
                .filter((t) => filterCat === "All" || t.category === filterCat)
                .map((task) => (
                  <tr key={task.plant}>
                    <td>
                      <div className="table-plant">
                        <span
                          className="calendar-cat-dot"
                          style={{ background: categoryColors[task.category]?.accent || "#6b8c5c" }}
                        ></span>
                        <span className="table-plant-name">{task.plant}</span>
                      </div>
                    </td>

                    {months.map((m) => {
                      const isSow = task.sow.includes(m.key);
                      const isTrans = task.transplant.includes(m.key);
                      const isHarvest = task.harvest.includes(m.key);

                      return (
                        <td key={m.key} className={m.key === currentMonthKey ? "current-col" : ""}>
                          <div className="table-icons">
                            {isSow && <span className="icon-sow">🌱</span>}
                            {isTrans && <span className="icon-trans">🪴</span>}
                            {isHarvest && <span className="icon-harvest">🌾</span>}
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CalendarPage;