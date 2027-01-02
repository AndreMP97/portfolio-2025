// nanoid
import { nanoid } from "nanoid/non-secure";

// React
import { FormEvent, useEffect, useRef, useState } from "react";

// Constants
import { MAX_COMMAND_LENGTH } from "./constants";

// Types
import { TConsoleLine } from "components/consoleLine/types";
import { TConsoleCommand } from "./types";

// Commands that the console handles by itself
const CLEAR_COMMAND = "clear";
const HELP_COMMAND = "help";

export const useConsolePanel = (
  commands: TConsoleCommand[],
  welcomeLines: TConsoleLine[],
) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [lines, setLines] = useState(welcomeLines);
  const [value, setValue] = useState("");

  const suggestions = [
    ...commands.filter(({ isSuggested }) => isSuggested === true),
    { name: HELP_COMMAND },
  ].map(({ name }) => name);

  const getOutput = (name: string) => {
    if (name === HELP_COMMAND) {
      const names = [...commands.map((command) => command.name), CLEAR_COMMAND];

      return `Try: ${names.join(", ")}`;
    }

    const command = commands.find((command) => command.name === name);

    if (command?.sectionId != null) {
      document.getElementById(command.sectionId)?.scrollIntoView();
    }

    return command?.output ?? `"${name}" is not a command yet. Type help.`;
  };

  const runCommand = (text: string) => {
    const name = text.trim().toLowerCase().slice(0, MAX_COMMAND_LENGTH);

    if (name === "") return;

    if (name === CLEAR_COMMAND) {
      setLines([]);
      return;
    }

    const output = getOutput(name);

    setLines((prev) => [
      ...prev,
      { id: nanoid(), text: name, type: "input" },
      { id: nanoid(), isTyped: true, text: output, type: "output" },
    ]);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    runCommand(value);
    setValue("");
  };

  // Keep the input in sight when there are new lines
  useEffect(() => {
    if (scrollRef.current != null && lines !== welcomeLines) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines, welcomeLines]);

  return {
    handleSubmit,
    lines,
    runCommand,
    scrollRef,
    setValue,
    suggestions,
    value,
  };
};
