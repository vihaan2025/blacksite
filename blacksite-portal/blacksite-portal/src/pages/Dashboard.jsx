import { motion } from 'framer-motion';

function Dashboard() {
  return (
    <div className="dashboard">
      <motion.h1
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        BLACKSITE CONTROL ROOM
      </motion.h1>

      <div className="grid">
        <div className="card">
          <h2>MISSION STATUS</h2>
          <p>ACTIVE</p>
        </div>

        <div className="card">
          <h2>THREAT LEVEL</h2>
          <p>HIGH</p>
        </div>

        <div className="card">
          <h2>AGENT CLEARANCE</h2>
          <p>OMEGA</p>
        </div>

        <div className="card">
          <h2>AI MONITOR</h2>
          <p>ONLINE</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
