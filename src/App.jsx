import { useState } from "react";

import Intro from "./screens/Intro";
import Login from "./screens/Login";

import Mission01 from "./screens/Mission01";
import Mission02 from "./screens/Mission02";
import Mission03 from "./screens/Mission03";
import Mission04 from "./screens/Mission04";
import Mission05 from "./screens/Mission05";
import Mission06 from "./screens/Mission06";
import Mission07 from "./screens/Mission07";
import Mission08 from "./screens/Mission08";
import Mission09 from "./screens/Mission09";
import Mission10 from "./screens/Mission10";
import Mission11 from "./screens/Mission11";
import Mission12 from "./screens/Mission12";
import Mission13 from "./screens/Mission13";
import Mission14 from "./screens/Mission14";
import Mission15 from "./screens/Mission15";

function App() {
  const [screen, setScreen] = useState("intro");
  const [playerName, setPlayerName] = useState("");

  return (
    <>
      {screen === "intro" && (
        <Intro onStart={() => setScreen("login")} />
      )}

      {screen === "login" && (
        <Login
          playerName={playerName}
          setPlayerName={setPlayerName}
          onContinue={() => setScreen("mission1")}
        />
      )}

      {screen === "mission1" && (
        <Mission01 playerName={playerName} onNext={() => setScreen("mission2")} />
      )}

      {screen === "mission2" && (
        <Mission02 playerName={playerName} onNext={() => setScreen("mission3")} />
      )}

      {screen === "mission3" && (
        <Mission03 playerName={playerName} onNext={() => setScreen("mission4")} />
      )}

      {screen === "mission4" && (
        <Mission04 playerName={playerName} onNext={() => setScreen("mission5")} />
      )}

      {screen === "mission5" && (
        <Mission05 playerName={playerName} onNext={() => setScreen("mission6")} />
      )}

      {screen === "mission6" && (
        <Mission06 playerName={playerName} onNext={() => setScreen("mission7")} />
      )}

      {screen === "mission7" && (
        <Mission07 playerName={playerName} onNext={() => setScreen("mission8")} />
      )}

      {screen === "mission8" && (
        <Mission08 playerName={playerName} onNext={() => setScreen("mission9")} />
      )}

      {screen === "mission9" && (
        <Mission09 playerName={playerName} onNext={() => setScreen("mission10")} />
      )}

      {screen === "mission10" && (
        <Mission10 playerName={playerName} onNext={() => setScreen("mission11")} />
      )}

      {screen === "mission11" && (
        <Mission11 playerName={playerName} onNext={() => setScreen("mission12")} />
      )}

      {screen === "mission12" && (
        <Mission12 playerName={playerName} onNext={() => setScreen("mission13")} />
      )}

      {screen === "mission13" && (
        <Mission13 playerName={playerName} onNext={() => setScreen("mission14")} />
      )}

      {screen === "mission14" && (
        <Mission14 playerName={playerName} onNext={() => setScreen("mission15")} />
      )}

      {screen === "mission15" && (
        <Mission15 playerName={playerName} />
      )}
    </>
  );
}

export default App;