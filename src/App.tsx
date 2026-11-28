import { useState } from "react";
import AdminApp from "./AdminApp";
import FamilyApp from "./FamilyApp";
import MonitorApp from "./MonitorApp";
import SecurityApp from "./SecurityApp";
import "./admin.css";
import "./monitor.css";

export default function App() {
  const [area, setArea] = useState<"admin" | "familia" | "monitor" | "seguranca">("seguranca");

  if (area === "familia") {
    return (
      <FamilyApp
        onOpenAdmin={() => setArea("admin")}
        onOpenMonitor={() => setArea("monitor")}
        onOpenSecurity={() => setArea("seguranca")}
      />
    );
  }

  if (area === "admin") {
    return (
      <AdminApp
        onOpenFamily={() => setArea("familia")}
        onOpenMonitor={() => setArea("monitor")}
        onOpenSecurity={() => setArea("seguranca")}
      />
    );
  }

  if (area === "seguranca") {
    return (
      <SecurityApp
        onOpenAdmin={() => setArea("admin")}
        onOpenFamily={() => setArea("familia")}
        onOpenMonitor={() => setArea("monitor")}
      />
    );
  }

  return (
    <MonitorApp
      onOpenAdmin={() => setArea("admin")}
      onOpenFamily={() => setArea("familia")}
      onOpenSecurity={() => setArea("seguranca")}
    />
  );
}
