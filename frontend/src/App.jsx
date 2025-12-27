
import React, { useEffect } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { setTasks } from "./store/taskSlice";

export default function App() {
  const dispatch = useDispatch();
  const token = useSelector(s => s.auth.token);
  const tasks = useSelector(s => s.tasks.list);

  useEffect(() => {
    if (!token) return;
    axios.get("http://localhost:5000/api/tasks", {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => dispatch(setTasks(res.data)));
  }, [token]);

  return (
    <div>
      <h1>Task Dashboard</h1>
      {tasks.map(t => <div key={t._id}>{t.title} - {t.status}</div>)}
    </div>
  );
}
