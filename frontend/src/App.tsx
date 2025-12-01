import React from "react";
import { UserTasksPage } from "./UserTasksPage";

const apiBaseUrl = "/api/v1";

function App() {
  return <UserTasksPage apiBaseUrl={apiBaseUrl} />;
}

export default App;
