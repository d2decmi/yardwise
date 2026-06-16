'use client';

import { useState } from 'react';

const tasksSeed = [
  {
    id: 1,
    title: 'Deep-water lawn and new plantings',
    type: 'Recurring',
    area: 'Front yard',
    due: 'Today',
    done: false,
  },
  {
    id: 2,
    title: 'Inspect hydrangeas, hostas, and shade beds',
    type: 'Recurring',
    area: 'North / shaded beds',
    due: 'Jun 19',
    done: false,
  },
  {
    id: 3,
    title: 'Map sun exposure around Ravenna Road property',
    type: 'Project',
    area: 'Whole yard',
    due: 'This weekend',
    done: false,
  },
  {
    id: 4,
    title: 'Mulch beds to retain moisture and suppress weeds',
    type: 'Recurring',
    area: 'Foundation beds',
    due: 'Next week',
    done: true,
  },
];

const plantRecs = [
  {
    area: 'Full sun',
    picks: ['Coneflower', 'Black-eyed Susan', 'Yarrow', 'Sedum', 'Daylily'],
  },
  {
    area: 'Part sun',
    picks: ['Oakleaf hydrangea', 'Phlox', 'Aster', 'Bee balm', 'Serviceberry'],
  },
  {
    area: 'Part shade',
    picks: ['Hydrangea', 'Heuchera', 'Foamflower', 'Christmas fern', 'Wild ginger'],
  },
  {
    area: 'Deep shade',
    picks: ['Hosta', 'Astilbe', 'Spicebush', 'Witch hazel', 'Sedge'],
  },
];

export default function Page() {
  const [tasks, setTasks] = useState(tasksSeed);

  function toggleTask(id: number) {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  }

  return (
    <main style={styles.page}>
      <section style={styles.header}>
        <p style={styles.location}>📍 16 Ravenna Road, West Roxbury, MA • USDA Zone 6b</p>
        <h1 style={styles.title}>YardWise</h1>
        <p style={styles.subtitle}>
          Yard maintenance, projects, weather-aware watering, photo tracking, and planting
          recommendations for your West Roxbury yard.
        </p>
      </section>

      <section style={styles.card}>
        <h2>Today’s recommendation</h2>
        <p>
          Light rainfall week: deep-water lawn, containers, and new plantings early morning
          unless meaningful rain arrives.
        </p>

        <div style={styles.forecast}>
          {[
            ['Tue', '0.08 in', '☀️'],
            ['Wed', '0.00 in', '☀️'],
            ['Thu', '0.30 in', '🌧️'],
            ['Fri', '0.04 in', '☀️'],
            ['Sat', '0.00 in', '☀️'],
          ].map(([day, rain, icon]) => (
            <div key={day} style={styles.forecastBox}>
              <strong>{day}</strong>
              <div style={{ fontSize: 24 }}>{icon}</div>
              <small>{rain}</small>
            </div>
          ))}
        </div>
      </section>

      <section style={styles.card}>
        <h2>Maintenance & projects</h2>

        {tasks.map((task) => (
          <div key={task.id} style={styles.task}>
            <button onClick={() => toggleTask(task.id)} style={styles.checkButton}>
              {task.done ? '✅' : '⬜'}
            </button>
            <div>
              <h3 style={{ margin: 0 }}>{task.title}</h3>
              <p style={styles.muted}>
                {task.type} • {task.area} • Due {task.due}
              </p>
            </div>
          </div>
        ))}
      </section>

      <section style={styles.card}>
        <h2>Image diagnosis</h2>
        <div style={styles.uploadBox}>📷 Upload or take a plant/lawn photo</div>

        <div style={styles.diagnosis}>
          <strong>Possible powdery mildew</strong>
          <p>Improve airflow, avoid overhead watering, and remove affected leaves.</p>
        </div>

        <div style={styles.diagnosis}>
          <strong>Likely drought or transplant stress</strong>
          <p>Deep-water early morning, add mulch, and recheck in 72 hours.</p>
        </div>
      </section>

      <section style={styles.card}>
        <h2>Planting recommendations</h2>

        <div style={styles.plantGrid}>
          {plantRecs.map((plant) => (
            <div key={plant.area} style={styles.plantCard}>
              <h3>{plant.area}</h3>
              <div style={styles.tags}>
                {plant.picks.map((pick) => (
                  <span key={pick} style={styles.tag}>
                    🌱 {pick}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: '100vh',
    background: '#ecfdf5',
    padding: 24,
    color: '#0f172a',
    fontFamily:
      '-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica, Arial, sans-serif',
  },
  header: {
    maxWidth: 900,
    margin: '0 auto 20px',
  },
  location: {
    color: '#047857',
    fontWeight: 700,
  },
  title: {
    fontSize: 48,
    margin: '8px 0',
  },
  subtitle: {
    color: '#475569',
    fontSize: 17,
    lineHeight: 1.5,
  },
  card: {
    maxWidth: 900,
    margin: '0 auto 18px',
    background: 'white',
    borderRadius: 18,
    padding: 20,
    boxShadow: '0 8px 24px rgba(15, 23, 42, 0.08)',
  },
  forecast: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(90px, 1fr))',
    gap: 10,
    marginTop: 14,
  },
  forecastBox: {
    background: '#f8fafc',
    borderRadius: 14,
    padding: 12,
    textAlign: 'center',
  },
  task: {
    display: 'flex',
    gap: 12,
    background: '#f8fafc',
    borderRadius: 14,
    padding: 14,
    marginTop: 10,
  },
  checkButton: {
    fontSize: 20,
    background: 'transparent',
    border: 'none',
    cursor: 'pointer',
  },
  muted: {
    color: '#64748b',
    margin: '4px 0 0',
  },
  uploadBox: {
    border: '2px dashed #cbd5e1',
    borderRadius: 14,
    padding: 24,
    textAlign: 'center',
    color: '#64748b',
    marginBottom: 12,
  },
  diagnosis: {
    background: '#f8fafc',
    borderRadius: 14,
    padding: 12,
    marginTop: 10,
  },
  plantGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap: 12,
  },
  plantCard: {
    background: '#f8fafc',
    borderRadius: 14,
    padding: 14,
  },
  tags: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 6,
  },
  tag: {
    background: 'white',
    borderRadius: 999,
    padding: '6px 8px',
    fontSize: 12,
  },
};