import { render, screen, fireEvent } from "@testing-library/react";
import { ParamEditor } from "./ParamEditor";

test("renders params", () => {
  render(
    <ParamEditor
      params={[{ id: 1, name: "Назначение", type: "string" }]}
      model={{ paramValues: [], colors: [] }}
    />
  );

  expect(screen.getByText("Назначение")).toBeInTheDocument();
});
